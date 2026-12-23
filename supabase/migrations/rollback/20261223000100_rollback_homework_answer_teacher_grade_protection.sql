-- ROLLBACK for 20261223000100_homework_answer_teacher_grade_protection.sql
-- Restores the homework_answers_student_update policy to its
-- 20261108000000 state (no staff-graded guard) and drops the helper.

drop policy if exists homework_answers_student_update on public.homework_answers;
create policy homework_answers_student_update on public.homework_answers for update
  using (
    public.is_own_student(student_id)
    and not public.homework_question_finalized(question_id, student_id)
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

drop function if exists public.homework_answer_graded_by_staff(uuid);
