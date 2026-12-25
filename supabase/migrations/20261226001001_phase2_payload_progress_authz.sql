-- Phase 2b: IDOR defense-in-depth for attempt payload/progress RPCs (staging-first).
-- Allows owner/admin/teacher/service_role; blocks other authenticated users.

CREATE OR REPLACE FUNCTION public.iq_attempt_payload(p_attempt_id bigint)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  v_attempt public.iq_attempts%rowtype;
  v_challenge public.iq_challenges%rowtype;
  v_owner bigint;
  v_qids bigint[];
  v_used int;
  v_best numeric;
  v_items jsonb;
  v_answers jsonb;
  v_explanations jsonb;
begin
  select * into v_attempt from public.iq_attempts a where a.id = p_attempt_id;
  if not found then
    raise exception 'attempt not found' using errcode = 'insufficient_privilege';
  end if;
  if not (public.is_admin() or public.is_teacher() or public.is_own_student(v_attempt.student_id) or (auth.jwt()->>'role')='service_role') then
    raise exception 'not authorized';
  end if;
  v_owner := v_attempt.student_id;
  select * into v_challenge from public.iq_challenges c where c.id = v_attempt.challenge_id;

  select coalesce(array_agg(t.id_text::bigint), '{}') into v_qids
    from jsonb_array_elements_text(v_attempt.question_ids) as t(id_text);

  select count(*) into v_used from public.iq_attempts a
    where a.student_id = v_owner and a.challenge_id = v_attempt.challenge_id;

  select max(a.percentage) into v_best from public.iq_attempts a
    where a.student_id = v_owner and a.challenge_id = v_attempt.challenge_id
      and a.status = 'submitted';

  -- Content projection: answer_key, explanation and any review metadata are
  -- never part of this object. Explanation is revealed only after grading.
  select coalesce(jsonb_agg(jsonb_build_object(
      'id', it.id, 'category', it.category, 'difficulty', it.difficulty,
      'question_type', it.question_type, 'prompt', it.prompt,
      'stimulus', it.stimulus, 'options', it.options, 'points', it.points,
      'time_limit_sec', it.time_limit_sec) order by it.ord), '[]'::jsonb)
    into v_items
  from (
    select q.id, q.category, q.difficulty, q.question_type, q.prompt,
           q.stimulus, q.options, q.points, q.time_limit_sec, e.ord
    from jsonb_array_elements_text(v_attempt.question_ids) with ordinality as e(id_text, ord)
    join public.iq_questions q on q.id = e.id_text::bigint
  ) it;

  if v_attempt.status = 'in_progress' then
    select coalesce(jsonb_object_agg(an.question_id::text,
      jsonb_build_object('answer', an.answer)), '{}'::jsonb)
      into v_answers
      from public.iq_answers an where an.attempt_id = v_attempt.id;
    v_explanations := '{}'::jsonb;
  else
    select coalesce(jsonb_object_agg(an.question_id::text,
      jsonb_build_object('answer', an.answer, 'is_correct', an.is_correct,
                         'points_earned', an.points_earned)), '{}'::jsonb)
      into v_answers
      from public.iq_answers an where an.attempt_id = v_attempt.id;
    select coalesce(jsonb_object_agg(q.id::text, q.explanation), '{}'::jsonb)
      into v_explanations
      from public.iq_questions q
      where q.id = any (v_qids) and q.explanation is not null;
  end if;

  return jsonb_build_object(
    'attempt', jsonb_build_object(
      'id', v_attempt.id,
      'challenge_id', v_attempt.challenge_id,
      'status', v_attempt.status,
      'started_at', v_attempt.started_at,
      'deadline', v_attempt.deadline,
      'server_now', now(),
      'submitted_at', v_attempt.submitted_at,
      'scheduled_date', v_attempt.scheduled_date,
      'score', v_attempt.score,
      'max_score', v_attempt.max_score,
      'percentage', v_attempt.percentage,
      'category_scores', v_attempt.category_scores,
      'correct_count', v_attempt.correct_count,
      'performance_level', v_attempt.performance_level,
      'duration_ms', v_attempt.duration_ms),
    'challenge', jsonb_build_object(
      'id', v_challenge.id, 'slug', v_challenge.slug, 'kind', v_challenge.kind,
      'title', v_challenge.title, 'time_limit_sec', v_challenge.time_limit_sec),
    'attempts_used', v_used,
    'attempts_allowed', 3,
    'personal_best', v_best,
    'items', v_items,
    'answers', v_answers,
    'explanations', v_explanations);
