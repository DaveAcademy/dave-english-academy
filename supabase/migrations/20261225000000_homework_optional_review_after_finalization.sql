-- 20261225000000_homework_optional_review_after_finalization.sql
--
-- Owner-approved correction: optional Review stages (is_required = false)
-- remain completable after required homework finalization, while required
-- stages stay locked.
--
-- Root cause: homework_question_finalized() was homework-wide, so the
-- homework_answers RLS insert/update policies blocked every student answer
-- write once the required stages auto-finalized — including optional Review
-- questions the UI now keeps open (commit 5318e0c).
--
-- Fix:
--   1. homework_question_finalized(question_id, student_id) is now
--      stage-aware: a question is locked by finalization only when its
--      stage is required (coalesce(is_required, true) — the same rule
--      submit_homework_attempt uses for grading, completeness and points).
--      Optional stages (is_required = false) are not locked by finalization.
--   2. homework_answers_student_insert now requires grade-neutral fields
--      (same WITH CHECK as the update policy) so a student cannot insert a
--      pre-graded row for an optional stage after finalization.
--
-- Preserved:
--   * Required-stage answers stay immutable after finalization.
--   * Staff-graded answers stay protected (homework_answer_graded_by_staff).
--   * submit_homework_attempt returns the stored auto-finalized score
--     unchanged (resubmitted = true) and never recomputes or re-awards points.
--   * auto_grade_homework_answer only updates the individual answer row; it
--     never touches homework_status or point_transactions.
--   * No RLS is weakened: the update policy is unchanged; the insert policy
--     is tightened.
--
-- Rollback: supabase/migrations/rollback/20261225000000_rollback_homework_optional_review_after_finalization.sql

create or replace function public.homework_question_finalized(p_question_id bigint, p_student_id bigint)
returns boolean
language sql
stable
security definer
set search_path = 'public'
as $$
  select coalesce((
    select public.homework_is_finalized(s.homework_id, p_student_id)
           and coalesce(s.is_required, true)
    from public.homework_questions q
    join public.homework_stages s on s.id = q.stage_id
    where q.id = p_question_id
  ), false);
$$;

revoke execute on function public.homework_question_finalized(bigint, bigint) from anon;
revoke execute on function public.homework_question_finalized(bigint, bigint) from public;
grant execute on function public.homework_question_finalized(bigint, bigint) to authenticated;

drop policy if exists homework_answers_student_insert on public.homework_answers;
create policy homework_answers_student_insert on public.homework_answers for insert
  with check (
    public.is_own_student(student_id)
    and not public.homework_question_finalized(question_id, student_id)
    and is_correct is null
    and auto_graded = false
    and points_earned = 0
    and graded_at is null
    and graded_by is null
  );
