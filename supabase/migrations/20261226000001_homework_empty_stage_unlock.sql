-- 20261226000001_homework_empty_stage_unlock.sql
--
-- Owner-reported defect class (TASK 2): 29 homework contain a REQUIRED stage
-- with zero questions in a non-final position (hw 37-104: empty grammar stage
-- 2 of 4; hw 125-131: empty vocabulary stage 1 of 3). The client only calls
-- check_homework_stage_completion after answering a question, so an empty
-- required stage is never completed and the NEXT stage stays locked forever -
-- the homework cannot be completed at all.
--
-- Fix (smallest, server-authoritative, consistent with the documented rule
-- "0 = 0 completes empty stages" already implemented in
-- check_homework_stage_completion): ensure_homework_stage_progress runs in
-- TWO passes - first it ensures every progress row, THEN it re-evaluates
-- completion for every stage. The flow-open RPC the client already calls
-- therefore auto-completes empty required stages and unlocks the stage that
-- follows them. (A single pass is not enough: the unlock inside
-- check_homework_stage_completion targets the NEXT stage's progress row,
-- which does not exist yet while the insert loop is still running.)
-- Populated stages re-evaluate harmlessly.
--
-- Effects on existing rows: progress rows for empty required stages flip from
-- not_started/locked to completed and the next stage unlocks - live progress
-- state only; no answers, grades, points, or submissions are touched.
-- No RLS, grant, or table changes.
--
-- Rollback: supabase/migrations/rollback/20261226000001_rollback_homework_empty_stage_unlock.sql

create or replace function public.ensure_homework_stage_progress(p_homework_id bigint, p_student_id bigint)
returns void
language plpgsql
security definer
set search_path = 'public'
as $fn$
declare
  v_stage record;
begin
  -- Ownership guard (B10): identity comes from the session, never from
  -- parameters. Blocks completing/creating progress for another student.
  if not coalesce(public.is_own_student(p_student_id), false) then
    raise exception 'Not your homework progress' using errcode = '42501';
  end if;

  -- Pass 1: ensure every progress row exists.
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

  -- Pass 2: re-evaluate completion for every stage (all rows now exist, so
  -- the next-stage unlock inside check_homework_stage_completion can land).
  -- Completes empty required stages (0 = 0) and unlocks what follows them.
  for v_stage in select id, stage_number from public.homework_stages where homework_id = p_homework_id
  loop
    perform public.check_homework_stage_completion(p_homework_id, p_student_id, v_stage.id);
  end loop;
end;
$fn$;

revoke execute on function public.ensure_homework_stage_progress(bigint, bigint) from anon;
revoke execute on function public.ensure_homework_stage_progress(bigint, bigint) from public;
grant execute on function public.ensure_homework_stage_progress(bigint, bigint) to authenticated;
