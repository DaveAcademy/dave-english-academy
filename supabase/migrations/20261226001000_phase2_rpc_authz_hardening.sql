-- Phase 2 RPC authorization hardening (staging-first). No data changes.
-- Confirmed fixes: admin-only online-test analytics RPCs; owner/admin finalize guards;
-- owner/admin(teacher) guards on billing_periods_historical and vocabulary_knowledge_for.

-- get_admin_online_test_detail: admin-only guard
CREATE OR REPLACE FUNCTION public.get_admin_online_test_detail(p_test_id bigint)
 RETURNS TABLE(test_id bigint, test_number integer, title text, lesson_from integer, lesson_to integer, total_participants integer, total_completed integer, completion_rate numeric, avg_percentage numeric, stage_vocab_avg numeric, stage_grammar_avg numeric, stage_sentences_avg numeric, stage_writing_avg numeric, student_count integer)
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
begin
  if not public.is_admin() then
    raise exception 'not authorized';
  end if;
  return query
with latest_attempts as (
    select distinct on (a.student_id, a.test_id)
      a.student_id, a.test_id, a.raw_score, a.percentage, a.stage_scores, a.submitted_at
    from public.online_test_attempts a
    where a.status = 'submitted' and a.test_id = p_test_id
    order by a.student_id, a.test_id, a.submitted_at desc nulls last, a.id desc
  ),
  agg as (
    select
      la.test_id,
      count(distinct la.student_id)::int as total_participants,
      count(*)::int as total_completed,
      round(avg(la.percentage)::numeric, 2) as avg_percentage,
      round(avg(coalesce((la.stage_scores ->> 'vocabulary')::int, 0))::numeric, 2) as stage_vocab_avg,
      round(avg(coalesce((la.stage_scores ->> 'grammar')::int, 0))::numeric, 2) as stage_grammar_avg,
      round(avg(coalesce((la.stage_scores ->> 'sentences')::int, 0))::numeric, 2) as stage_sentences_avg,
      round(avg(coalesce((la.stage_scores ->> 'writing')::int, 0))::numeric, 2) as stage_writing_avg,
      count(distinct la.student_id)::int as student_count
    from latest_attempts la
    group by la.test_id
  )
  select
    ot.id,
    ot.test_number,
    ot.title,
    ot.lesson_from,
    ot.lesson_to,
    coalesce(agg.total_participants, 0) as total_participants,
    coalesce(agg.total_completed, 0) as total_completed,
    case when agg.total_participants > 0 then round(agg.total_completed::numeric * 100 / agg.total_participants, 2) else 0 end as completion_rate,
    agg.avg_percentage,
    agg.stage_vocab_avg,
    agg.stage_grammar_avg,
    agg.stage_sentences_avg,
    agg.stage_writing_avg,
    agg.student_count
  from public.online_tests ot
  left join agg on agg.test_id = ot.id
  where ot.id = p_test_id;
end;
$function$;

-- get_admin_online_test_overview: admin-only guard
CREATE OR REPLACE FUNCTION public.get_admin_online_test_overview()
 RETURNS TABLE(test_id bigint, test_number integer, title text, lesson_from integer, lesson_to integer, participants integer, completed integer, completion_rate numeric, avg_percentage numeric, max_percentage numeric, min_percentage numeric, latest_activity timestamp with time zone)
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
begin
  if not public.is_admin() then
    raise exception 'not authorized';
  end if;
  return query
