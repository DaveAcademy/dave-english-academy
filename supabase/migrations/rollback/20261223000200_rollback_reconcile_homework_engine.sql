-- ROLLBACK for 20261223000200_reconcile_homework_engine_from_production.sql
--
-- Restores STAGING's pre-reconciliation state (the tracked-migration
-- versions). This rollback is meaningful on staging only; production
-- already runs the production revisions of these functions.
--
-- NOTE: award_homework_points had NO staging version before the
-- reconciliation (prod-only, untracked) — rollback drops it. Production
-- rollback must instead keep the function and only remove the staff
-- guard + re-grant anon if that is ever genuinely desired (not
-- recommended — it re-opens the self-award vulnerability).

do $$ begin
  if exists (select 1 from pg_constraint where conname = 'homework_status_submission_quality_check' and conrelid = 'public.homework_status'::regclass) then
    alter table public.homework_status drop constraint homework_status_submission_quality_check;
  end if;
end $$;

alter table public.homework_status drop column if exists submission_quality;

drop function if exists public.award_homework_points(bigint, bigint, numeric, text, uuid);

create or replace function public.auto_grade_homework_answer(p_answer_id bigint)
 returns boolean
 language plpgsql
 security definer
 set search_path to 'public'
as $function$
declare
  v_answer record;
  v_question record;
  v_is_correct boolean;
  v_points smallint;
begin
  select a.*, q.question_type, q.question_data, q.points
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
      v_is_correct := lower(v_answer.answer_data->>'answer') = lower(v_question.question_data->>'answer')
        and nullif(v_question.question_data->>'answer', '') is not null;
    when 'translation' then
      v_is_correct := lower(public.normalize_translation_answer(v_answer.answer_data->>'answer')) = lower(public.normalize_translation_answer(v_question.question_data->>'target_text'))
        and public.normalize_translation_answer(v_question.question_data->>'target_text') <> '';
    when 'ordering' then
      v_is_correct := (v_answer.answer_data->>'order')::jsonb = (v_question.question_data->>'correct_order')::jsonb;
    when 'matching' then
      v_is_correct := (v_answer.answer_data->>'pairs')::jsonb = (v_question.question_data->>'correct_pairs')::jsonb;
    else
      v_is_correct := null;
  end case;

  if v_is_correct is not null then
    v_points := case when v_is_correct then v_question.points else 0 end;
    update public.homework_answers
    set is_correct = v_is_correct,
        auto_graded = true,
        points_earned = v_points,
        graded_at = now(),
        graded_by = (select id from public.profiles where id = auth.uid())
    where id = p_answer_id;
    return v_is_correct;
  else
    return false;
  end if;
end;
$function$;

-- staging's prior submit_homework_attempt = tracked migration 20261110000000
-- (identical text lives there; abbreviated restore via the tracked migration
-- is the recovery path if this rollback is ever run: re-apply migration
-- 20261110000000_homework_full_auto_grading.sql's function definition).
