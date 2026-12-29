-- Reading Practice RPCs: keyless serving, server-side grading, idempotent
-- finalize, level-scoped staff analytics.
--
-- Public RPCs (house naming: get_/start_/save_/submit_/list_my_/list_ + feature):
--   get_reading_library()            student dashboard payload (all levels + own progress)
--   get_reading_exercise(id)         keyless exercise content + own attempt history
--   start_reading_attempt(id)        start or resume (one live attempt, race-safe)
--   save_reading_answer(...)         autosave, persistence only, no grading oracle
--   submit_reading_attempt(id)       grade exactly once, advisory-locked, idempotent
--   get_reading_attempt(id)          owner or level-scoped staff; reveals keys only post-grade
--   list_my_reading_attempts(id)     own history for one exercise
--   list_reading_staff_overview()    teacher/admin analytics (self-scoped)
--   list_reading_staff_results(id)   per-exercise roster (self-scoped)
--
-- No per-answer correctness RPC exists: before submission a student cannot
-- ask the database whether an answer is right, so there is no oracle.
--
-- Grading contract (server-side only):
--   every question is worth its `points` (seeded as 1);
--   percentage = round(earned * 100 / max, 2);
--   short answers are graded by normalization (lowercase, trim, collapse
--   whitespace, strip punctuation) against the key + accepted_answers list.
--   No AI grading, no fuzzy similarity.
--
-- Progression: scores only power UI recommendations (<60% review, 60-79%
-- more practice, 80%+ harder material). Nothing here ever changes a
-- student's group or official academy level.

-- ---------- Internal: normalization + grading (no client execute) ----------

-- Reliable short-answer normalization: lowercase, trim, collapse internal
-- whitespace, strip surrounding and inner punctuation/quotes/dashes. Uzbek
-- apostrophes in English answers (' → ') collapse to the same form.
create or replace function public.reading_norm_answer(p_text text)
returns text
language sql
immutable
as $$
  select btrim(regexp_replace(
    lower(
      translate(
        regexp_replace(
          btrim(coalesce(p_text, '')),
          '[''’`"“”.,!?;:()\[\]&/-]', '', 'g'
        ),
        'áàâäéèêëíìîïóòôöúùûüñç',
        'aaaaeeeeiiiioooouuuunc'
      )
    ),
    '\s+', ' ', 'g'
  ));
$$;

-- Deterministic shape-driven grader. Anything unrecognized or malformed
-- grades incorrect - it never errors and never defaults to correct.
create or replace function public.grade_reading_answer(
  p_qtype text, p_answer jsonb, p_key jsonb, p_accepted jsonb)
returns boolean
language plpgsql
immutable
as $f$
declare
  v_ok boolean := false;
  v_got_idx bigint;
  v_key_idx bigint;
  v_got_text text;
  v_key_text text;
  v_got_pairs jsonb;
  v_key_pairs jsonb;