with latest_attempts as (
    select distinct on (a.student_id, a.test_id)
      a.test_id, a.student_id, a.raw_score, a.percentage, a.stage_scores, a.submitted_at
    from public.online_test_attempts a
    where a.status = 'submitted'
    order by a.student_id, a.test_id, a.submitted_at desc nulls last, a.id desc
  ),
  agg as (
    select
      la.test_id,
      count(distinct la.student_id)::int as participants,
      count(*)::int as completed,
      round(avg(la.percentage)::numeric, 2) as avg_percentage,
      max(la.percentage) as max_percentage,
      min(la.percentage) as min_percentage,
      max(la.submitted_at) as latest_activity
    from latest_attempts la
    group by la.test_id
  )
  select
    ot.id,
    ot.test_number,
    ot.title,
    ot.lesson_from,
    ot.lesson_to,
    coalesce(agg.participants, 0) as participants,
    coalesce(agg.completed, 0) as completed,
    case when agg.participants > 0 then round(agg.completed::numeric * 100 / agg.participants, 2) else 0 end as completion_rate,
    agg.avg_percentage,
    agg.max_percentage,
    agg.min_percentage,
    agg.latest_activity
  from public.online_tests ot
  left join agg on agg.test_id = ot.id
  where ot.is_published
  order by ot.test_number;
end;
$function$;

-- get_admin_online_test_ranking: admin-only guard
CREATE OR REPLACE FUNCTION public.get_admin_online_test_ranking()
 RETURNS TABLE(rank bigint, student_id bigint, real_name text, english_name text, level text, group_name text, test_id bigint, test_number integer, test_title text, raw_score integer, percentage numeric, completed_at timestamp with time zone)
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
begin
  if not public.is_admin() then
    raise exception 'not authorized';
  end if;
  return query
with latest_attempts as (
    select distinct on (a.student_id, a.test_id)
      a.student_id, a.test_id, a.raw_score, a.percentage, a.submitted_at
    from public.online_test_attempts a
    where a.status = 'submitted'
    order by a.student_id, a.test_id, a.submitted_at desc nulls last, a.id desc
  )
  select
    (row_number() over (
      order by la.percentage desc, la.submitted_at desc nulls last, s.real_name asc, s.id asc
    ))::bigint as rank,
    s.id as student_id,
    s.real_name,
    s.english_name,
    s.level,
    g.name as group_name,
    la.test_id,
    ot.test_number,
    ot.title as test_title,
    la.raw_score,
    la.percentage,
    la.submitted_at as completed_at
  from latest_attempts la
  join public.online_tests ot on ot.id = la.test_id
  join public.students s on s.id = la.student_id
  left join public.groups g on g.id = s.group_id
  where s.status = 'Active'
  order by 1;
end;
$function$;

-- get_admin_online_test_student_results: admin-only guard
CREATE OR REPLACE FUNCTION public.get_admin_online_test_student_results()
 RETURNS TABLE(student_id bigint, real_name text, english_name text, level text, group_id bigint, group_name text, test_id bigint, test_number integer, test_title text, raw_score integer, percentage numeric, vocab_score integer, grammar_score integer, sentences_score integer, writing_score integer, completed_at timestamp with time zone)
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
begin
  if not public.is_admin() then
    raise exception 'not authorized';
  end if;
  return query
with latest_attempts as (
    select distinct on (a.student_id, a.test_id)
      a.student_id, a.test_id, a.raw_score, a.percentage, a.stage_scores, a.submitted_at
    from public.online_test_attempts a
    where a.status = 'submitted'
    order by a.student_id, a.test_id, a.submitted_at desc nulls last, a.id desc
  )
  select
    s.id as student_id,
    s.real_name,
    s.english_name,
    s.level,
    s.group_id,
    g.name as group_name,
    la.test_id,
    ot.test_number,
    ot.title as test_title,
    la.raw_score,
    la.percentage,
    coalesce((la.stage_scores ->> 'vocabulary')::int, 0) as vocab_score,
    coalesce((la.stage_scores ->> 'grammar')::int, 0) as grammar_score,
    coalesce((la.stage_scores ->> 'sentences')::int, 0) as sentences_score,
    coalesce((la.stage_scores ->> 'writing')::int, 0) as writing_score,
    la.submitted_at as completed_at
  from latest_attempts la
  join public.online_tests ot on ot.id = la.test_id
  join public.students s on s.id = la.student_id
  left join public.groups g on g.id = s.group_id
  where s.status = 'Active'
  order by la.submitted_at desc nulls last, s.real_name;
end;
$function$;

