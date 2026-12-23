# Production Migration Plan — ordered, idempotent, dependency-checked

Apply top-to-bottom. Every step is safe to re-run. Record each in
`supabase_migrations.schema_migrations` (the runner does this automatically for files in
`supabase/migrations/`; steps 4–5 are content imports — record manually per runbook).

| # | Step | File / tool | Depends on | Idempotency | Reversal |
|---|---|---|---|---|---|
| 0 | Pre-rollout baseline capture | `capture-rollback-baseline.cjs` | — | re-runnable (overwrites capture) | n/a |
| 0b | **Preflight gate** | `preflight-production.cjs` (must exit 0) | 0 | re-runnable | n/a |
| 1 | All-lessons-open functions | `supabase/migrations/20261130000000_open_all_lessons_to_all_students.sql` | — | `create or replace function` | restore prior defs from `rollback-baseline-prod.json` |
| 2 | Curriculum expansion to 200 | `supabase/migrations/20261130000001_curriculum_lessons_101_200.sql` | — | constraint `drop if exists`+add; inserts `on conflict do nothing` | runbook §R3 |
| 3 | Vocab Library C1 schema | `supabase/migrations/20261126000001_vocab_library_c1_topics_and_links.sql` | — | `create table if not exists`, `add column if not exists`, topic seed `on conflict do nothing` | runbook §R4 |
| 4 | Vocab C2/C3 content (production-reconciled) | `production-release/c2-c3-production-import.sql` | 3 | updates re-runnable; inserts `on conflict (lower(english)) do nothing` | runbook §R5 |
| 5 | Lessons 101–200 import | `node lesson-library/import-lessons-101-200.cjs --ref usqzcsoolkbuxyiiawmx --allow-production --apply` | 2 | refuses existing rows; PDFs `upsert:true` only when `pdf_path` missing | runbook §R6 |
| 6 | Post-rollout verification | `verify-production.cjs` (must pass) | 1–5 | re-runnable | n/a |
| 7 | Vercel production deploy | see rollout runbook §7 (existing project/domain; env vars per checklist) | 1–6 | redeploy | previous deployment auto-retained by Vercel |

## Preconditions verified by preflight (live production, 2026-12-01)

- Project identity: `usqzcsoolkbuxyiiawmx` "DaveAcademy's Project", ACTIVE_HEALTHY.
- Real student data present: 61 students, 938 progress, 98 homework, 482 exam scores.
- Curriculum 1–100: 100 rows, sha256-16 `d83e5d0aa9fda64d` (unchanged vs baseline).
- No 101–200 rows anywhere (clean imports); lesson_number check still `1..120`.
- Open-access functions NOT yet applied; prior definitions captured for rollback.
- Vocab C1 not applied (396 dictionary entries baseline); generated C2 re-verified against
  live production (215/215 unique headword matches).

## Storage

- PDFs upload to the existing `attachments` bucket under `lesson-pdfs/{lesson_id}/` — the
  same branch the existing 100 lesson PDFs use. No bucket/policy changes required.
- Rollback deletes exactly the new `lesson-pdfs/{id}/` folders (id list captured at import).

## Environment variables

- No Supabase URL/key changes: production build keeps the existing `VITE_SUPABASE_URL` /
  `VITE_SUPABASE_ANON_KEY`.
- `VITE_VOCAB_LIBRARY_PREVIEW=true` (production scope) — required for the Vocabulary
  Library nav/route. **Owner action.**
- `VITE_READING_PREVIEW` — leave UNSET in production (Reading stays hidden). Optional owner
  enablement later.
