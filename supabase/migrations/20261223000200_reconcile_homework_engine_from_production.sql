-- 20261223000200_reconcile_homework_engine_from_production.sql
--
-- H6 (homework repair): reconcile STAGING with the PRODUCTION homework
-- engine, captured read-only from usqzcsoolkbuxyiiawmx on 2026-12-23.
-- Production is the source of truth for live behaviour (it runs later,
-- untracked revisions of these objects); staging's tracked-migration
-- versions diverge and block end-to-end verification.
--
-- Reconciled here (staging was missing / differed):
--   1. homework_status.submission_quality text DEFAULT 'pending_review'
--      + homework_status_submission_quality_check (staging lacked both;
--      the grading roster writes this column on every grade)
--   2. award_homework_points(bigint,bigint,numeric,text,uuid) — exists
--      only in production (untracked). Captured verbatim, WITH one fix:
--      SECURITY DEFINER + granted to anon/authenticated with no caller
--      role check let any student award themselves points (confirmed
--      vulnerability). A staff-only guard is added and anon execute
--      revoked. Behaviour for legitimate staff calls is unchanged.
--   3. auto_grade_homework_answer(bigint) and submit_homework_attempt(bigint):
--      production runs later untracked revisions than the tracked
--      migrations staging applied. Production definitions restored
--      verbatim so staging verifies the behaviour students actually get.
--
-- Deliberately NOT reconciled:
--   * homework_answers_student_update — staging carries the NEWER
--     20261223000100 teacher-grade protection (H3); production receives
--     that fix via its own migration at release.
--   * All other engine tables/policies/indexes/trigger verified identical.
--
-- Rollback: supabase/migrations/rollback/20261223000200_rollback_reconcile_homework_engine.sql

-- 1. submission_quality (production definition)
alter table public.homework_status add column if not exists submission_quality text default 'pending_review'::text;

do $$ begin
  if not exists (
    select 1 from pg_constraint
    where conname = 'homework_status_submission_quality_check' and conrelid = 'public.homework_status'::regclass
  ) then
    alter table public.homework_status
      add constraint homework_status_submission_quality_check
      CHECK ((submission_quality = ANY (ARRAY['pending_review'::text, 'valid'::text, 'invalid'::text, 'corrected'::text])));
  end if;
end $$;

-- 2. award_homework_points (production def + staff guard)
CREATE OR REPLACE FUNCTION public.award_homework_points(p_homework_id bigint, p_student_id bigint, p_points numeric, p_reason text, p_awarded_by uuid)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  v_status text;
  v_submission_quality text;
  v_score numeric;
  v_points_awarded integer;
  v_student_level text;
  v_transaction_id bigint;
begin
  -- Look up the student's level for the point ledger
  select s.level into v_student_level
  from public.students s
  where s.id = p_student_id;

  if v_student_level is null then
    raise exception 'Student not found or not linked' using errcode = 'P0001';
  end if;

  -- 0. Only staff may award points. p_awarded_by is client-supplied and is
  -- never trusted as an authorization check (confirmed vulnerability:
  -- the RPC was executable by any authenticated user / anon).
  if not (coalesce(public.is_teacher(), false) or coalesce(public.is_admin(), false)) then
    raise exception 'Only teachers and administrators can award homework points' using errcode = '42501';
  end if;

  -- Verify the homework_status row exists and belongs to this student
  select hs.status, hs.submission_quality, hs.score, hs.points_awarded
  into v_status, v_submission_quality, v_score, v_points_awarded
  from public.homework_status hs
  where hs.homework_id = p_homework_id
    and hs.student_id = p_student_id;

  if not found then
    raise exception 'Homework status not found for this student' using errcode = 'P0001';
  end if;

  -- Server-side integrity checks: ALL of these must be true
  -- 1. Must be Graded by the teacher
  if v_status != 'Graded' then
    raise exception 'Points can only be awarded on Graded submissions' using errcode = 'P0001';
  end if;

  -- 2. Must have a valid submission quality (teacher-authorized)
  if v_submission_quality != 'valid' then
    raise exception 'Points cannot be awarded on % submissions', coalesce(v_submission_quality, 'unknown') using errcode = 'P0001';
  end if;

  -- 3. Must not already have points awarded (prevents duplicates)
  if v_points_awarded is not null then
    raise exception 'Points already awarded for this submission' using errcode = 'P0001';
  end if;

  -- 4. Point value must be valid
  if p_points <= 0 or p_points > 100 then
    raise exception 'Invalid point value: must be 1-100' using errcode = 'P0001';
  end if;

  -- Mark homework_status as awarded FIRST (before point_transactions insert)
  -- so the backup trigger can verify the award was authorized
  update public.homework_status
  set points_awarded = p_points::integer,
      points_transaction_id = null
  where homework_id = p_homework_id
    and student_id = p_student_id;

  -- Award points through the existing ledger
  insert into public.point_transactions (
    student_id,
    level,
    category_id,
    category_key,
    points,
    reason,
    awarded_by,
    lesson_date,
    is_baseline,
    is_reversal
  ) values (
    p_student_id,
    v_student_level,
    null,
    'homework',
    p_points,
    p_reason,
    p_awarded_by,
    current_date,
    false,
    false
  ) returning id into v_transaction_id;

  -- Link the transaction back to homework_status
  update public.homework_status
  set points_transaction_id = v_transaction_id
  where homework_id = p_homework_id
    and student_id = p_student_id;

  return jsonb_build_object(
    'success', true,
    'transaction_id', v_transaction_id,
    'points', p_points,
    'homework_id', p_homework_id,
    'student_id', p_student_id
  );