-- get_admin_student_online_test_detail: admin-only guard
CREATE OR REPLACE FUNCTION public.get_admin_student_online_test_detail(p_student_id bigint)
 RETURNS TABLE(test_id bigint, test_number integer, test_title text, lesson_from integer, lesson_to integer, raw_score integer, percentage numeric, vocab_score integer, grammar_score integer, sentences_score integer, writing_score integer, completed_at timestamp with time zone)
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
begin
  if not public.is_admin() then
    raise exception 'not authorized';
  end if;
  return query
with latest_attempts as (
    select distinct on (a.test_id)
      a.test_id, a.raw_score, a.percentage, a.stage_scores, a.submitted_at
    from public.online_test_attempts a
    where a.status = 'submitted' and a.student_id = p_student_id
    order by a.test_id, a.submitted_at desc nulls last, a.id desc
  )
  select
    ot.id as test_id,
    ot.test_number,
    ot.title as test_title,
    ot.lesson_from,
    ot.lesson_to,
    la.raw_score,
    la.percentage,
    coalesce((la.stage_scores ->> 'vocabulary')::int, 0) as vocab_score,
    coalesce((la.stage_scores ->> 'grammar')::int, 0) as grammar_score,
    coalesce((la.stage_scores ->> 'sentences')::int, 0) as sentences_score,
    coalesce((la.stage_scores ->> 'writing')::int, 0) as writing_score,
    la.submitted_at as completed_at
  from latest_attempts la
  join public.online_tests ot on ot.id = la.test_id
  order by ot.test_number;
end;
$function$;

-- finalize_online_test_attempt: owner/admin guard
CREATE OR REPLACE FUNCTION public.finalize_online_test_attempt(p_attempt_id bigint)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  v_attempt public.online_test_attempts%rowtype;
  v_total int;
  v_raw int := 0;
  v_stage jsonb := '{}'::jsonb;
  v_per_item jsonb;
  r record;
  g record;
begin
  select * into v_attempt from public.online_test_attempts a where a.id = p_attempt_id;
  if not found or v_attempt.status <> 'in_progress' then
    raise exception 'attempt not available' using errcode = 'insufficient_privilege';
  end if;
  if not (public.is_admin() or public.is_own_student(v_attempt.student_id)) then
    raise exception 'not authorized';
  end if;
  select count(*) into v_total from public.online_test_items it where it.test_id = v_attempt.test_id;
  for r in
    select it.id as item_id, it.stage, it.question_type, it.answer_key, it.points,
      an.answer as given
    from public.online_test_items it
    left join public.online_test_answers an
      on an.item_id = it.id and an.attempt_id = v_attempt.id
    where it.test_id = v_attempt.test_id
  loop
    select * into g from public.grade_online_test_answer(r.question_type, r.given, r.answer_key);
    if g.is_correct then v_raw := v_raw + r.points; end if;
    v_stage := jsonb_set(v_stage, array[r.stage],
      to_jsonb(coalesce((v_stage ->> r.stage)::int, 0) + case when g.is_correct then r.points else 0 end), true);
    insert into public.online_test_answers (attempt_id, item_id, answer, is_correct, points_earned, updated_at)
      values (v_attempt.id, r.item_id, r.given, g.is_correct, case when g.is_correct then r.points else 0 end, now())
    on conflict (attempt_id, item_id)
      do update set is_correct = excluded.is_correct, points_earned = excluded.points_earned, updated_at = now();
  end loop;
  select coalesce(jsonb_agg(jsonb_build_object('item_id', an.item_id, 'is_correct', an.is_correct)
      order by an.item_id), '[]'::jsonb)
    into v_per_item
    from public.online_test_answers an where an.attempt_id = v_attempt.id;
  update public.online_test_attempts a set
    status = 'submitted', submitted_at = now(),
    raw_score = v_raw,
    percentage = case when v_total > 0 then round(v_raw::numeric * 100 / v_total) else 0 end,
    stage_scores = v_stage
    where a.id = v_attempt.id;
  return jsonb_build_object(
    'attempt_id', v_attempt.id, 'status', 'submitted',
    'raw_score', v_raw,
    'percentage', case when v_total > 0 then round(v_raw::numeric * 100 / v_total) else 0 end,
    'stage_scores', v_stage, 'total', v_total,
    'per_item', v_per_item,
    'submitted_at', (select submitted_at from public.online_test_attempts where id = v_attempt.id));
