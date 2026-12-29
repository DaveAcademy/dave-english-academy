# Rollback Runbook — per component

Every rollback is executed ONLY after a failed/aborted rollout, in this order. Baselines:
`rollback-baseline-prod.json` (captured 2026-12-01, pre-rollout) and the import-time
artifact `production-import-manifest.json` (written by the runbook's step 5 wrapper —
lesson_id list + storage folders).

## R1 — Frontend (Vercel)

Vercel keeps every deployment. **Instant rollback:** Dashboard →
`dave-english-academy` → Deployments → last known-good production deployment →
**Promote/Rollback**. No DB action needed; the frontend is stateless.

## R2 — All-lessons-open functions (step 1)

Restore the exact pre-rollout definitions captured in `rollback-baseline-prod.json`
(`functionDefinitions[].def` for `can_read_lesson_pdf` / `can_read_lesson_vocabulary`):

```sql
-- paste each .def from rollback-baseline-prod.json verbatim, then:
revoke execute on function public.can_read_lesson_pdf(bigint) from public;
grant execute on function public.can_read_lesson_pdf(bigint) to authenticated;
-- (same for can_read_lesson_vocabulary)
```

Effect: level/pace gates return exactly as before. No data involved.

## R3 — Curriculum expansion (step 2)

```sql
begin;
delete from public.lessons where curriculum_lesson_id in
  (select id from public.curriculum_lessons where lesson_number between 101 and 200);
delete from public.curriculum_lessons where lesson_number between 101 and 200;
alter table public.curriculum_lessons drop constraint if exists curriculum_lessons_lesson_number_check;
alter table public.curriculum_lessons add constraint curriculum_lessons_lesson_number_check
  check (lesson_number between 1 and 120);
alter table public.curriculum_lessons drop constraint if exists curriculum_lessons_month_check;
alter table public.curriculum_lessons add constraint curriculum_lessons_month_check
  check (month between 1 and 12);
commit;
```

Safe because lessons→vocabulary cascade and storage folders are removed in R6 order
(rollback runs R6 → R3). Verify with `select count(*) from public.curriculum_lessons;` → 100.

## R4 — Vocab Library C1 schema (step 3)

```sql
begin;
drop table if exists public.vocabulary_entry_topics;
drop table if exists public.vocabulary_topics;
alter table public.dictionary_entries drop column if exists related_words;
alter table public.dictionary_entries drop column if exists verification;
alter table public.dictionary_entries drop column if exists cefr;
commit;
```

The two tables held only seed topics (no user data) at rollout time. The three columns are
additive; dropping them removes only C2-written values (restored by R5 being unnecessary
after R4 — run R5 first if content rollback is also required).

## R5 — Vocab C2/C3 content (step 4)

C2 restored values are NOT captured per-row (they were the pre-C1 defaults: `cefr` NULL,
`verification` 'needs_review'):

```sql
begin;
-- C3 inserts: entries created by the import are exactly those with
-- verification='verified' AND no lesson_vocabulary row AND id > 396 (baseline max id).
delete from public.dictionary_entries
 where id > 396 and verification = 'verified'
   and id not in (select entry_id from public.vocabulary_entry_topics);
-- C2 updates: reset the 215 resolved ids to pre-C1 defaults
update public.dictionary_entries set cefr = null, verification = 'needs_review'
 where id in ( /* the 215 ids listed in c2-c3-production-import.sql */ );
commit;
```

(The 215-id list is generated verbatim in the file; the rollback script
`production-release/rollback-vocab-content.sql` ships with the exact ids pre-expanded.)

## R6 — Lessons 101–200 import (step 5)

```bash
# storage: delete the new folders (id list from production-import-manifest.json)
# then:
```

```sql
begin;
delete from public.lesson_vocabulary where lesson_id in
  (select id from public.lessons where curriculum_lesson_id in
    (select id from public.curriculum_lessons where lesson_number between 101 and 200));
delete from public.lessons where curriculum_lesson_id in
  (select id from public.curriculum_lessons where lesson_number between 101 and 200);
commit;
```

Storage cleanup (service role):
`supabase storage remove` or Dashboard → attachments → `lesson-pdfs/<new lesson ids>/`
(the manifest lists them; folders belonging to lessons 1–100 are never touched).

## R7 — Feature flags

Vocabulary Library: remove `VITE_VOCAB_LIBRARY_PREVIEW` from production env → nav/route
disappear on next deploy. Reading: keep `VITE_READING_PREVIEW` unset (default hidden).

## Rollback verification

Re-run `verify-production.cjs` — it fails (as it should) on any criterion the rollback
removed; then re-run `capture-rollback-baseline.cjs` and confirm the curriculum hash is
`d83e5d0aa9fda64d` and student counts equal the baseline.
