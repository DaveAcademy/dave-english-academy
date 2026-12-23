# FINAL EXECUTION CHECKLIST — Unified Production Release

**Status: PRE-DEPLOYMENT. Nothing below has been executed. Stop before Step 1 until the
owner explicitly authorizes production deployment.**

Targets — Production DB: `usqzcsoolkbuxyiiawmx` · Staging DB: `houmgtsywbxtgsccrkpi` ·
Domain: `https://dave-english-academy.vercel.app` · Vercel project: `dave-english-academy`.

Pre-verified 2026-12-02: preflight ALL CLEAR; baseline reconfirmed (61 students, 938
progress, 98 homework, 482 exam scores, 10,152 game sessions, curriculum 1-100 hash
`d83e5d0aa9fda64d`); vocab import re-reconciled 215/215 (0 ambiguous/missing), 350
conflict-safe inserts, 0 non-`verified` values, 0 staging IDs used (all IDs re-resolved
against live production).

---

## Phase A — Owner pre-actions (manual)

| # | Action | Where | Verification |
|---|---|---|---|
| A1 | Authorize production deployment (reply/go signal) | — | operator proceeds |
| A2 | Merge `feature/vocabulary-library-owner-review` @ `51fea19` → `release/dashboard-redesign` (normal merge, push) | GitHub | `git log release/dashboard-redesign -1` shows the merge; CI/build green |
| A3 | Add `VITE_VOCAB_LIBRARY_PREVIEW=true` — Vercel → dave-english-academy → Env Vars → **Production** scope only | Vercel dashboard | `vercel env ls production` lists it; `VITE_READING_PREVIEW` ABSENT from production scope |
| A4 | (staging hygiene, independent — see §Security) rotate staging JWT secret | Supabase dashboard → `houmgtsywbxtgsccrkpi` → Settings → API → JWT Settings → Rotate | old staging JWTs stop working; update `VITE_SUPABASE_ANON_KEY` in **Preview** scope and redeploy preview |

## Phase B — Production execution (operator, in order)

### B0. Freeze + baseline (5 min)
```bash
git fetch && git checkout release/dashboard-redesign && git pull
node lesson-library/production-release/capture-rollback-baseline.cjs
node lesson-library/production-release/preflight-production.cjs   # MUST exit 0
```
- Expected: hash `d83e5d0aa9fda64d`; ALL CLEAR.
- Failure → STOP (drift or wrong project).

### B1. All-lessons-open functions (2 min)
- Script: `supabase/migrations/20261130000000_open_all_lessons_to_all_students.sql`
- Tables: none (2 function replacements: `can_read_lesson_pdf`, `can_read_lesson_vocabulary`).
- Inserts/updates: 0.
- Preconditions: restrictive defs in place (preflight ✓); prior defs captured in `rollback-baseline-prod.json`.
- Verify: `select pg_get_functiondef('public.can_read_lesson_pdf(bigint)'::regprocedure) like '%Open-access policy%';` → true.
- Failure: function create error → fix reported SQL issue; rollback R2 (paste prior defs).
- Rollback: R2.

### B2. Curriculum expansion to 200 (1 min)
- Script: `supabase/migrations/20261130000001_curriculum_lessons_101_200.sql`
- Tables: `curriculum_lessons`. Expected: constraint widen (1..200, month 1..24); **100 inserts** (101-200), `on conflict do nothing`; 1-100 rows untouched.
- Preconditions: 0 rows 101-200; check currently 1..120 (preflight ✓).
- Verify: `select count(*) from public.curriculum_lessons;` → **200**; gaps query → none; 1-100 hash still `d83e5d0aa9fda64d`.
- Failure: constraint violation → transaction aborts automatically; rollback R3.
- Rollback: R3.

### B3. Vocabulary Library C1 schema (1 min)
- Script: `supabase/migrations/20261126000001_vocab_library_c1_topics_and_links.sql`
- Tables: creates `vocabulary_topics`, `vocabulary_entry_topics`; alters `dictionary_entries` (+`cefr`,`verification`,`related_words`); seeds 14 topic rows (`on conflict do nothing`).
- Preconditions: C1 absent (preflight ✓); `dictionary_entries` exists (396 rows).
- Verify: tables = 2; dict columns = 3; topics ≥ 12.
- Failure: none expected (all `if not exists`); rollback R4.
- Rollback: R4.

### B4. Vocabulary content — production-reconciled (3 min)
- Script: `lesson-library/production-release/c2-c3-production-import.sql` (**never the staging-side file**)
- Tables: `dictionary_entries`. Expected: **215 updates** (cefr + verification='verified' by live-verified prod IDs), **350 inserts** (`on conflict (lower(english)) do nothing`; 1 headword already present → skipped).
- Preconditions: B3 done; reconciliation re-run same day (done 2026-12-02: 215/215, 0 ambiguous/missing).
- Verify: `select count(*) from public.dictionary_entries where verification='verified';` → **≥ 565**; `select count(*) from public.dictionary_entries;` → ≥ 745.
- Failure: any check-constraint error → transaction rolls back (wrapped in begin/commit); fix = re-run generator; rollback R5.
- Rollback: R5 (`rollback-vocab-content.sql` + delete-by-id>396 clause).

