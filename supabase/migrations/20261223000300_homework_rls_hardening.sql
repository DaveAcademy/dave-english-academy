-- 20261223000300_homework_rls_hardening.sql
--
-- Homework repair: RLS/RPC hardening for three confirmed findings, applied
-- on top of the production-reconciled engine (20261223000200).
--
-- B10 (audit, verified live): check_homework_stage_completion /
--   ensure_homework_stage_progress / get_homework_stage_progress are
--   SECURITY DEFINER with default PUBLIC execute and take p_student_id as
--   a parameter. An unauthenticated caller could create/complete stage
--   progress rows for an arbitrary student (verified: anon call returned
--   true). Fixes: session-identity guard inside each function (own student
--   only) + revoke PUBLIC/anon, grant authenticated (the student UI calls
--   these with its own id, so legitimate behaviour is unchanged).
-- B12 (audit): the manual submission path never compared homework.level
--   with the student's level (the RPC paths do). can_add_homework_submission_file
--   and homework_status_student_submit now enforce the same level scope,
--   so a student cannot submit/upload against another level's homework.
-- B15 (audit, verified live): a student could register ANY storage path as
--   their submission file (e.g. another student's object). The insert
--   policy now requires file_url to live under the student's own
--   homework-answers/{student_id}/ prefix — the exact path the UI's
--   upload flow produces (uploadAttachment(file, 'homework-answers/{id}'))
--   and the path-bound folder the storage policies already enforce.
--
-- Rollback: supabase/migrations/rollback/20261223000300_rollback_homework_rls_hardening.sql

-- ---------------- B10: stage-progress RPCs ----------------

CREATE OR REPLACE FUNCTION public.check_homework_stage_completion(p_homework_id bigint, p_student_id bigint, p_stage_id bigint)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  v_stage record;
  v_progress record;
  v_all_answered boolean;
  v_next_stage_id bigint;
begin
  -- Ownership guard (B10): identity comes from the session, never from
  -- parameters. Blocks completing/creating progress for another student.
  if not coalesce(public.is_own_student(p_student_id), false) then
    raise exception 'Not your homework progress' using errcode = '42501';
  end if;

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

  -- All questions in this stage must have an answer row (0 = 0 completes
  -- empty stages). Correctness is intentionally NOT required here — the
  -- final 1-100 grade captures it, and requiring perfection blocked
  -- mixed-score finalization by locking later stages.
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

revoke execute on function public.check_homework_stage_completion(bigint, bigint, bigint) from anon, public;
grant execute on function public.check_homework_stage_completion(bigint, bigint, bigint) to authenticated;

CREATE OR REPLACE FUNCTION public.ensure_homework_stage_progress(p_homework_id bigint, p_student_id bigint)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  v_stage record;
begin
  -- Ownership guard (B10): identity comes from the session, never from
  -- parameters. Blocks completing/creating progress for another student.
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
$function$;

revoke execute on function public.ensure_homework_stage_progress(bigint, bigint) from anon, public;
grant execute on function public.ensure_homework_stage_progress(bigint, bigint) to authenticated;

CREATE OR REPLACE FUNCTION public.get_homework_stage_progress(p_homework_id bigint, p_student_id bigint)
 RETURNS TABLE(stage_id bigint, stage_number smallint, stage_key text, title text, status text, started_at timestamp with time zone, completed_at timestamp with time zone, points_earned smallint, total_points smallint, questions_count bigint, answered_count bigint, correct_count bigint)
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
begin
  -- Ownership guard (B10): identity comes from the session, never from
  -- parameters. Blocks completing/creating progress for another student.
  if not coalesce(public.is_own_student(p_student_id), false) then
    raise exception 'Not your homework progress' using errcode = '42501';
  end if;

  return query
  select
    s.id as stage_id,
    s.stage_number,
    s.stage_key,
    s.title,
    sp.status,
    sp.started_at,
    sp.completed_at,
    sp.points_earned,
    sp.total_points,
    (select count(*) from public.homework_questions q where q.stage_id = s.id) as questions_count,
    (select count(*) from public.homework_answers a
      join public.homework_questions q on a.question_id = q.id
      where q.stage_id = s.id and a.student_id = p_student_id) as answered_count,
    (select count(*) from public.homework_answers a
      join public.homework_questions q on a.question_id = q.id
      where q.stage_id = s.id and a.student_id = p_student_id and a.is_correct = true) as correct_count
  from public.homework_stages s
  left join public.homework_stage_progress sp
    on sp.stage_id = s.id and sp.student_id = p_student_id
  where s.homework_id = p_homework_id
  order by s.stage_number;
end;
$function$;

revoke execute on function public.get_homework_stage_progress(bigint, bigint) from anon, public;
grant execute on function public.get_homework_stage_progress(bigint, bigint) to authenticated;

-- ---------------- B12: level scope on the manual submission path ----------------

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
    -- B12: the homework must actually be assigned to this student's level
    and exists (
      select 1 from public.homework h
      where h.id = p_homework_id
        and (h.level is null or h.level = public.own_student_level())
    )
$function$;

-- ---------------- B12 + B15: submission policies ----------------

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
    and exists (
      select 1 from public.homework h
      where h.id = homework_status.homework_id
        and (h.level is null or h.level = public.own_student_level())
    )
  );

drop policy if exists homework_submission_files_student_insert on public.homework_submission_files;
create policy homework_submission_files_student_insert on public.homework_submission_files for insert
  with check (
    can_add_homework_submission_file(homework_id, student_id)
    and file_url like 'homework-answers/' || student_id::text || '/%'
  );