end;
$function$;

revoke execute on function public.award_homework_points(bigint, bigint, numeric, text, uuid) from anon;
grant execute on function public.award_homework_points(bigint, bigint, numeric, text, uuid) to authenticated;

-- 3. production revisions of the grading/finalization pair
CREATE OR REPLACE FUNCTION public.auto_grade_homework_answer(p_answer_id bigint)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  v_answer record;
  v_question record;
  v_is_correct boolean;
  v_points smallint;
  v_ans_text text;
  v_norm_ans text;
  v_found boolean;
  v_at text[];
  v_sent text;
  v_rw jsonb;
  v_rw_item text;
  k int;
begin
  select a.*, q.question_type, q.question_data, q.points, q.accepted_targets
  into v_answer
  from public.homework_answers a
  join public.homework_questions q on a.question_id = q.id
  where a.id = p_answer_id;

  if not found then
    return false;
  end if;

  select * into v_question
  from public.homework_questions
  where id = v_answer.question_id;

  if not found then
    return false;
  end if;

  v_is_correct := false;

  case v_question.question_type
    when 'multiple_choice' then
      v_is_correct := (v_answer.answer_data->>'selected_index')::int = (v_question.question_data->>'correct_index')::int;

    when 'fill_blank' then
      v_ans_text := v_answer.answer_data->>'answer';
      v_norm_ans := lower(public.normalize_translation_answer(v_ans_text));
      v_found := false;
      if v_norm_ans is not null and v_norm_ans <> '' then
        if lower(public.normalize_translation_answer(v_question.question_data->>'answer')) = v_norm_ans
           and nullif(v_question.question_data->>'answer', '') is not null then
          v_found := true;
        else
          v_at := coalesce(v_question.accepted_targets, '{}');
          for k in 1 .. coalesce(array_length(v_at, 1), 0) loop
            if lower(public.normalize_translation_answer(v_at[k])) = v_norm_ans
               and nullif(v_at[k], '') is not null then
              v_found := true;
              exit;
            end if;
          end loop;
        end if;
      end if;
      v_is_correct := v_found;

    when 'translation' then
      v_ans_text := v_answer.answer_data->>'answer';
      v_norm_ans := lower(public.normalize_translation_answer(v_ans_text));
      v_found := false;
      if v_norm_ans is not null and v_norm_ans <> '' then
        if lower(public.normalize_translation_answer(v_question.question_data->>'target_text')) = v_norm_ans
           and public.normalize_translation_answer(v_question.question_data->>'target_text') <> '' then
          v_found := true;
        else
          v_at := coalesce(v_question.accepted_targets, '{}');
          for k in 1 .. coalesce(array_length(v_at, 1), 0) loop
            if lower(public.normalize_translation_answer(v_at[k])) = v_norm_ans
               and public.normalize_translation_answer(v_at[k]) <> '' then
              v_found := true;
              exit;
            end if;
          end loop;
        end if;
      end if;
      v_is_correct := v_found;

    when 'ordering' then
      begin
        v_is_correct := (v_answer.answer_data->>'order')::jsonb = (v_question.question_data->>'correct_order')::jsonb;
      exception when others then
        v_is_correct := false;
      end;

    when 'matching' then
      begin
        v_is_correct := (v_answer.answer_data->>'pairs')::jsonb = (v_question.question_data->>'correct_pairs')::jsonb;
      exception when others then
        v_is_correct := false;
      end;

    when 'short_answer' then
      -- Exact keys only. Open-ended production (no accepted_targets) is
      -- score-neutral: always incorrect (0 pts) but finalizable. Never
      -- credit arbitrary text.
      v_ans_text := v_answer.answer_data->>'answer';
      v_norm_ans := lower(public.normalize_translation_answer(v_ans_text));
      v_at := coalesce(v_question.accepted_targets, '{}');
      if coalesce(array_length(v_at, 1), 0) > 0 then
        v_found := false;
        if v_norm_ans is not null and v_norm_ans <> '' then
          for k in 1 .. array_length(v_at, 1) loop
            if lower(public.normalize_translation_answer(v_at[k])) = v_norm_ans
               and public.normalize_translation_answer(v_at[k]) <> '' then
              v_found := true;
              exit;
            end if;
          end loop;
        end if;
        v_is_correct := v_found;
      else
        v_is_correct := false;
      end if;

    when 'sentence_creation' then
      -- Score-neutral until required_words metadata exists. Non-empty text
      -- is preserved but never marked correct without a key.
      v_sent := coalesce(v_answer.answer_data->>'sentence', '');
      if btrim(v_sent) = '' then
        v_is_correct := false;
      else
        v_rw := coalesce(v_question.question_data->'required_words', '[]'::jsonb);
        if jsonb_typeof(v_rw) = 'array' and jsonb_array_length(v_rw) > 0 then
          v_found := true;
          for k in 0 .. jsonb_array_length(v_rw) - 1 loop
            v_rw_item := lower(v_rw->>k);
            if v_rw_item is not null and v_rw_item <> ''
               and position(v_rw_item in lower(v_sent)) = 0 then
              v_found := false;
              exit;
            end if;
          end loop;
          v_is_correct := v_found;
        else
          v_is_correct := false;
        end if;
      end if;

    when 'reading_comprehension' then
      -- Score-neutral until per-sub-question answer keys are authored.
      -- Submitted sub-answers are preserved; correctness is always false.
      v_is_correct := false;

    else
      v_is_correct := false;
  end case;

  v_is_correct := coalesce(v_is_correct, false);
  v_points := case when v_is_correct then v_question.points else 0 end;
  update public.homework_answers
  set is_correct = v_is_correct,
      auto_graded = true,
      points_earned = v_points,
      graded_at = now(),
      graded_by = (select id from public.profiles where id = auth.uid())
  where id = p_answer_id;
  return v_is_correct;
