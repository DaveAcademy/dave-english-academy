-- 20261223000100_homework_answer_teacher_grade_protection.sql
--
-- H3 (Homework Submission Audit 2026-12-23, repair phase): close the
-- teacher-grade erasure vector on homework_answers.
--
-- Intended retry rules (confirmed with the owner's brief + live behaviour):
--   * auto-graded answers: students may retry until the homework is
--     finalized — the frontend re-upserts the answer with the grade fields
--     reset (is_correct/auto_graded/points_earned/graded_at/graded_by =
--     null/false/0), which satisfies homework_answers_student_update's
--     grade-neutral WITH CHECK. Verified working on staging.
--   * staff-graded answers (HomeworkAnswerReview / gradeHomeworkAnswer
--     writes graded_by = teacher/admin profile): NOT retryable — a student
--     re-upsert with the same payload-reset shape currently ERASES the
--     teacher's per-answer grading (is_correct → null, graded_by → null)
--     for any homework that is not yet finalized, e.g. while a score-neutral
--     homework sits in 'Submitted' awaiting review. That is score/feedback
--     manipulation, closed here.
--   * finalized homework stays fully locked (homework_question_finalized
--     guard unchanged).
--
-- Mechanics: the existing UPDATE policy's USING clause does not look at who
-- graded the existing row, so the payload-reset upsert sails through the
-- grade-neutral WITH CHECK (the new row is clean). Adding a staff-graded
-- guard to USING blocks the update while leaving every legitimate flow —
-- auto-retry, auto_grade_homework_answer (security definer, bypasses RLS),
-- teacher re-grading, and submit_homework_attempt's internal re-grade —
-- untouched.
--
-- Rollback: supabase/migrations/rollback/20261223000100_rollback_homework_answer_teacher_grade_protection.sql

create or replace function public.homework_answer_graded_by_staff(p_graded_by uuid)
returns boolean
language sql
stable
security definer
set search_path = 'public'
as $$
  select p_graded_by is not null and exists (
    select 1 from public.profiles
    where id = p_graded_by
      and role in ('teacher', 'administrator')
  );
$$;

revoke execute on function public.homework_answer_graded_by_staff(uuid) from anon, public;
grant execute on function public.homework_answer_graded_by_staff(uuid) to authenticated;

drop policy if exists homework_answers_student_update on public.homework_answers;
create policy homework_answers_student_update on public.homework_answers for update
  using (
    public.is_own_student(student_id)
    and not public.homework_question_finalized(question_id, student_id)
    and not coalesce(public.homework_answer_graded_by_staff(graded_by), false)
  )
  with check (
    public.is_own_student(student_id)
    and not public.homework_question_finalized(question_id, student_id)
    and is_correct is null
    and auto_graded = false
    and points_earned = 0
    and graded_at is null
    and graded_by is null
  );
