-- B1 (privacy hardening): students' personal and financial data can only be
-- read through students_view, whose masking and row-scoping the database
-- enforces itself — never through direct base-table access.
--
-- Verified live state this migration replaces (both Staging and Production):
--   - students_view is security_invoker=true (the 20260921000000_groups
--     rebuild reverted 0016's security_invoker=false; 0081 did the same
--     before it), so it only masks monthly_fee for callers who cannot
--     already read the base table.
--   - authenticated holds column-level SELECT/INSERT/UPDATE/REFERENCES on
--     ALL 21 students columns (ad hoc grants, same pattern 0028 cleaned up
--     once before), anon holds INSERT/UPDATE/REFERENCES. Any authenticated
--     caller — teacher, student, or anyone with a session — could therefore
--     read monthly_fee, phone, parent_phone, telegram_chat_id,
--     previous_fee, fee_effective_date and every other column straight from
--     /rest/v1/students, entirely bypassing the view's financial masking
--     (0012/0016 intent).
--
-- Fix, four halves:
--
-- 1. students_view is rebuilt with security_invoker=false, exactly as 0016
--    did: it now runs as its owner and enforces its own row-scoping WHERE
--    (the exact OR of students_admin_all / students_teacher_read /
--    students_self_read, none of which are modified — teacher row scope is
--    NOT changed here) plus the monthly_fee masking, independently of the
--    caller's base-table privileges. Column list, order, and types are
--    exactly the live 18 columns; no app-visible shape change.
--
-- 2. Every privilege on the base table is revoked from authenticated and
--    anon — table-level and column-level, whatever shape the ad hoc grants
--    took on a given database (the column-revoke loop handles both the
--    table-level and per-column forms idempotently).
--
-- 3. The minimal grant set is restored:
--      - authenticated: SELECT on students.id and students.level ONLY (the
--        columns the app actually reads back: RETURNING id after admin
--        writes — verified line-by-line in storageBridge.js — and the
--        signed-in student's own level for the monthly-performance
--        history), plus table-level INSERT/UPDATE/DELETE. Writes
--        stay fully RLS-gated by students_admin_all (administrators only);
--        the grants merely restore the ACL the policies need to run.
--      - service_role: ALL (trusted server-side role — the
--        admin-create-user Edge Function links and creates students rows
--        with it).
--      - anon: nothing (was: INSERT/UPDATE/REFERENCES on all columns).
--    Financial and personal columns (monthly_fee, previous_fee,
--    fee_effective_date, phone, parent_phone, telegram_chat_id, ...) are
--    now unreadable outside the view, where they are masked for everyone
--    but administrators.
--
-- 4. Three INVOKER-security functions silently depended on the broad
--    column grants to read students and would have broken (or, worse,
--    been "fixed" by re-granting) once the grants were revoked. Each is
--    already self-guarded, so each becomes SECURITY DEFINER with identical
--    bodies — behavior and callers unchanged:
--      - get_payment_collection_summary(date,date): first statement raises
--        'Unauthorized' unless is_admin(); admin-only collection report.
--      - get_activity_feed(integer): same is_admin() guard; admin-only feed.
--      - get_my_game_points(): resolves ONLY the caller's own student row
--        (where profile_id = auth.uid()) and returns that student's own
--        point totals; self-scoping is the body's first statement.
--
-- Preserved: administrator financial access (view shows monthly_fee to
-- admins; collection summary unchanged), student self-service via the view
-- and RPCs, teacher row visibility through the view (business scope NOT
-- modified), student creation/editing/deletion (RLS-gated admin writes),
-- payment-status RPCs (already SECURITY DEFINER), attendance, homework,
-- messaging, certificates, dashboard and progress (they read the view or
-- definer functions, not base-table columns), and all B0 protections.
-- Idempotent: safe to re-run; every statement is a no-op on the fixed state.

-- ---------- 1. students_view: self-enforcing masking + row scope ----------

create or replace view public.students_view
with (security_invoker = false) as
select
  id,
  profile_id,
  real_name,
  english_name,
  level,
  phone,
  parent_phone,
  telegram_chat_id,
  join_date,
  payment_deadline,
  case when is_admin() then monthly_fee else null end as monthly_fee,
  status,
  notes,
  group_name,
  group_id,
  points,
  created_at,
  paid_through_date
from public.students
where is_admin() or is_teacher() or profile_id = auth.uid();

grant select on public.students_view to authenticated;
revoke select on public.students_view from anon;

-- ---------- 2. Strip every base-table privilege from client roles ----------

-- Column-level grants first (the shape the ad hoc hardening actually used):
-- group by grantee + privilege_type so one REVOKE per pair covers the whole
-- column list, whether three columns or twenty-one are involved.
do $$
declare
  r record;
begin
  for r in
    select grantee, privilege_type,
           string_agg(column_name, ', ' order by column_name) as columns
    from information_schema.role_column_grants
    where table_schema = 'public'
      and table_name = 'students'
      and grantee in ('authenticated', 'anon')
    group by grantee, privilege_type
  loop
    execute format('revoke %s (%s) on public.students from %I',
                   r.privilege_type, r.columns, r.grantee);
  end loop;
end;
$$;

