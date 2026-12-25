-- ROLLBACK for 20261226000001_homework_empty_stage_unlock.sql
-- Restores ensure_homework_stage_progress without the per-stage completion
-- re-evaluation. NOTE: rolling back re-locks the stage after any empty
-- required stage on the next ensure call (the blocking defect returns) - use
-- only to withdraw the correction. Existing completed progress rows are left
-- as they are (no destructive state change).

create or replace function public.ensure_homework_stage_progress(p_homework_id bigint, p_student_id bigint)
returns void
language plpgsql
security definer
set search_path = 'public'
as $fn$
declare
  v_stage record;
begin
  if not coalesce(public.is_own_student(p_student_id), false) then
    raise exception 'Not your homework progress' using errcode = '42501';
  end if;

  for v_stage in select id, stage_number from public.homework_stages where homework_id = p_homework_id
  loop
    insert into public.homework_stage_progress (homework_id, student_id, stage_id, status, total_points)
    select p_homework_id, p_student_id, v_stage.id,
      case when v_stage.stage_number = 1 then 'not_started' else 'locked' end,
      coalesce((
        select sum(q.points) from public.homework_questions q
        where q.stage_id = v_stage.id
      ), 0)
    on conflict (homework_id, student_id, stage_id) do nothing;
  end loop;
end;
$fn$;

revoke execute on function public.ensure_homework_stage_progress(bigint, bigint) from anon;
revoke execute on function public.ensure_homework_stage_progress(bigint, bigint) from public;
grant execute on function public.ensure_homework_stage_progress(bigint, bigint) to authenticated;