end;
$function$;

-- finalize_iq_attempt: owner/admin guard
CREATE OR REPLACE FUNCTION public.finalize_iq_attempt(p_attempt_id bigint)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  v_attempt public.iq_attempts%rowtype;
  v_score numeric := 0;
  v_max numeric := 0;
  v_correct int := 0;
  v_cat jsonb := '{}'::jsonb;
  v_speed constant numeric := 1.0;
  v_factor numeric;
  v_max_q numeric;
  v_earned numeric;
  v_obj jsonb;
  r record;
  g record;
begin
  select * into v_attempt from public.iq_attempts a where a.id = p_attempt_id;
  if not found or v_attempt.status <> 'in_progress' then
    raise exception 'attempt not available' using errcode = 'insufficient_privilege';
  end if;
  if not (public.is_admin() or public.is_own_student(v_attempt.student_id)) then
    raise exception 'not authorized';
  end if;

  for r in
    select q.id as question_id, q.question_type, q.answer_key, q.points,
           q.difficulty, q.category, an.answer as given
    from jsonb_array_elements_text(v_attempt.question_ids) with ordinality as e(id_text, ord)
    join public.iq_questions q on q.id = e.id_text::bigint
    left join public.iq_answers an
      on an.attempt_id = v_attempt.id and an.question_id = q.id
    order by e.ord
  loop
    select * into g from public.grade_iq_answer(r.question_type, r.given, r.answer_key);

    v_factor := public.iq_difficulty_factor(r.difficulty);
    v_max_q := greatest(1, round(r.points * v_factor));
    v_earned := case when g.is_correct
                 then greatest(1, round(r.points * v_factor * v_speed))
                 else 0 end;

    v_score := v_score + v_earned;
    v_max := v_max + v_max_q;
    if g.is_correct then v_correct := v_correct + 1; end if;

    v_obj := coalesce(v_cat -> r.category, '{"earned": 0, "max": 0}'::jsonb);
    v_obj := jsonb_set(v_obj, '{earned}',
      to_jsonb(coalesce((v_obj ->> 'earned')::numeric, 0) + v_earned), true);
    v_obj := jsonb_set(v_obj, '{max}',
      to_jsonb(coalesce((v_obj ->> 'max')::numeric, 0) + v_max_q), true);
    v_cat := coalesce(v_cat, '{}'::jsonb) || jsonb_build_object(r.category, v_obj);

    insert into public.iq_answers
      (attempt_id, question_id, answer, is_correct, points_earned, updated_at)
    values (v_attempt.id, r.question_id, r.given, g.is_correct, v_earned::int, now())
    on conflict (attempt_id, question_id)
      do update set is_correct = excluded.is_correct,
                    points_earned = excluded.points_earned,
                    updated_at = now();
  end loop;

  update public.iq_attempts a set
    status = case when now() >= a.deadline then 'expired' else 'submitted' end,
    submitted_at = now(),
    score = v_score::int,
    max_score = v_max::int,
    percentage = case when v_max > 0 then round(v_score * 100.0 / v_max, 2) else 0 end,
    category_scores = v_cat,
    correct_count = v_correct,
    performance_level = public.iq_performance_level(
      case when v_max > 0 then round(v_score * 100.0 / v_max, 2) else 0 end),
    duration_ms = greatest(0,
      (extract(epoch from (least(now(), a.deadline) - a.started_at)) * 1000)::int)
  where a.id = v_attempt.id;
end;
$function$;

-- finalize_reading_attempt: owner/admin guard
CREATE OR REPLACE FUNCTION public.finalize_reading_attempt(p_attempt_id bigint)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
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
  if not (public.is_admin() or public.is_own_student(v_attempt.student_id)) then
    raise exception 'not authorized';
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
$function$;