begin
  if p_key is null or p_answer is null
     or jsonb_typeof(p_key) <> 'object' or jsonb_typeof(p_answer) <> 'object' then
    return false;
  end if;

  case p_qtype
    when 'multiple_choice' then
      begin
        v_got_idx := (p_answer ->> 'selected_index')::bigint;
      exception when others then v_got_idx := null;
      end;
      begin
        v_key_idx := (p_key ->> 'correct_index')::bigint;
      exception when others then v_key_idx := null;
      end;
      v_ok := v_got_idx is not null and v_key_idx is not null and v_got_idx = v_key_idx;
    when 'true_false' then
      v_ok := coalesce(p_answer ->> 'value', '') in ('true', 'false')
        and coalesce(p_key ->> 'value', '') in ('true', 'false')
        and (p_answer ->> 'value') = (p_key ->> 'value');
    when 'fill_blank', 'short_answer' then
      v_got_text := public.reading_norm_answer(p_answer ->> 'value');
      v_key_text := public.reading_norm_answer(coalesce(p_key ->> 'value', ''));
      v_ok := v_got_text is not null and v_got_text <> '' and v_got_text = v_key_text;
      if not v_ok and p_accepted is not null and jsonb_typeof(p_accepted) = 'array' then
        v_ok := exists (
          select 1
          from jsonb_array_elements_text(p_accepted) as t(v)
          where public.reading_norm_answer(t.v) = v_got_text
        );
      end if;
    when 'matching' then
      if jsonb_typeof(p_answer -> 'pairs') = 'object'
         and jsonb_typeof(p_key -> 'pairs') = 'object' then
        -- Canonicalize both sides: object keys stay text, values reduce to
        -- their raw scalar text, so "2" (string) and 2 (number) compare equal.
        select coalesce(jsonb_object_agg(e.k, e.v #>> '{}'), '{}'::jsonb)
          into v_got_pairs
        from jsonb_each(p_answer -> 'pairs') as e(k, v);
        select coalesce(jsonb_object_agg(e.k, e.v #>> '{}'), '{}'::jsonb)
          into v_key_pairs
        from jsonb_each(p_key -> 'pairs') as e(k, v);
        v_ok := v_got_pairs = v_key_pairs;
      end if;
    else
      v_ok := false;
  end case;

  return coalesce(v_ok, false);
end;
$f$;

-- ---------- Internal: finalize + payload (no client execute) ----------

-- Grade + freeze the result. Idempotent by construction: only an
-- in_progress attempt can be finalized, and callers take the submit
-- advisory lock before invoking.
create or replace function public.finalize_reading_attempt(p_attempt_id bigint)
returns void
language plpgsql
security definer
set search_path = 'public'
as $f$
declare
  v_attempt public.reading_attempts%rowtype;
  v_score int := 0;
  v_max int := 0;
  v_correct int := 0;
  v_ok boolean;
  v_pts int;
  r record;
begin
  select * into v_attempt from public.reading_attempts a where a.id = p_attempt_id for update;
  if not found or v_attempt.status <> 'in_progress' then
    raise exception 'attempt not available' using errcode = 'insufficient_privilege';
  end if;

  for r in
    select q.id as question_id, q.q_type, q.answer_key, q.accepted_answers,
           q.points, an.answer as given
    from public.reading_questions q
    left join public.reading_answers an
      on an.attempt_id = v_attempt.id and an.question_id = q.id
    where q.exercise_id = v_attempt.exercise_id
    order by q.position
  loop
    v_ok := public.grade_reading_answer(r.q_type, r.given, r.answer_key, r.accepted_answers);
    v_pts := case when v_ok then r.points else 0 end;
    v_score := v_score + v_pts;
    v_max := v_max + r.points;
    if v_ok then v_correct := v_correct + 1; end if;

    -- Upsert: preserves a previously autosaved answer text + answered_at,
    -- stamps correctness exactly once.
    insert into public.reading_answers
      (attempt_id, question_id, answer, is_correct, points_earned, updated_at)
    values (v_attempt.id, r.question_id, r.given, v_ok, v_pts, now())
    on conflict (attempt_id, question_id)
      do update set is_correct = excluded.is_correct,
                    points_earned = excluded.points_earned,
                    updated_at = now();
  end loop;

  update public.reading_attempts a set
    status = 'submitted',
    submitted_at = now(),
    score = v_score,
    max_score = v_max,
    percentage = case when v_max > 0 then round(v_score * 100.0 / v_max, 2) else 0 end,
    correct_count = v_correct,
    duration_ms = greatest(0, (extract(epoch from (now() - a.started_at)) * 1000)::int)
  where a.id = v_attempt.id;
end;
$f$;

-- Keyless payload for one attempt. Ownership/scoping MUST already be
-- verified by the calling RPC. Answer keys, accepted answers and
-- explanations are included only for graded attempts (review mode).
create or replace function public.reading_attempt_payload(p_attempt_id bigint)
returns jsonb
language plpgsql
security definer
set search_path = 'public'
as $f$
declare
  v_attempt public.reading_attempts%rowtype;
  v_exercise public.reading_exercises%rowtype;
  v_vocab jsonb;
  v_questions jsonb;
  v_answers jsonb;
  v_review jsonb;
begin
  select * into v_attempt from public.reading_attempts a where a.id = p_attempt_id;
  if not found then
    raise exception 'attempt not found' using errcode = 'insufficient_privilege';
  end if;
  select * into v_exercise from public.reading_exercises e where e.id = v_attempt.exercise_id;

  select coalesce(jsonb_agg(jsonb_build_object(
      'id', v.id, 'word', v.word, 'translation_uz', v.translation_uz,
      'definition_en', v.definition_en, 'example', v.example, 'position', v.position
    ) order by v.position, v.id), '[]'::jsonb)
    into v_vocab
  from public.reading_vocab v where v.exercise_id = v_exercise.id;

  select coalesce(jsonb_agg(jsonb_build_object(
      'id', q.id, 'q_type', q.q_type, 'position', q.position, 'prompt', q.prompt,
      'options', q.options, 'points', q.points
    ) order by q.position, q.id), '[]'::jsonb)
    into v_questions
  from public.reading_questions q where q.exercise_id = v_exercise.id;

  if v_attempt.status = 'in_progress' then
    select coalesce(jsonb_object_agg(an.question_id::text,
        jsonb_build_object('answer', an.answer)), '{}'::jsonb)
      into v_answers
    from public.reading_answers an where an.attempt_id = v_attempt.id;
    v_review := '{}'::jsonb;
  else
    select coalesce(jsonb_object_agg(an.question_id::text,
        jsonb_build_object('answer', an.answer, 'is_correct', an.is_correct,
                           'points_earned', an.points_earned)), '{}'::jsonb)
      into v_answers
    from public.reading_answers an where an.attempt_id = v_attempt.id;
    select coalesce(jsonb_object_agg(q.id::text, jsonb_build_object(
        'key', q.answer_key, 'accepted', q.accepted_answers, 'explanation', q.explanation)),
      '{}'::jsonb)
      into v_review
    from public.reading_questions q where q.exercise_id = v_exercise.id;
  end if;

  return jsonb_build_object(
    'attempt', jsonb_build_object(
      'id', v_attempt.id,
      'exercise_id', v_attempt.exercise_id,
      'status', v_attempt.status,
      'started_at', v_attempt.started_at,
      'submitted_at', v_attempt.submitted_at,
      'score', v_attempt.score,
      'max_score', v_attempt.max_score,
      'percentage', v_attempt.percentage,
      'correct_count', v_attempt.correct_count,
      'duration_ms', v_attempt.duration_ms),
    'exercise', jsonb_build_object(
      'id', v_exercise.id, 'level', v_exercise.level, 'slug', v_exercise.slug,
      'title', v_exercise.title, 'passage', v_exercise.passage,
      'word_count', v_exercise.word_count,
      'reading_minutes', v_exercise.reading_minutes),
    'vocab', v_vocab,
    'questions', v_questions,
    'answers', v_answers,
    'review', v_review);
end;
$f$;

-- ---------- Public RPCs ----------

-- Student dashboard: every published exercise + the caller's own status,
-- best/latest scores, and per-level aggregates. Staff callers get the same
-- shape with null personal fields (the library is also a browse view).
create or replace function public.get_reading_library()
returns jsonb
language plpgsql
stable
security definer
set search_path = 'public'
as $f$
declare
  v_student_id bigint;
  v_academy_level text;
  v_exercises jsonb;
  v_stats jsonb;
begin
  select s.id, s.level into v_student_id, v_academy_level
  from public.students s where s.profile_id = auth.uid();

  select coalesce(jsonb_agg(jsonb_build_object(
      'id', e.id, 'level', e.level, 'slug', e.slug, 'title', e.title,
      'word_count', e.word_count, 'reading_minutes', e.reading_minutes,
      'order_index', e.order_index, 'question_count', coalesce(qc.n, 0),
      'my_status', case
        when live.id is not null then 'in_progress'
        when done.exercise_id is not null then 'completed'
        else 'available' end,
      'my_attempts', coalesce(att.n, 0),
      'my_best_pct', best.pct,
      'my_latest_pct', latest.pct,
      'my_in_progress_id', live.id
    ) order by e.level, e.order_index), '[]'::jsonb)
    into v_exercises
  from public.reading_exercises e
  left join lateral (
    select count(*) n from public.reading_questions q where q.exercise_id = e.id
  ) qc on true
  left join lateral (
    select a.id from public.reading_attempts a
    where a.exercise_id = e.id and a.student_id = v_student_id
      and a.status = 'in_progress'
    order by a.started_at desc limit 1
  ) live on true
  left join lateral (
    select a2.exercise_id
    from public.reading_attempts a2
    where a2.exercise_id = e.id and a2.student_id = v_student_id
      and a2.status = 'submitted'
    limit 1
  ) done on true
  left join lateral (
    select max(a3.percentage) pct
    from public.reading_attempts a3
    where a3.exercise_id = e.id and a3.student_id = v_student_id
      and a3.status = 'submitted'
  ) best on true
  left join lateral (
    select a4.percentage pct
    from public.reading_attempts a4
    where a4.exercise_id = e.id and a4.student_id = v_student_id
      and a4.status = 'submitted'
    order by a4.submitted_at desc, a4.id desc limit 1
  ) latest on true
  left join lateral (
    select count(*) n
    from public.reading_attempts a5
    where a5.exercise_id = e.id and a5.student_id = v_student_id
  ) att on true
  where e.status = 'published';

  select coalesce(jsonb_object_agg(t.level, jsonb_build_object(
      'available', t.available,
      'completed', coalesce(t.completed, 0),
      'avg_best_pct', t.avg_best,
      'progress_pct', coalesce(t.progress, 0))), '{}'::jsonb)
    into v_stats
  from (
    select e.level,
      count(*) as available,
      count(distinct done2.exercise_id) as completed,
      round(avg(best2.pct), 1) as avg_best,
      round(count(distinct done2.exercise_id) * 100.0 / count(*), 0) as progress
    from public.reading_exercises e
    left join lateral (
      select distinct a.exercise_id
      from public.reading_attempts a
      where a.exercise_id = e.id and a.student_id = v_student_id
        and a.status = 'submitted'
    ) done2 on true
    left join lateral (
      select max(a2.percentage) pct
      from public.reading_attempts a2
      where a2.exercise_id = e.id and a2.student_id = v_student_id
        and a2.status = 'submitted'
    ) best2 on true
    where e.status = 'published'
    group by e.level
  ) t;

  return jsonb_build_object(
    'exercises', v_exercises,
    'level_stats', v_stats,
    'academy_level', v_academy_level,
    -- Recommendation only: derived from the academy level for guidance.
    -- Nothing here changes the student's group or official level.
    'recommended_level', case v_academy_level
      when 'A' then 'a1'
      when 'A1' then 'a1'
      when 'B' then 'a2'
      when 'C' then 'b1'
      else 'a1' end);
end;
$f$;

-- Keyless exercise content + the caller's own attempt history. Any
-- authenticated user may read published content (staff preview included);
-- attempt history is the caller's own rows only.
create or replace function public.get_reading_exercise(p_exercise_id bigint)
returns jsonb
language plpgsql
stable
security definer
set search_path = 'public'
as $f$
declare
  v_student_id bigint;
  v_exercise public.reading_exercises%rowtype;
  v_vocab jsonb;
  v_questions jsonb;
  v_attempts jsonb;
begin
  select * into v_exercise from public.reading_exercises e
    where e.id = p_exercise_id and e.status = 'published';
  if not found then
    raise exception 'exercise not available' using errcode = 'insufficient_privilege';
  end if;

  select s.id into v_student_id from public.students s where s.profile_id = auth.uid();

  select coalesce(jsonb_agg(jsonb_build_object(
      'id', v.id, 'word', v.word, 'translation_uz', v.translation_uz,
      'definition_en', v.definition_en, 'example', v.example, 'position', v.position
    ) order by v.position, v.id), '[]'::jsonb)
    into v_vocab
  from public.reading_vocab v where v.exercise_id = v_exercise.id;

  -- Answer keys never leave the database: no answer_key / accepted_answers /
  -- explanation in this projection.
  select coalesce(jsonb_agg(jsonb_build_object(
      'id', q.id, 'q_type', q.q_type, 'position', q.position, 'prompt', q.prompt,
      'options', q.options, 'points', q.points
    ) order by q.position, q.id), '[]'::jsonb)
    into v_questions
  from public.reading_questions q where q.exercise_id = v_exercise.id;

  select coalesce(jsonb_agg(jsonb_build_object(
      'id', a.id, 'status', a.status, 'started_at', a.started_at,
      'submitted_at', a.submitted_at, 'score', a.score, 'max_score', a.max_score,
      'percentage', a.percentage, 'correct_count', a.correct_count,
      'duration_ms', a.duration_ms
    ) order by a.started_at desc, a.id desc), '[]'::jsonb)
    into v_attempts
  from public.reading_attempts a
  where a.exercise_id = v_exercise.id and a.student_id = v_student_id;

  return jsonb_build_object(
    'exercise', jsonb_build_object(
      'id', v_exercise.id, 'level', v_exercise.level, 'slug', v_exercise.slug,
      'title', v_exercise.title, 'passage', v_exercise.passage,
      'word_count', v_exercise.word_count,
      'reading_minutes', v_exercise.reading_minutes),
    'vocab', v_vocab,
    'questions', v_questions,
    'attempts', v_attempts);
end;
$f$;

-- Start or resume. Resolves the student from auth.uid(), requires an active
-- student + published exercise, enforces one live attempt per exercise via
-- the partial unique index plus an advisory lock (race-safe).
create or replace function public.start_reading_attempt(p_exercise_id bigint)
returns table (attempt_id bigint, status text)
language plpgsql
security definer
set search_path = 'public'
as $f$
declare
  v_student_id bigint;
  v_row public.reading_attempts%rowtype;
  v_question_count int;
begin
  select s.id into v_student_id from public.students s
    where s.profile_id = auth.uid() and s.status = 'Active';
  if v_student_id is null then
    raise exception 'no active student for caller' using errcode = 'insufficient_privilege';
  end if;

  if not exists (
    select 1 from public.reading_exercises e
    where e.id = p_exercise_id and e.status = 'published'
  ) then
    raise exception 'exercise not available' using errcode = 'check_violation';
  end if;

  select count(*) into v_question_count
  from public.reading_questions q where q.exercise_id = p_exercise_id;
  if v_question_count = 0 then
    raise exception 'exercise has no questions' using errcode = 'check_violation';
  end if;

  -- Serializes concurrent starts for the same (student, exercise): the
  -- resume lookup and the insert can never interleave.
  perform pg_advisory_xact_lock(
    hashtext('reading_start:' || v_student_id::text || ':' || p_exercise_id::text)::bigint);

  select * into v_row from public.reading_attempts a
    where a.exercise_id = p_exercise_id and a.student_id = v_student_id
      and a.status = 'in_progress'
    order by a.started_at desc limit 1;
  if found then
    return query select v_row.id, v_row.status;
    return;
  end if;

  insert into public.reading_attempts (exercise_id, student_id)
  values (p_exercise_id, v_student_id)
  returning * into v_row;

  return query select v_row.id, v_row.status;
end;
$f$;

-- Autosave: persistence only, raw answer only, no grading, no correctness.
-- Rejects non-object answers and oversized payloads.
create or replace function public.save_reading_answer(
  p_attempt_id bigint, p_question_id bigint, p_answer jsonb)
returns boolean
language plpgsql
security definer
set search_path = 'public'
as $f$
declare
  v_student_id bigint;
  v_exercise_id bigint;
begin
  select s.id into v_student_id from public.students s
    where s.profile_id = auth.uid() and s.status = 'Active';
  if v_student_id is null then
    raise exception 'no active student for caller' using errcode = 'insufficient_privilege';
  end if;

  if p_answer is null or jsonb_typeof(p_answer) <> 'object'
     or octet_length(p_answer::text) > 4000 then
    raise exception 'invalid answer' using errcode = 'check_violation';
  end if;

  select a.exercise_id into v_exercise_id
  from public.reading_attempts a
  where a.id = p_attempt_id and a.student_id = v_student_id
    and a.status = 'in_progress'
  for update;
  if v_exercise_id is null then
    raise exception 'attempt not available' using errcode = 'insufficient_privilege';
  end if;

  if not exists (
    select 1 from public.reading_questions q
    where q.id = p_question_id and q.exercise_id = v_exercise_id
  ) then
    raise exception 'question not in attempt' using errcode = 'check_violation';
  end if;

  insert into public.reading_answers
    (attempt_id, question_id, answer, is_correct, points_earned, answered_at, updated_at)
  values (p_attempt_id, p_question_id, p_answer, null, 0, now(), now())
  on conflict (attempt_id, question_id)
    do update set answer = excluded.answer,
                  is_correct = null,
                  points_earned = 0,
                  answered_at = now(),
                  updated_at = now();
  return true;
end;
$f$;

-- Submit: ownership, advisory-locked finalize exactly once, idempotent
-- replay. The returned payload is the same shape get_reading_attempt
-- returns, so the client never handles two result formats.
create or replace function public.submit_reading_attempt(p_attempt_id bigint)
returns jsonb
language plpgsql
security definer
set search_path = 'public'
as $f$
declare
  v_student_id bigint;
  v_attempt public.reading_attempts%rowtype;
begin
  select s.id into v_student_id from public.students s
    where s.profile_id = auth.uid() and s.status = 'Active';
  if v_student_id is null then
    raise exception 'no active student for caller' using errcode = 'insufficient_privilege';
  end if;

  select * into v_attempt from public.reading_attempts a
    where a.id = p_attempt_id and a.student_id = v_student_id;
  if not found then
    raise exception 'attempt not found' using errcode = 'insufficient_privilege';
  end if;

  if v_attempt.status = 'in_progress' then
    perform pg_advisory_xact_lock(hashtext('reading_submit:' || p_attempt_id::text)::bigint);
    -- Re-read after the lock: a concurrent submit may have finalized it.
    select * into v_attempt from public.reading_attempts a where a.id = p_attempt_id;
    if v_attempt.status = 'in_progress' then
      perform public.finalize_reading_attempt(p_attempt_id);
    end if;
  end if;

  return public.reading_attempt_payload(p_attempt_id);
end;
$f$;

-- Keyless attempt fetch + review payload. Owner only, or staff whose
-- teacher_group_assignments cover the student's academy level.
create or replace function public.get_reading_attempt(p_attempt_id bigint)
returns jsonb
language plpgsql
security definer
set search_path = 'public'
as $f$
declare
  v_caller_student bigint;
  v_owner bigint;
  v_owner_level text;
begin
  select s.id into v_caller_student from public.students s
    where s.profile_id = auth.uid();

  select a.student_id, s.level into v_owner, v_owner_level
  from public.reading_attempts a
  join public.students s on s.id = a.student_id
  where a.id = p_attempt_id;
  if v_owner is null then
    raise exception 'attempt not found' using errcode = 'insufficient_privilege';
  end if;
  if v_owner is distinct from v_caller_student
     and not public.reading_staff_can_read(v_owner_level) then
    raise exception 'attempt not found' using errcode = 'insufficient_privilege';
  end if;

  return public.reading_attempt_payload(p_attempt_id);
end;
$f$;

-- History: the caller's own attempts for one exercise, newest first.
create or replace function public.list_my_reading_attempts(p_exercise_id bigint)
returns table (attempt_id bigint, status text, score int, max_score int,
  percentage numeric, correct_count int, started_at timestamptz,
  submitted_at timestamptz, duration_ms int)
language sql
stable
security definer
set search_path = 'public'
as $$
  select a.id, a.status, a.score, a.max_score, a.percentage, a.correct_count,
         a.started_at, a.submitted_at, a.duration_ms
  from public.reading_attempts a
  join public.students s on s.id = a.student_id
  where s.profile_id = auth.uid() and a.exercise_id = p_exercise_id
  order by a.started_at desc, a.id desc;
$$;

-- ---------- Staff analytics (self-scoped) ----------

-- One overview payload for the teacher/admin Reading page. Teachers see
-- only students whose academy level they are assigned
-- (teacher_group_assignments, same scope as exams/homework/attendance);
-- administrators see everything. Aggregates:
--   exercises: per-exercise completions, average best score, struggling count
--   students:  per-student completed/avg/struggling/last activity
--   groups:    per (academy level, group) averages
create or replace function public.list_reading_staff_overview()
returns jsonb
language plpgsql
stable
security definer
set search_path = 'public'
as $f$
declare
  v_is_admin boolean := public.is_admin();
  v_exercises jsonb;
  v_students jsonb;
  v_groups jsonb;
begin
  if not (v_is_admin or public.is_teacher()) then
    raise exception 'staff only' using errcode = 'insufficient_privilege';
  end if;

  with scope as (
    select s.id, s.level, s.real_name, s.english_name, g.name as group_name
    from public.students s
    left join public.groups g on g.id = s.group_id
    where s.status = 'Active'
      and (v_is_admin or exists (
        select 1 from public.teacher_group_assignments tga
        where tga.teacher_id = auth.uid() and tga.level = s.level))
  ),
  bests as (
    select a.exercise_id, a.student_id, max(a.percentage) as pct
    from public.reading_attempts a
    where a.status = 'submitted'
    group by a.exercise_id, a.student_id
  )
  select coalesce(jsonb_agg(x order by x.level, x.order_index), '[]'::jsonb)
    into v_exercises
  from (
    select e.id, e.level, e.title, e.order_index,
      count(fb.student_id) as completions,
      round(avg(fb.pct), 1) as avg_best_pct,
      count(fb.student_id) filter (where fb.pct < 60) as struggling,
      round(min(fb.pct), 1) as min_best_pct,
      round(max(fb.pct), 1) as max_best_pct
    from public.reading_exercises e
    left join (
      select b.* from bests b join scope sc on sc.id = b.student_id
    ) fb on fb.exercise_id = e.id
    where e.status = 'published'
    group by e.id, e.level, e.title, e.order_index
  ) x;

  with scope as (
    select s.id, s.level, s.real_name, s.english_name, g.name as group_name
    from public.students s
    left join public.groups g on g.id = s.group_id
    where s.status = 'Active'
      and (v_is_admin or exists (
        select 1 from public.teacher_group_assignments tga
        where tga.teacher_id = auth.uid() and tga.level = s.level))
  ),
  bests as (
    select a.exercise_id, a.student_id, max(a.percentage) as pct
    from public.reading_attempts a
    where a.status = 'submitted'
    group by a.exercise_id, a.student_id
  )
  select coalesce(jsonb_agg(x order by x.name, x.student_id), '[]'::jsonb)
    into v_students
  from (
    select sc.id as student_id, sc.level as academy_level, sc.group_name,
      coalesce(nullif(btrim(sc.english_name), ''), btrim(sc.real_name)) as name,
      agg.completed,
      agg.avg_pct,
      agg.struggling_count,
      act.last_activity
    from scope sc
    left join lateral (
      select count(distinct b.exercise_id) as completed,
             round(avg(b.pct), 1) as avg_pct,
             count(distinct b.exercise_id) filter (where b.pct < 60) as struggling_count
      from bests b where b.student_id = sc.id
    ) agg on true
    left join lateral (
      select max(a.submitted_at) as last_activity
      from public.reading_attempts a
      where a.student_id = sc.id and a.status = 'submitted'
    ) act on true
  ) x;

  with scope as (
    select s.id, s.level, s.real_name, s.english_name, g.name as group_name
    from public.students s
    left join public.groups g on g.id = s.group_id
    where s.status = 'Active'
      and (v_is_admin or exists (
        select 1 from public.teacher_group_assignments tga
        where tga.teacher_id = auth.uid() and tga.level = s.level))
  ),
  bests as (
    select a.exercise_id, a.student_id, max(a.percentage) as pct
    from public.reading_attempts a
    where a.status = 'submitted'
    group by a.exercise_id, a.student_id
  )
  select coalesce(jsonb_agg(x order by x.level, x.group_name nulls last), '[]'::jsonb)
    into v_groups
  from (
    select sc.level, sc.group_name,
      count(distinct sc.id) as students,
      count(distinct sc.id) filter (where agg.completed > 0) as active_students,
      round(avg(agg.avg_pct) filter (where agg.avg_pct is not null), 1) as avg_pct
    from scope sc
    left join lateral (
      select count(distinct b.exercise_id) as completed,
             round(avg(b.pct), 1) as avg_pct
      from bests b where b.student_id = sc.id
    ) agg on true
    group by sc.level, sc.group_name
  ) x;

  return jsonb_build_object(
    'is_admin', v_is_admin,
    'exercises', v_exercises,
    'students', v_students,
    'groups', v_groups,
    'generated_at', now());
end;
$f$;

-- Per-exercise roster: which students completed it, their best/latest
-- scores and current status. Same level-scoped visibility as the overview.
create or replace function public.list_reading_staff_results(p_exercise_id bigint)
returns jsonb
language plpgsql
stable
security definer
set search_path = 'public'
as $f$
declare
  v_is_admin boolean := public.is_admin();
  v_exercise public.reading_exercises%rowtype;
  v_results jsonb;
begin
  if not (v_is_admin or public.is_teacher()) then
    raise exception 'staff only' using errcode = 'insufficient_privilege';
  end if;

  select * into v_exercise from public.reading_exercises e
    where e.id = p_exercise_id;
  if not found then
    raise exception 'exercise not found' using errcode = 'insufficient_privilege';
  end if;

  with scope as (
    select s.id, s.level, s.real_name, s.english_name, g.name as group_name
    from public.students s
    left join public.groups g on g.id = s.group_id
    where s.status = 'Active'
      and (v_is_admin or exists (
        select 1 from public.teacher_group_assignments tga
        where tga.teacher_id = auth.uid() and tga.level = s.level))
  )
  select coalesce(jsonb_agg(x order by x.name, x.student_id), '[]'::jsonb)
    into v_results
  from (
    select sc.id as student_id, sc.level as academy_level, sc.group_name,
      coalesce(nullif(btrim(sc.english_name), ''), btrim(sc.real_name)) as name,
      case
        when live.id is not null then 'in_progress'
        when done.exercise_id is not null then 'completed'
        else 'available' end as status,
      coalesce(att.n, 0) as attempts,
      best.pct as best_pct,
      latest.pct as latest_pct,
      latest.submitted_at as last_submitted_at
    from scope sc
    left join lateral (
      select a.id from public.reading_attempts a
      where a.exercise_id = p_exercise_id and a.student_id = sc.id
        and a.status = 'in_progress'
      order by a.started_at desc limit 1
    ) live on true
    left join lateral (
      select a2.exercise_id
      from public.reading_attempts a2
      where a2.exercise_id = p_exercise_id and a2.student_id = sc.id
        and a2.status = 'submitted'
      limit 1
    ) done on true
    left join lateral (
      select count(*) n
      from public.reading_attempts a3
      where a3.exercise_id = p_exercise_id and a3.student_id = sc.id
    ) att on true
    left join lateral (
      select max(a4.percentage) pct
      from public.reading_attempts a4
      where a4.exercise_id = p_exercise_id and a4.student_id = sc.id
        and a4.status = 'submitted'
    ) best on true
    left join lateral (
      select a5.percentage pct, a5.submitted_at
      from public.reading_attempts a5
      where a5.exercise_id = p_exercise_id and a5.student_id = sc.id
        and a5.status = 'submitted'
      order by a5.submitted_at desc, a5.id desc limit 1
    ) latest on true
  ) x;

  return jsonb_build_object(
    'exercise', jsonb_build_object(
      'id', v_exercise.id, 'level', v_exercise.level, 'title', v_exercise.title),
    'results', v_results);
end;
$f$;

-- ---------- Grants ----------
-- House rule: Postgres grants EXECUTE to PUBLIC at function creation, and
-- default privileges may re-grant to anon/authenticated, so every function
-- is explicitly revoked then re-granted to authenticated only.

revoke execute on function public.reading_norm_answer(text) from public;
revoke all on function public.reading_norm_answer(text) from anon, authenticated;

revoke execute on function public.grade_reading_answer(text, jsonb, jsonb, jsonb) from public;
revoke all on function public.grade_reading_answer(text, jsonb, jsonb, jsonb) from anon, authenticated;

revoke execute on function public.finalize_reading_attempt(bigint) from public;
revoke all on function public.finalize_reading_attempt(bigint) from anon, authenticated;

revoke execute on function public.reading_attempt_payload(bigint) from public;
revoke all on function public.reading_attempt_payload(bigint) from anon, authenticated;

revoke execute on function public.get_reading_library() from public;
revoke execute on function public.get_reading_library() from anon;
grant execute on function public.get_reading_library() to authenticated;

revoke execute on function public.get_reading_exercise(bigint) from public;
revoke execute on function public.get_reading_exercise(bigint) from anon;
grant execute on function public.get_reading_exercise(bigint) to authenticated;

revoke execute on function public.start_reading_attempt(bigint) from public;
revoke execute on function public.start_reading_attempt(bigint) from anon;
grant execute on function public.start_reading_attempt(bigint) to authenticated;

revoke execute on function public.save_reading_answer(bigint, bigint, jsonb) from public;
revoke execute on function public.save_reading_answer(bigint, bigint, jsonb) from anon;
grant execute on function public.save_reading_answer(bigint, bigint, jsonb) to authenticated;

revoke execute on function public.submit_reading_attempt(bigint) from public;
revoke execute on function public.submit_reading_attempt(bigint) from anon;
grant execute on function public.submit_reading_attempt(bigint) to authenticated;

revoke execute on function public.get_reading_attempt(bigint) from public;
revoke execute on function public.get_reading_attempt(bigint) from anon;
grant execute on function public.get_reading_attempt(bigint) to authenticated;

revoke execute on function public.list_my_reading_attempts(bigint) from public;
revoke execute on function public.list_my_reading_attempts(bigint) from anon;
grant execute on function public.list_my_reading_attempts(bigint) to authenticated;

revoke execute on function public.list_reading_staff_overview() from public;
revoke execute on function public.list_reading_staff_overview() from anon;
grant execute on function public.list_reading_staff_overview() to authenticated;

revoke execute on function public.list_reading_staff_results(bigint) from public;
revoke execute on function public.list_reading_staff_results(bigint) from anon;
grant execute on function public.list_reading_staff_results(bigint) to authenticated;
