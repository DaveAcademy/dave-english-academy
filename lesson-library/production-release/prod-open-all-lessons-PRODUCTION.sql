-- PRODUCTION FIX (prepared, NOT executed — requires owner authorization):
-- Apply supabase/migrations/20261130000000_open_all_lessons_to_all_students.sql
-- (the approved "All Lessons Open" migration — already staging-verified, part of
-- release commit 3254a4a) + migration ledger entry, atomically.
--
-- Root cause being fixed: Production's can_read_lesson_pdf() still contains the
-- per-level cap (curriculum_progress.max_available_lesson: A=40, A1=40, B=70, C=80).
-- The attachments_read storage policy gates lesson-pdfs/* for students exclusively
-- through this function, so PDF downloads fail (Storage denies the object read,
-- PdfViewer shows "pdfLoadError") for every lesson beyond the student's cap —
-- which includes ALL lessons 101-200 for every level.
--
-- No data changes. No policy changes. Bucket stays private. Idempotent (create or
-- replace). Rollback: prod-rollback-open-all-lessons-PRODUCTION.sql restores the
-- exact prior function bodies (captured live from pg_proc before this fix).

begin;

create or replace function public.can_read_lesson_pdf(p_lesson_id bigint)
returns boolean
language sql
stable
security definer
set search_path = 'public'
as $$
  -- Open-access policy (20261130000000): any signed-in user with a
  -- students row (any status - reads were never status-gated) can open
  -- any lesson's PDF. The lesson must exist. Level, group, teacher pace,
  -- per-level cap and completion-order gates are intentionally gone.
  select exists (select 1 from public.lessons l where l.id = p_lesson_id)
  and exists (
    select 1 from public.students s where s.profile_id = auth.uid()
  );
$$;

revoke execute on function public.can_read_lesson_pdf(bigint) from public;
grant execute on function public.can_read_lesson_pdf(bigint) to authenticated;

create or replace function public.can_read_lesson_vocabulary(p_lesson_id bigint)
returns boolean
language sql
stable
security definer
set search_path = 'public'
as $$
  -- Open-access policy (20261130000000): mirrors can_read_lesson_pdf -
  -- lesson exists + caller is a student. Level gate removed.
  select exists (select 1 from public.lessons l where l.id = p_lesson_id)
  and exists (
    select 1 from public.students s where s.profile_id = auth.uid()
  );
$$;

revoke execute on function public.can_read_lesson_vocabulary(bigint) from public;
grant execute on function public.can_read_lesson_vocabulary(bigint) to authenticated;

insert into supabase_migrations.schema_migrations (version, name)
values ('20261130000000', 'open_all_lessons_to_all_students');

commit;

-- Post-apply verification (read-only):
--   select pg_get_functiondef('public.can_read_lesson_pdf(bigint)'::regproc::oid) — must NOT contain max_available_lesson
--   select * from supabase_migrations.schema_migrations where version='20261130000000' — 1 row
--   student data counts unchanged; storage objects unchanged.
