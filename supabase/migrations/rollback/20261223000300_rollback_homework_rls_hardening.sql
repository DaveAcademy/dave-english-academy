-- ROLLBACK for 20261223000300_homework_rls_hardening.sql
-- Restores the pre-hardening definitions (production/engine state as of
-- 20261223000200). WARNING: re-opens B10 (anon-callable stage RPCs), B12
-- (cross-level manual submissions) and B15 (arbitrary submission paths).

create or replace function public.check_homework_stage_completion(p_homework_id bigint, p_student_id bigint, p_stage_id bigint)
 returns boolean
 language plpgsql
 security definer
 set search_path to 'public'
as $function$
declare
  v_stage record;
  v_progress record;
  v_all_answered boolean;
  v_next_stage_id bigint;
begin
  select * into v_stage from public.homework_stages where id = p_stage_id;
  if not found then
    return false;
  end if;

  select * into v_progress
  from public.homework_stage_progress
  where homework_id = p_homework_id and student_id = p_student_id and stage_id = p_stage_id;

  if not found then
    return false;
  end if;

  select count(*) = (
    select count(*) from public.homework_questions where stage_id = p_stage_id
  ) into v_all_answered
  from public.homework_answers a
  join public.homework_questions q on a.question_id = q.id
  where q.stage_id = p_stage_id and a.student_id = p_student_id;

  if not v_all_answered then
    return false;
  end if;

  update public.homework_stage_progress
  set status = 'completed',
      completed_at = now(),
      points_earned = (
        select coalesce(sum(a.points_earned), 0)
        from public.homework_answers a
        join public.homework_questions q on a.question_id = q.id
        where q.stage_id = p_stage_id and a.student_id = p_student_id
      )
  where homework_id = p_homework_id and student_id = p_student_id and stage_id = p_stage_id;

  select id into v_next_stage_id
  from public.homework_stages
  where homework_id = p_homework_id and stage_number = v_stage.stage_number + 1;

  if v_next_stage_id is not null then
    update public.homework_stage_progress
    set status = 'not_started'
    where homework_id = p_homework_id and student_id = p_student_id and stage_id = v_next_stage_id
      and status = 'locked';
  end if;

  return true;
end;
$function$;

create or replace function public.ensure_homework_stage_progress(p_homework_id bigint, p_student_id bigint)
 returns void
 language plpgsql
 security definer
 set search_path to 'public'
as $function$
declare
  v_stage record;
begin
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
$function$;

-- get_homework_stage_progress rollback: re-apply its prior definition from
-- the engine capture (see 20261223000200 header) — the hardening only added
-- an ownership guard at the top of that read-only function.

revoke execute on function public.check_homework_stage_completion(bigint, bigint, bigint) from authenticated;
grant execute on function public.check_homework_stage_completion(bigint, bigint, bigint) to anon, authenticated;
revoke execute on function public.ensure_homework_stage_progress(bigint, bigint) from authenticated;
grant execute on function public.ensure_homework_stage_progress(bigint, bigint) to anon, authenticated;
revoke execute on function public.get_homework_stage_progress(bigint, bigint) from authenticated;
grant execute on function public.get_homework_stage_progress(bigint, bigint) to anon, authenticated;

create or replace function public.can_add_homework_submission_file(p_homework_id bigint, p_student_id bigint)
 returns boolean
 language sql
 stable
 security definer
 set search_path to 'public'
as $function$
  select
    public.is_own_active_student(p_student_id)
    and not exists (
      select 1 from public.homework_status hs
      where hs.homework_id = p_homework_id
        and hs.student_id = p_student_id
        and hs.score is not null
    )
    and (
      select count(*) from public.homework_submission_files f
      where f.homework_id = p_homework_id
        and f.student_id = p_student_id
    ) < 5
$function$;

drop policy if exists homework_status_student_submit on public.homework_status;
create policy homework_status_student_submit on public.homework_status for insert
  with check (
    is_own_active_student(student_id)
    and status = any (array['Assigned', 'Submitted'])
    and score is null
    and feedback is null
    and (
      status <> 'Submitted'
      or exists (
        select 1 from public.homework_submission_files f
        where f.homework_id = homework_status.homework_id
          and f.student_id = homework_status.student_id
      )
    )
  );

drop policy if exists homework_submission_files_student_insert on public.homework_submission_files;
create policy homework_submission_files_student_insert on public.homework_submission_files for insert
  with check (
    can_add_homework_submission_file(homework_id, student_id)
  );