end;
$function$;

CREATE OR REPLACE FUNCTION public.reading_attempt_payload(p_attempt_id bigint)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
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
  if not (public.is_admin() or public.is_teacher() or public.is_own_student(v_attempt.student_id) or (auth.jwt()->>'role')='service_role') then
    raise exception 'not authorized';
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
$function$;

CREATE OR REPLACE FUNCTION public.placement_attempt_progress(p_attempt_id bigint)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  v_attempt public.placement_attempts;
  v_asked bigint[];
  v_lvl smallint;
  v_rec record;
  v_levels jsonb := '{}'::jsonb;
  v_skills jsonb := '{}'::jsonb;
  v_plan_skills constant text[] := array['grammar','vocabulary'];
  v_total int := 0;
  v_answered_total int := 0;
  v_s text;
begin
  select * into v_attempt from public.placement_attempts a where a.id = p_attempt_id;
  if v_attempt.id is null then
    return jsonb_build_object('levels', '{}'::jsonb, 'skills', '{}'::jsonb,
      'total_asked', 0, 'total_answered', 0, 'total_questions', public.placement_total_questions(),
      'current_level', 1, 'question_number', 0);
  end if;

  if not (public.is_admin() or public.is_teacher() or public.is_own_student(v_attempt.student_id) or (auth.jwt()->>'role')='service_role') then
    raise exception 'not authorized';
  end if;

  v_asked := coalesce(
    (select array_agg(value::bigint) from jsonb_array_elements(v_attempt.asked_question_ids) value),
    '{}'::bigint[]
  );

  for v_lvl in 1..6 loop
    select
      count(*) as asked,
      count(pa.*) filter (where pa.answer is not null or pa.skipped) as answered,
      count(*) filter (where pa.is_correct is true) as correct,
      count(*) filter (where pa.skipped is true or pa.is_correct is false) as wrong
    into v_rec
    from unnest(v_asked) aq
    join public.placement_questions q on q.id = aq and q.cefr_level = v_lvl
    left join public.placement_answers pa
      on pa.attempt_id = p_attempt_id and pa.question_id = q.id;

    v_levels := v_levels || jsonb_build_object(v_lvl::text, jsonb_build_object(
      'asked', coalesce(v_rec.asked, 0),
      'answered', coalesce(v_rec.answered, 0),
      'correct', coalesce(v_rec.correct, 0),
      'wrong', coalesce(v_rec.wrong, 0)
    ));
    v_total := v_total + coalesce(v_rec.asked, 0);
    v_answered_total := v_answered_total + coalesce(v_rec.answered, 0);
  end loop;

  foreach v_s in array v_plan_skills loop
    select
      count(*) as asked,
      count(pa.*) filter (where pa.answer is not null or pa.skipped) as answered,
      count(*) filter (where pa.is_correct is true) as correct
    into v_rec
    from unnest(v_asked) aq
    join public.placement_questions q on q.id = aq and q.skill = v_s
    left join public.placement_answers pa
      on pa.attempt_id = p_attempt_id and pa.question_id = q.id;

    v_skills := v_skills || jsonb_build_object(v_s, jsonb_build_object(
      'asked', coalesce(v_rec.asked, 0),
      'answered', coalesce(v_rec.answered, 0),
      'correct', coalesce(v_rec.correct, 0)
    ));
  end loop;

  return jsonb_build_object(
    'levels', v_levels,
    'skills', v_skills,
    'total_asked', v_total,
    'total_answered', v_answered_total,
    'total_questions', public.placement_total_questions(),
    'current_level', least(6::smallint, (v_total / public.placement_questions_per_level() + 1)::smallint),
    'question_number', v_total
  );
end;
$function$;