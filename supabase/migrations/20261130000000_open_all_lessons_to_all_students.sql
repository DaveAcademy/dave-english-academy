-- Open all lessons to every student (Levels A, A1/D, B, C - all groups).
--
-- Task: every authenticated student can view, open and study every lesson,
-- in any order, regardless of:
--   * their own level or group,
--   * the lesson's level or group,
--   * the teacher's per-level pace (curriculum_progress.current_lesson_number),
--   * the per-level hard ceiling (curriculum_progress.max_available_lesson),
--   * whether previous lessons were completed (sequential progression).
--
-- ---------------------------------------------------------------------
-- What is changed
-- ---------------------------------------------------------------------
-- The two lesson-content read gates become "lesson exists + caller is a
-- student" (any status, matching the pre-existing read semantics: reads
-- were never status-gated for students - see 0123's header):
--
--   * can_read_lesson_pdf(p_lesson_id)
--       Storage-RLS boundary for lesson PDFs (attachments_read policy,
--       lesson-pdfs/<lesson_id>/... paths only - storage_lesson_id()
--       never parses any other folder) AND the with-check gate on
--       student_lesson_progress self-insert/self-update policies (0126).
--       Level/cap/pace gates removed. Teacher/admin access unchanged:
--       they never resolve a students row here and keep unconditional
--       OR-branches in every policy that calls this function.
--
--   * can_read_lesson_vocabulary(p_lesson_id)
--       Storage-RLS boundary for vocabulary images (vocabulary-images/
--       <lesson_id>/... paths) and the lesson_vocabulary student-read
--       policy. Level gate removed, same shape as can_read_lesson_pdf.
--
-- Both functions already existed with these names; consumers (0033/0036/
-- 0039/0046/0049/0103 storage policies, 0094 lesson_vocabulary policy,
-- 0126 progress-write policies) keep working unchanged.
--
-- ---------------------------------------------------------------------
-- What is deliberately NOT changed
-- ---------------------------------------------------------------------
--   * student_unlocked_lesson_number() - games' round generators use it
--     to pick curriculum vocabulary by pace/cap. Game content selection
--     is a game-difficulty feature, not a lesson-access restriction.
--   * Dictionary RPCs' vocabulary pools (0181/0185/0188/...) - same
--     reasoning: word availability, not lesson access.
--   * curriculum_progress rows (max_available_lesson values) - teacher
--     configuration, still consumed by the features above.
--   * student_lesson_progress policies themselves (0126) - they gate on
--     can_read_lesson_pdf(), which this migration relaxes, so progress
--     writes for any lesson open up automatically. No policy rewrite
--     needed, no historical progress rows touched.
--   * lessons table RLS (lessons_read_all, 0005) - already grants every
--     authenticated user read access to all lesson rows.
--   * Homework, exams, chat, lesson-work storage branches - folder-scoped
--     and ownership-scoped policies unrelated to lesson PDFs.
--
-- No data is modified. Re-applying is a no-op (create or replace).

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
