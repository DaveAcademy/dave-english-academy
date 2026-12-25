# Production Rollout Runbook — Unified Release (3 features)

> **HISTORICAL (2026-08 unified release).** For deployment mechanics use docs/DEPLOYMENT.md (authoritative). This runbook contains release-specific data steps; do not use its old git/checkout/deploy commands.

**Execute only with owner authorization.** Total downtime: zero (all steps are online;
frontend deploy is atomic via Vercel). Elapsed time: ~30–45 minutes.

## Step 0 — Freeze + baseline (5 min)

```bash
cd dave-english-academy-github
git fetch && git checkout release/dashboard-redesign && git pull   # or merge the release branch per owner instruction (§8)
node lesson-library/production-release/capture-rollback-baseline.cjs   # refresh pre-rollout capture
node lesson-library/production-release/preflight-production.cjs        # MUST exit 0
```

If preflight fails → STOP, resolve, re-run.

## Step 1 — All-lessons-open functions (2 min)

Apply `supabase/migrations/20261130000000_open_all_lessons_to_all_students.sql`
(Supabase SQL Editor on production, or `supabase db push` — file is in
`supabase/migrations/`). Record in ledger if applied out-of-band.

## Step 2 — Curriculum expansion (1 min)

Apply `supabase/migrations/20261130000001_curriculum_lessons_101_200.sql`.

## Step 3 — Vocabulary Library C1 (1 min)

Apply `supabase/migrations/20261126000001_vocab_library_c1_topics_and_links.sql`.

## Step 4 — Vocabulary content, production-reconciled (3 min)

Run `lesson-library/production-release/c2-c3-production-import.sql` in the SQL Editor
(**this generated file — never the staging-side `c2-c3-reconciled-import.sql`**).
Record as ledger entry `20261201000000_vocab_c2_c3_production` (name/comment only).

## Step 5 — Lessons 101–200 import (15–25 min)

```bash
node lesson-library/import-lessons-101-200.cjs --ref usqzcsoolkbuxyiiawmx --allow-production --apply
```

Dry-run first by omitting `--apply` (recommended). The tool verifies titles, refuses
pre-existing rows, prints per-25 progress. Saves the lesson-id manifest for rollback:
copy the printed id list into `production-import-manifest.json` (or re-derive via the
verification query in R6).

## Step 6 — Environment variables (owner, 2 min)

Vercel → Production scope: add `VITE_VOCAB_LIBRARY_PREVIEW=true`. Keep
`VITE_READING_PREVIEW` unset. (See `env-config-checklist.md`.)

## Step 7 — Production deploy (5 min)

```bash
npm run deploy:production     # NEVER `vercel --prod` (repo rule; resets the deploy worktree)
```

Then: Vercel Dashboard → confirm the new production deployment is Ready on
`https://dave-english-academy.vercel.app`.

## Step 8 — Verification (10 min)

```bash
node lesson-library/production-release/verify-production.cjs     # MUST pass all criteria
```

Manual smoke (owner or staff login on production):
- Student login with an EXISTING production account.
- Lesson Hub → 200 lessons listed → open #101 → PDF loads → vocabulary visible.
- Vocabulary Library section opens (12 topics).
- Homework / Exams / Rankings / existing Vocabulary / one game — all render.
- Reading nav ABSENT (flag unset).
- Mobile viewport spot-check.

## Step 9 — Close-out

- Announce to students (optional).
- Keep the previous Vercel deployment bookmarked for instant rollback.
- Schedule the staging hygiene actions (see owner-actions.md).

## Abort criteria (roll back per rollback-runbook.md)

- Any verification FAILURE in step 6/8.
- Student-facing errors after deploy (console errors on key pages).
- Data drift detected (any baseline count decreasing).
