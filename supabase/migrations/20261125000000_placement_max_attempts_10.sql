-- 20261125000000_placement_max_attempts_10.sql
-- Placement (level determination) test: 10 attempts per student per calendar
-- month, replacing the lifetime attempts cap.
--
-- Semantics:
--   * placement_max_attempts() returns 10 - the MONTHLY limit.
--   * start_placement_attempt() counts attempts STARTED in the current
--     Asia/Tashkent calendar month (the academy timezone used by every other
--     month-bucketing function in this database: month_bounds, payments,
--     dictionary, iq_brain). All statuses count (submitted, reviewed,
--     expired) plus an in-progress attempt already counted at start time.
--     Attempts from previous months never block the current month.
--   * In-progress resume happens BEFORE the cap check, so an active attempt
--     always resumes instead of duplicating or being blocked.
--   * placement_monthly_attempts() exposes used/limit/remaining to the
--     student UI so the remaining count is server-authoritative.
--
-- No data changes: attempt history, answers, and results are untouched.
-- Rerunnable (create or replace). This migration supersedes the lifetime-cap
-- version of the same filename, which was never applied to any environment.

create or replace function public.placement_max_attempts()
returns int language sql immutable as $$
  select 10;
$$;

create or replace function public.start_placement_attempt()
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_profile_id uuid := auth.uid();
  v_student public.students;
  v_attempt public.placement_attempts;
  v_attempt_count int;
begin
  if v_profile_id is null then
    raise exception 'not authenticated';
  end if;

  select * into v_student from public.students where profile_id = v_profile_id limit 1;
  if v_student.id is null then
    raise exception 'student profile not found';
  end if;

  perform pg_advisory_xact_lock(hashtext('placement_start:' || v_student.id::text));

  -- Resume an existing active attempt (interruption-safe). Must run before
  -- the monthly cap check: an active attempt never blocks itself.
  select * into v_attempt
  from public.placement_attempts
  where student_id = v_student.id and status = 'in_progress'
  limit 1;

  if v_attempt.id is not null then
    return jsonb_build_object('attempt_id', v_attempt.id, 'resumed', true);
  end if;

  -- Monthly cap: attempts STARTED in the current Asia/Tashkent calendar
  -- month, regardless of outcome (submitted, reviewed, expired all count).
  -- Both sides are timestamp-without-time-zone in Tashkent wall time, so an
  -- attempt started 23:50 local on the last day of a month buckets into that
  -- month, and the counter flips at 00:00 local on the 1st.
  select count(*) into v_attempt_count
  from public.placement_attempts
  where student_id = v_student.id
    and (started_at at time zone 'Asia/Tashkent')
        >= date_trunc('month', now() at time zone 'Asia/Tashkent');
  if v_attempt_count >= public.placement_max_attempts() then
    raise exception 'attempt limit reached';
  end if;

  -- the fixed 60-question structure requires 8 grammar and 7 vocabulary
  -- multiple-choice questions at every level (A1-B2); fail loudly at start
  declare
    v_lvl smallint;
    v_need_g int;
    v_need_v int;
  begin
    for v_lvl in 1..4 loop
      v_need_g := 8;
      v_need_v := 7;
      if (select count(*) from public.placement_questions
          where skill = 'grammar' and question_type = 'mcq'
            and cefr_level = v_lvl and status = 'published') < v_need_g then
        raise exception 'question bank incomplete: level % has fewer than % grammar mcq items', v_lvl, v_need_g;
      end if;
      if (select count(*) from public.placement_questions
          where skill = 'vocabulary' and question_type = 'mcq'
            and cefr_level = v_lvl and status = 'published') < v_need_v then
        raise exception 'question bank incomplete: level % has fewer than % vocabulary mcq items', v_lvl, v_need_v;
      end if;
    end loop;
  end;

  insert into public.placement_attempts (student_id, deadline, format)
  values (v_student.id, now() + public.placement_attempt_ttl(), 'gv-60')
  returning * into v_attempt;

  return jsonb_build_object('attempt_id', v_attempt.id, 'resumed', false);
end;
$$;

-- Server-authoritative monthly usage for the student hub: used counts
-- attempts started in the current Asia/Tashkent month (same window the cap
-- enforces), limit is the monthly cap, remaining = limit - used.
create or replace function public.placement_monthly_attempts()
returns jsonb
language sql
security definer
set search_path = public
as $$
  select jsonb_build_object(
    'used', (
      select count(*)
      from public.placement_attempts a
      join public.students s on s.id = a.student_id
      where s.profile_id = auth.uid()
        and (a.started_at at time zone 'Asia/Tashkent')
            >= date_trunc('month', now() at time zone 'Asia/Tashkent')
    ),
    'limit', public.placement_max_attempts(),
    'remaining', public.placement_max_attempts() - (
      select count(*)
      from public.placement_attempts a
      join public.students s on s.id = a.student_id
      where s.profile_id = auth.uid()
        and (a.started_at at time zone 'Asia/Tashkent')
            >= date_trunc('month', now() at time zone 'Asia/Tashkent')
    )
  );
$$;

revoke execute on function public.placement_monthly_attempts() from public, anon;
grant execute on function public.placement_monthly_attempts() to authenticated;