-- billing_periods_historical: owner/admin guard
CREATE OR REPLACE FUNCTION public.billing_periods_historical(p_student_id bigint, p_through_date date, p_max_periods integer DEFAULT 240)
 RETURNS TABLE(period_start date, period_end date, deadline_used integer)
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  v_join_date date;
  v_semester_start_date date;
  v_current_deadline integer;
  v_start date;
  v_count integer := 0;
  v_period_end date;
  v_deadline_for_period integer;
begin
  if not (public.is_admin() or public.is_own_student(p_student_id)) then
    raise exception 'not authorized';
  end if;
  -- Fetch student's join_date, semester_start_date, and current deadline
  select join_date, semester_start_date, payment_deadline
    into v_join_date, v_semester_start_date, v_current_deadline
    from public.students
    where id = p_student_id;

  if not found then
    raise exception 'Student % not found', p_student_id;
  end if;

  -- Use semester_start_date if set, otherwise fall back to join_date
  -- This enables the "new semester billing reset" feature
  v_start := coalesce(v_semester_start_date, v_join_date);

  loop
    -- Get the deadline that was effective at the start of this period
    v_deadline_for_period := public.get_payment_deadline_at_date(p_student_id, v_start::timestamptz);

    -- Compute period end using that deadline
    v_period_end := public.next_billing_date(v_start, v_deadline_for_period);

    period_start := v_start;
    period_end := v_period_end;
    deadline_used := v_deadline_for_period;
    return next;

    v_count := v_count + 1;
    exit when v_start > p_through_date or v_count >= p_max_periods;
    v_start := period_end;
  end loop;
end;
$function$;