### B5. Lessons 101–200 import (15–25 min)
- Script: `node lesson-library/import-lessons-101-200.cjs --ref usqzcsoolkbuxyiiawmx --allow-production --apply` (dry-run first without `--apply`)
- Tables: `lessons` (+100 inserts), `lesson_vocabulary` (+880), storage `attachments/lesson-pdfs/{new id}/` (100 PDFs).
- Preconditions: B2 done (100 curriculum rows 101-200, titles match); 0 existing lessons rows 101-200; 100 local PDFs.
- Verify: 100/100 lessons rows; 100/100 with `pdf_path`; 880/880 vocab; storage list per folder matches `pdf_name`.
- Failure: importer exits fatally on any insert error (rows stay consistent); network pause → re-run with `--resume` (backfills only missing).
- Rollback: R6.

### B6. Post-migration verification (5 min)
```bash
node lesson-library/production-release/verify-production.cjs   # MUST pass all criteria
```
- Fails on ANY of: curriculum ≠ 200/no-gaps; 1-100 hash drift; <100 new lessons/PDFs; <880 vocab; functions not open; vocab library counts; **any student-data count below baseline**.

### B7. Production deploy (5 min)
```bash
npm run deploy:production     # never `vercel --prod` (repo rule)
```
- Expected: deployment Ready on `https://dave-english-academy.vercel.app`; previous deployment retained for instant rollback (R1).

### B8. Post-deployment student testing (10 min)
Existing production account (owner/staff-provided): login → Lesson Hub lists 200 lessons → open #101 → PDF loads → Vocabulary Library section opens (12 topics) → homework, exams, rankings, existing Vocabulary/Dictionary, one game all render → Reading nav ABSENT → mobile viewport spot-check → zero console errors on key pages.
- Failure → R1 (instant frontend rollback); DB rollbacks R2-R6 only if a DB step is implicated.

## Phase C — Staging security cleanup (manual dashboard actions; no secrets exposed)

| # | Action | Where | Status |
|---|---|---|---|
| C1 | Rotate staging JWT secret | Supabase dashboard → `houmgtsywbxtgsccrkpi` → Settings → API → JWT Settings → Rotate | **NOT done — no API path exists; dashboard-only** |
| C2 | Update `VITE_SUPABASE_ANON_KEY` (Vercel **Preview** scope) + redeploy preview | Vercel dashboard | after C1 |
| C3 | Delete temporary `vocab-uat-*` account | Supabase dashboard → `houmgtsywbxtgsccrkpi` → Authentication → Users | pending |
| C4 | Owner restores own staging access via Preview "Forgot password" | Preview UI (allow-list already fixed) | pending |

## Rollback index (details in `rollback-runbook.md`)

| Ref | Scope | Method |
|---|---|---|
| R1 | Frontend | Vercel Dashboard → promote previous deployment (instant) |
| R2 | Open-access functions | re-run prior defs from `rollback-baseline-prod.json` |
| R3 | Curriculum 200 | delete 101-200 rows; restore checks 1..120 / 1..12 |
| R4 | Vocab C1 | drop 2 tables; drop 3 columns |
| R5 | Vocab content | `rollback-vocab-content.sql` (215 ids pre-expanded) + delete inserted entries (id > 396, verified, no topic links) |
| R6 | 101-200 import | delete vocab + lessons rows (curriculum 101-200 ids) + storage folders from manifest |

Order on failure: R1 first (instant), then R6 → R5 → R4 → R3 → R2 as needed (reverse of execution).

## GO / NO-GO criteria

**GO requires ALL of:**
- [ ] A1 authorization given; A2 merge complete; A3 flag set (production scope)
- [ ] B0 preflight exits 0 with hash `d83e5d0aa9fda64d`
- [ ] B1–B5 executed in order with expected inserts/updates (numbers above)
- [ ] B6 `verify-production.cjs` passes every criterion
- [ ] B7 deployment Ready; B8 manual smoke passes with zero console errors
- [ ] Student-data counts ≥ baseline (61 / 938 / 98 / 482 / 10,152)

**NO-GO on ANY of:** preflight failure · baseline hash drift · any verification failure ·
student-data count decrease · unexpected rows in 101-200 before import.

## Unresolved risks

1. Staging service_role JWT remains valid until C1 (dashboard-only rotation; staging blast radius only).
2. C1 on production seeds 14 topics vs staging's 12 (2 unused extra rows; UI uses its static 12) — cosmetic, documented.
3. Production deploy ships from `release/dashboard-redesign` after merge — the merge itself must be reviewed by the owner (A2) since it carries all three features plus flag-gated Reading.