-- Table-level grants (e.g. 0084's `grant select, update ... to authenticated`
-- wherever it was applied): a plain no-op where nothing is held.
revoke all on public.students from authenticated;
revoke all on public.students from anon;

-- ---------- 3. Minimal, purpose-scoped grant set ----------

-- The only columns the app reads back from the base table:
--   - id: storageBridge.js createStudent/updateStudent/deleteStudent/
--     assignStudentsToGroup all use .select('id') after writes;
--   - level: getMonthlyPerformanceHistory reads the signed-in student's own
--     level (curriculum band A/B/C, non-personal - the view already exposes
--     it to staff, and lessons expose it app-wide).
-- Everything else - monthly_fee, previous_fee, fee_effective_date, phone,
-- parent_phone, telegram_chat_id, ... - is unreadable outside students_view.
grant select (id, level) on public.students to authenticated;

-- Admin writes (create/edit/delete students, bulk restore): table-level
-- INSERT/UPDATE/DELETE, every one still RLS-gated by students_admin_all —
-- only administrators pass, so these grants expose no data to teachers,
-- students, or anon.
grant insert, update, delete on public.students to authenticated;

-- Trusted server-side role: the Edge Functions provision and link students
-- rows with it (and bypass RLS, but still need the ACL).
grant all on public.students to service_role;

-- ---------- 4. De-grant-dependent INVOKER functions -> SECURITY DEFINER ----
-- Bodies are byte-identical to the live definitions except for the added
-- SECURITY DEFINER attribute (and search_path hardening on
-- get_my_game_points, per the 0157 convention for definer functions).

create or replace function public.get_payment_collection_summary(p_from date, p_to date)
returns table(student_id bigint, student_name text, amount numeric, transaction_type text, payment_method text, paid_at timestamp with time zone)
language plpgsql
stable
security definer
set search_path = 'public', 'pg_temp'
as $function$
begin
  if not is_admin() then
    raise exception 'Unauthorized';
  end if;

  return query
    select pt.student_id, s.real_name, pt.amount, pt.transaction_type, pt.payment_method, pt.paid_at
    from public.payment_transactions pt
    join public.students s on s.id = pt.student_id
    where (pt.paid_at at time zone 'Asia/Tashkent')::date between p_from and p_to
    order by pt.paid_at desc;
end;
$function$;

create or replace function public.get_activity_feed(p_limit integer default 30)
returns table(event_type text, event_time timestamp with time zone, student_id bigint, student_name text, description text)
language plpgsql
stable
security definer
set search_path = 'public', 'pg_temp'
as $function$
begin
  if not is_admin() then
    raise exception 'Unauthorized';
  end if;

  return query
    select * from (
      -- student added
      select 'student_added'::text, s.created_at, s.id, s.real_name,
             'Joined level ' || s.level
      from public.students s

      union all

      -- payment recorded
      select 'payment_recorded'::text, pt.paid_at, pt.student_id, s.real_name,
             pt.transaction_type || ' payment'
      from public.payment_transactions pt
      join public.students s on s.id = pt.student_id
      where pt.amount > 0

      union all

      -- homework submitted
      select 'homework_submitted'::text, hs.submitted_at, hs.student_id, s.real_name,
             'Submitted "' || h.title || '"'
      from public.homework_status hs
      join public.students s on s.id = hs.student_id
      join public.homework h on h.id = hs.homework_id
      where hs.submitted_at is not null

      union all

      -- exam completed
      select 'exam_completed'::text, es.submitted_at, es.student_id, s.real_name,
             'Completed "' || e.title || '"'
      from public.exam_scores es
      join public.students s on s.id = es.student_id
      join public.exams e on e.id = es.exam_id
      where es.submitted_at is not null

      union all

      -- lesson unlocked / completed
      select
        case when slp.status = 'completed' then 'lesson_completed' else 'lesson_unlocked' end::text,
        coalesce(slp.completed_at, slp.updated_at),
        slp.student_id, s.real_name,
        case when slp.status = 'completed' then 'Completed "' || l.topic || '"' else 'Unlocked "' || l.topic || '"' end
      from public.student_lesson_progress slp
      join public.students s on s.id = slp.student_id
      join public.lessons l on l.id = slp.lesson_id
      where slp.status in ('completed', 'in_progress')

      union all

      -- recognition awarded (canonical event; certificates auto-issued
      -- from the same award are intentionally not shown separately)
      select 'recognition_awarded'::text, ra.computed_at, ra.student_id, s.real_name,
             'Won ' || replace(ra.award_type, '_', ' ')
      from public.recognition_awards ra
      join public.students s on s.id = ra.student_id
      where ra.status = 'final'
    ) events(event_type, event_time, student_id, student_name, description)
    where events.event_time is not null
    order by events.event_time desc
    limit p_limit;
end;
$function$;

create or replace function public.get_my_game_points()
returns table(game_type text, total_points integer)
language plpgsql
security definer
set search_path = 'public', 'pg_temp'
as $function$
declare
  v_student_id bigint;
begin
  select id into v_student_id from public.students where profile_id = auth.uid();
  if v_student_id is null then raise exception 'No student record for the current user' using errcode='42501'; end if;
  return query
  select game_points_transactions.game_type, greatest(0, sum(points))::int as total_points
  from public.game_points_transactions
  where student_id = v_student_id
  group by game_points_transactions.game_type;
end;
$function$;