end;
$function$;

CREATE OR REPLACE FUNCTION public.submit_homework_attempt(p_homework_id bigint)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  v_student_id bigint;
  v_student_level text;
  v_student_status text;
  v_hw_level text;
  v_existing_score numeric;
  v_existing_feedback text;
  v_req_total int;
  v_missing int;
  v_max_points int;
  v_earned_points int;
  v_pct int;
  v_review jsonb := '[]'::jsonb;
  r record;
  v_ok boolean;
begin
  select s.id, s.level, s.status into v_student_id, v_student_level, v_student_status
  from public.students s
  where s.profile_id = auth.uid();

  if v_student_id is null then
    raise exception 'No student record for the current user';
  end if;
  if v_student_status <> 'Active' then
    raise exception 'Inactive students cannot submit homework';
  end if;

  select h.level into v_hw_level
  from public.homework h
  where h.id = p_homework_id;
  if v_hw_level is null and not exists (select 1 from public.homework h where h.id = p_homework_id) then
    raise exception 'Homework not found';
  end if;
  if v_hw_level is not null and v_hw_level <> v_student_level then
    raise exception 'This homework is not assigned to your level';
  end if;

  select hs.score, hs.feedback into v_existing_score, v_existing_feedback
  from public.homework_status hs
  where hs.homework_id = p_homework_id and hs.student_id = v_student_id;
  if v_existing_score is not null then
    if v_existing_feedback is null or v_existing_feedback not like 'Auto-finalized%' then
      raise exception 'This homework was already graded by the teacher';
    end if;
    return jsonb_build_object(
      'homework_id', p_homework_id,
      'percentage', v_existing_score::int,
      'correct_points', null,
      'max_points', null,
      'resubmitted', true,
      'review', '[]'::jsonb
    );
  end if;

  -- Every required question must have an answer row (all 8 types remain
  -- submittable; score-neutral production does not block finalization).
  select count(*)
    into v_req_total
  from public.homework_questions q
  join public.homework_stages s on s.id = q.stage_id
  where s.homework_id = p_homework_id
    and coalesce(s.is_required, true);

  if v_req_total = 0 then
    raise exception 'This homework has no gradable questions';
  end if;

  select count(*) into v_missing
  from public.homework_questions q
  join public.homework_stages s on s.id = q.stage_id
  where s.homework_id = p_homework_id
    and coalesce(s.is_required, true)
    and not exists (
      select 1 from public.homework_answers a
      where a.question_id = q.id and a.student_id = v_student_id
    );
  if v_missing > 0 then
    raise exception 'Homework is not complete yet';
  end if;

  for r in
    select a.id as aid, a.question_id as qid, q.question_type as qtype
    from public.homework_answers a
    join public.homework_questions q on q.id = a.question_id
    join public.homework_stages s on s.id = q.stage_id
    where s.homework_id = p_homework_id
      and coalesce(s.is_required, true)
      and a.student_id = v_student_id
  loop
    perform public.auto_grade_homework_answer(r.aid);
    select a.is_correct into v_ok
    from public.homework_answers a where a.id = r.aid;
    if v_ok is null then
      raise exception 'Grading failed; nothing was finalized';
    end if;
    v_review := v_review || jsonb_build_object(
      'question_id', r.qid, 'type', r.qtype, 'is_correct', v_ok
    );
  end loop;

  perform public.ensure_homework_stage_progress(p_homework_id, v_student_id);
  for r in
    select s.id as sid
    from public.homework_stages s
    where s.homework_id = p_homework_id
      and coalesce(s.is_required, true)
  loop
    perform public.check_homework_stage_completion(p_homework_id, v_student_id, r.sid);
  end loop;

  -- Score counts only score-counted questions: deterministic 5 types plus
  -- short_answer WITH accepted_targets. Score-neutral production
  -- (short_answer without targets, sentence_creation,
  -- reading_comprehension) is required for completion but ignored in the
  -- grade (0 earned, 0 max) so it neither inflates nor deflates the score.
  select coalesce(sum(q.points), 0) into v_max_points
  from public.homework_questions q
  join public.homework_stages s on s.id = q.stage_id
  where s.homework_id = p_homework_id
    and coalesce(s.is_required, true)
    and (
      q.question_type in ('multiple_choice', 'fill_blank', 'translation', 'matching', 'ordering')
      or (q.question_type = 'short_answer'
          and q.accepted_targets is not null
          and array_length(q.accepted_targets, 1) > 0)
    );

  if v_max_points <= 0 then
    -- All-score-neutral homework: completion itself finalizes at 100.
    insert into public.homework_status
      (homework_id, student_id, status, score, feedback, submitted_at)
    values
      (p_homework_id, v_student_id, 'Graded', 100,
       format('Auto-finalized: all required work submitted (score-neutral content)'),
       now())
    on conflict (homework_id, student_id)
    do update set
      status = 'Graded',
      score = excluded.score,
      feedback = excluded.feedback,
      submitted_at = excluded.submitted_at;

    return jsonb_build_object(
      'homework_id', p_homework_id,
      'correct_points', 0,
      'max_points', 0,
      'percentage', 100,
      'resubmitted', false,
      'review', v_review
    );
  end if;

  select coalesce(sum(a.points_earned), 0) into v_earned_points
  from public.homework_answers a
  join public.homework_questions q on q.id = a.question_id
  join public.homework_stages s on s.id = q.stage_id
  where s.homework_id = p_homework_id
    and coalesce(s.is_required, true)
    and a.student_id = v_student_id
    and (
      q.question_type in ('multiple_choice', 'fill_blank', 'translation', 'matching', 'ordering')
      or (q.question_type = 'short_answer'
          and q.accepted_targets is not null
          and array_length(q.accepted_targets, 1) > 0)
    );

  v_pct := greatest(0, least(100, round(100.0 * v_earned_points / v_max_points)::int));

  insert into public.homework_status
    (homework_id, student_id, status, score, feedback, submitted_at)
  values
    (p_homework_id, v_student_id, 'Graded', v_pct,
     format('Auto-finalized: %s/%s points (%s%%)', v_earned_points, v_max_points, v_pct),
     now())
  on conflict (homework_id, student_id)
  do update set
    status = 'Graded',
    score = excluded.score,
    feedback = excluded.feedback,
    submitted_at = excluded.submitted_at;

  return jsonb_build_object(
    'homework_id', p_homework_id,
    'correct_points', v_earned_points,
    'max_points', v_max_points,
    'percentage', v_pct,
    'resubmitted', false,
    'review', v_review
  );
end;
$function$;