-- vocabulary_knowledge_for: owner/admin guard
CREATE OR REPLACE FUNCTION public.vocabulary_knowledge_for(p_student_id bigint)
 RETURNS TABLE(vocabulary_id uuid, english text, lesson_number integer, knowledge_state text, systems_with_success integer, success_events integer, retention_interval_days integer, last_evidence_at timestamp with time zone)
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
begin
  if not (public.is_admin() or public.is_teacher() or public.is_own_student(p_student_id)) then
    raise exception 'not authorized';
  end if;
  return query
  with ev as (
    select e.vocabulary_id as vid,
      sum(e.dictionary_correct)::int as dictionary_correct,
      sum(e.game_correct)::int as game_correct,
      sum(e.hw_meaning)::int as hw_meaning,
      sum(e.hw_usage)::int as hw_usage,
      sum(e.test_meaning)::int as test_meaning,
      sum(e.test_usage)::int as test_usage,
      max(e.last_evidence_at) as last_evidence_at
    from (
      select sdw.lesson_vocabulary_id as vocabulary_id,
        (sdw.times_correct > 0)::int as dictionary_correct,
        0 as game_correct, 0 as hw_meaning, 0 as hw_usage,
        0 as test_meaning, 0 as test_usage,
        sdw.last_reviewed_at as last_evidence_at
      from public.student_dictionary_words sdw
      where sdw.student_id = p_student_id
        and sdw.lesson_vocabulary_id is not null
      union all
      select gwh.vocabulary_id, 0,
        (gwh.times_correct > 0)::int, 0, 0, 0, 0, gwh.last_seen_at
      from public.game_word_history gwh
      where gwh.student_id = p_student_id
      union all
      select hq.vocabulary_id, 0, 0,
        count(*) filter (where ha.is_correct
          and (hq.question_type = 'multiple_choice'
            or (hq.question_type = 'translation' and hq.question_data ->> 'direction' = 'en2uz')))::int,
        count(*) filter (where ha.is_correct
          and hq.question_type = 'translation'
          and hq.question_data ->> 'direction' = 'uz2en')::int,
        0, 0, max(ha.graded_at)
      from public.homework_answers ha
      join public.homework_questions hq on hq.id = ha.question_id
      where ha.student_id = p_student_id
        and hq.vocabulary_id is not null
        and ha.is_correct is not null
      group by hq.vocabulary_id
      union all
      select it.vocabulary_id, 0, 0, 0, 0,
        count(*) filter (where an.is_correct
          and (it.stage = 'vocabulary'
            or (it.stage = 'writing' and it.question_type = 'translation'
              and it.prompt_data ->> 'direction' = 'en2uz')))::int,
        count(*) filter (where an.is_correct
          and it.stage = 'writing' and it.question_type = 'translation'
          and it.prompt_data ->> 'direction' = 'uz2en')::int,
        max(lt.submitted_at)
      from public.online_test_answers an
      join public.online_test_items it on it.id = an.item_id
      join (
        select distinct on (a.test_id) a.test_id, a.id as attempt_id, a.submitted_at
        from public.online_test_attempts a
        where a.student_id = p_student_id
          and a.status = 'submitted'
        order by a.test_id, a.submitted_at desc nulls last, a.id desc
      ) lt on lt.attempt_id = an.attempt_id
      where it.vocabulary_id is not null
      group by it.vocabulary_id
    ) e
    group by e.vocabulary_id
  ),
  srs as (
    select sdw.lesson_vocabulary_id as vid, sdw.state,
      sdw.interval_days, sdw.mastered_at
    from public.student_dictionary_words sdw
    where sdw.student_id = p_student_id
      and sdw.lesson_vocabulary_id is not null
  ),
  words as (
    select vid from ev
    union
    select vid from srs
  )
  select w.vid,
    lv.english,
    cl.lesson_number,
    case
      when coalesce(s.state, '') = 'LAPSED'
        and (
          coalesce(v.dictionary_correct, 0) > 0 or coalesce(v.game_correct, 0) > 0
          or coalesce(v.hw_meaning, 0) > 0 or coalesce(v.hw_usage, 0) > 0
          or coalesce(v.test_meaning, 0) > 0 or coalesce(v.test_usage, 0) > 0
        ) then 'LAPSED'
      when (
          coalesce(v.dictionary_correct, 0) > 0 or coalesce(v.game_correct, 0) > 0
          or coalesce(v.hw_meaning, 0) > 0 or coalesce(v.test_meaning, 0) > 0
        )
        and (coalesce(v.hw_usage, 0) > 0 or coalesce(v.test_usage, 0) > 0)
        and coalesce(s.state, '') <> 'LAPSED' then 'KNOWN'
      when (
          (coalesce(v.dictionary_correct, 0) > 0)::int + (coalesce(v.game_correct, 0) > 0)::int
          + ((coalesce(v.hw_meaning, 0) + coalesce(v.hw_usage, 0)) > 0)::int
          + ((coalesce(v.test_meaning, 0) + coalesce(v.test_usage, 0)) > 0)::int
        ) >= 2 then 'DEMONSTRATED'
      when coalesce(v.dictionary_correct, 0) + coalesce(v.game_correct, 0)
        + coalesce(v.hw_meaning, 0) + coalesce(v.hw_usage, 0)
        + coalesce(v.test_meaning, 0) + coalesce(v.test_usage, 0) = 0
        then 'NEW'
      else 'LEARNING'
    end as knowledge_state,
    (
      (coalesce(v.dictionary_correct, 0) > 0)::int + (coalesce(v.game_correct, 0) > 0)::int
      + ((coalesce(v.hw_meaning, 0) + coalesce(v.hw_usage, 0)) > 0)::int
      + ((coalesce(v.test_meaning, 0) + coalesce(v.test_usage, 0)) > 0)::int
    ) as systems_with_success,
    (coalesce(v.dictionary_correct, 0) + coalesce(v.game_correct, 0)
      + coalesce(v.hw_meaning, 0) + coalesce(v.hw_usage, 0)
      + coalesce(v.test_meaning, 0) + coalesce(v.test_usage, 0)) as success_events,
    coalesce(s.interval_days, 0) as retention_interval_days,
    v.last_evidence_at
  from words w
  left join ev v on v.vid = w.vid
  left join srs s on s.vid = w.vid
  join public.lesson_vocabulary lv on lv.id = w.vid
  left join public.lessons l on l.id = lv.lesson_id
  left join public.curriculum_lessons cl on cl.id = l.curriculum_lesson_id
  order by w.vid;
end;
$function$;
