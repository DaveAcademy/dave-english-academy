-- B1 follow-up: repoint every RLS policy that still reads
-- students.profile_id directly to SECURITY DEFINER helpers, so student
-- self-reads keep working after 20261217000000 revoked the broad students
-- column grants.
--
-- Mechanism (documented in 0028, which repointed the first seven of these
-- on databases where it was applied): a policy expression like
--   exists (select 1 from students s
--            where s.id = t.student_id and s.profile_id = auth.uid())
-- requires the CALLING role to hold SELECT on students.profile_id at plan
-- time for every caller, regardless of which branch evaluates. Migration
-- 20261217000000 revoked that grant (correctly - profile_id must not be
-- readable), so every policy still using the raw pattern fails with
-- "permission denied" for exactly the students it is meant to serve.
--
-- Fix: every such policy is repointed to public.is_own_student(...) /
-- public.own_student_level(), both SECURITY DEFINER owned by postgres:
-- identical row visibility (same students-scoping), zero caller-side
-- column-privilege dependency. The two teacher policies that read
-- students.group_name (student_payment_deadline_history /
-- student_semester_start_history, production-only) are covered by a
-- column-level grant of group_name, which the view already exposes to
-- staff today.
--
-- Idempotent and database-shape tolerant: each policy is only repointed if
-- its table exists AND the policy exists (drop-if-exists + create), so the
-- same file runs safely on Staging, Production, and the local test harness.

-- ---------- 1. SECURITY DEFINER helpers ----------

create or replace function public.is_own_student(p_student_id bigint)
returns boolean
language sql
stable
security definer
set search_path = 'public'
as $$
  select exists (select 1 from public.students s where s.id = p_student_id and s.profile_id = auth.uid());
$$;

revoke execute on function public.is_own_student(bigint) from public;
grant execute on function public.is_own_student(bigint) to authenticated;

create or replace function public.own_student_level()
returns text
language sql
stable
security definer
set search_path = 'public'
as $$
  select s.level from public.students s where s.profile_id = auth.uid() limit 1;
$$;

revoke execute on function public.own_student_level() from public;
grant execute on function public.own_student_level() to authenticated;

-- ---------- 2. The students table's own self-read (0028 shape) ----------

drop policy if exists students_self_read on public.students;
create policy students_self_read on public.students
  for select using (public.is_own_student(id));

-- ---------- 3. group_name: needed by two teacher-scoped policies ----------

grant select (group_name) on public.students to authenticated;

-- ---------- 4. Repoint every raw profile_id policy (where present) ----------

do $$
declare
  r record;
begin
  for r in
    select * from (values
      ('payments',                'payments_self_read',            'SELECT', 'is_own_student(student_id)'),
      ('attendance',              'attendance_self_read',          'SELECT', 'is_own_student(student_id)'),
      ('exam_scores',             'exam_scores_self_read',         'SELECT', 'is_own_student(student_id)'),
      ('homework_status',         'homework_status_self_read',     'SELECT', 'is_own_student(student_id)'),
      ('certificates',            'certificates_self_read',        'SELECT', 'is_own_student(student_id)'),
      ('lesson_attendance',       'lesson_attendance_self_read',   'SELECT', 'is_own_student(student_id)'),
      ('class_group',             'class_group_student_select',    'SELECT',
        'own_student_level() is not null and level = public.own_student_level()'),
      ('class_session',           'class_session_student_select',  'SELECT',
        'exists (select 1 from public.class_group cg where cg.id = class_session.class_group_id and cg.level = public.own_student_level())'),
      ('homework',                'homework_student_select',       'SELECT',
        'own_student_level() is not null and (level is null or level = public.own_student_level())'),
      ('iq_attempts',             'iq_attempts_self_read',         'SELECT', 'is_own_student(student_id)'),
      ('iq_answers',              'iq_answers_self_read',          'SELECT',
        'exists (select 1 from public.iq_attempts a where a.id = iq_answers.attempt_id and public.is_own_student(a.student_id))'),
      ('online_test_attempts',    'online_test_attempts_self_read','SELECT', 'is_own_student(student_id)'),
      ('online_test_answers',     'online_test_answers_self_read', 'SELECT',
        'exists (select 1 from public.online_test_attempts a where a.id = online_test_answers.attempt_id and public.is_own_student(a.student_id))'),
      ('placement_attempts',      'placement_attempts_self_read',  'SELECT', 'is_own_student(student_id)'),
      ('placement_answers',       'placement_answers_self_read',   'SELECT',
        'exists (select 1 from public.placement_attempts a where a.id = placement_answers.attempt_id and public.is_own_student(a.student_id))'),
      ('placement_reviews',       'placement_reviews_self_read',   'SELECT',
        'exists (select 1 from public.placement_attempts a where a.id = placement_reviews.attempt_id and public.is_own_student(a.student_id))'),
      ('teacher_group_assignments', 'tga_student_select_own_level','SELECT',
        'own_student_level() is not null and level = public.own_student_level()')
    ) as t(tab, pol, cmd, using_expr)
  loop
    if exists (
      select 1
      from pg_class c
      join pg_namespace n on n.oid = c.relnamespace
      where n.nspname = 'public' and c.relname = r.tab
    ) and exists (
      select 1 from pg_policies
      where schemaname = 'public' and tablename = r.tab and policyname = r.pol
    ) then
      execute format('drop policy if exists %I on public.%I', r.pol, r.tab);
      execute format('create policy %I on public.%I for %s using (%s)',
                     r.pol, r.tab, r.cmd, r.using_expr);
    end if;
  end loop;
end;
$$;
