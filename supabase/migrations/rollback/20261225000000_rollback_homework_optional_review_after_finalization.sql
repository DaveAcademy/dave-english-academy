-- ROLLBACK for 20261225000000_homework_optional_review_after_finalization.sql
-- Restores the homework-wide finalization guard and the prior insert policy.
-- Note: rolling back re-locks optional Review questions after finalization
-- (the original bug); use only if the correction must be withdrawn.

create or replace function public.homework_question_finalized(p_question_id bigint, p_student_id bigint)
returns boolean
language sql
stable
security definer
set search_path = 'public'
as $$
  select coalesce((
    select public.homework_is_finalized(s.homework_id, p_student_id)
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
  );
