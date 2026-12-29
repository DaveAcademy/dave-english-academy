# Unified Integration Report — Dave English Academy Production Release

**Date:** 2026-12-01 · **Branch:** `feature/vocabulary-library-owner-review` @ `d5e402a` + this release prep
**Production:** `usqzcsoolkbuxyiiawmx` / `https://dave-english-academy.vercel.app` — **untouched (read-only)**
**Staging:** `houmgtsywbxtgsccrkpi` — rollout of all three features already verified there

## Executive summary

All three completed features are integrated on the release branch and validated on staging:
**Vocabulary Library** (565 entries, 12 topics/42 subtopics, static-content UI + dictionary
enrichment DB), **All Lessons Open** (level/group/pace gates removed from content reads),
**Lessons 101–200** (100 authored lessons, PDFs, 880 vocabulary rows).

Production is **ready for owner-authorized rollout**: migrations are prepared and
staging-validated, a preflight gate passes all clear against live production, post-migration
verification and per-component rollback are prepared, and the deployed Preview passes the
full authenticated regression (14/14, zero console errors).

## Findings that shaped the plan

1. **The staged vocab import is NOT production-safe as-is.** Its C2 section updates rows by
   STAGING entry IDs, and its embedded `prod_id` comments are stale (prod id 299 = "boy",
   not "aunt"). Fixed by regenerating the import against live production by
   `lower(english)` text match: **215/215 resolved uniquely, 0 ambiguous, 0 missing**
   (`c2-c3-production-import.sql` + `c2-c3-production-reconciliation.json`).
   One source defect normalized: `verification = 'Iltimos'` → `'verified'` (C1 check
   constraint would reject it) — audited in the reconciliation JSON.
2. **Reading module rides on this branch.** Its migrations are already in production's
   ledger (applied 2026-11-26), but its own release review concluded NO-GO. The UI is now
   feature-flagged (`VITE_READING_PREVIEW`, same pattern as Vocabulary Library): hidden in
   production by default, enabled on the Preview for testing. Enabling it in production is
   an owner decision (one env var).
3. **Production dictionary_entries lacks the C1 columns** (`cefr`, `verification`,
   `related_words`) — C1 must precede C2/C3 (ordering enforced in the plan and preflight).
4. **C1 seeds 14 top-level topics vs staging's 12** (staging's applied copy predates two
   extra slugs). Benign: the UI taxonomy is static (`content.json`, 12 topics); the 2 extra
   DB rows are unused. Documented, not "fixed" (no migration rewrites).
5. **No service-role JWTs are committed** (scan of 1,579 tracked files). The staging
   service-role JWT exposure remains **unrotated** — owner action (see auth report).

## Integration matrix

| Component | Code | DB migrations | Content import | Staging validation | Production prep |
|---|---|---|---|---|---|
| Vocabulary Library | ✅ feature-flagged (`VITE_VOCAB_LIBRARY_PREVIEW`) | `20261126000001` (C1, idempotent) | `c2-c3-production-import.sql` (regenerated for prod) | ✅ 19/19 browser journey + 6/6 tests | ✅ preflight + verification + rollback |
| All Lessons Open | ✅ `eeaddad` | `20261130000000` (idempotent) | — | ✅ test + staging live | ✅ prior function defs captured for rollback |
| Lessons 101–200 | ✅ static content + importer | `20261130000001` (idempotent) | importer `--ref … --allow-production` | ✅ 100/100 rolled out & verified | ✅ preflight + verification + rollback |
| Reading (not in scope) | ✅ now flag-gated (`VITE_READING_PREVIEW`) | already in prod ledger | seeds already in prod ledger | n/a | hidden by default; owner may enable |

## Deliverables index

| # | Deliverable | File |
|---|---|---|
| 1 | Unified integration report | this file |
| 2 | Production migration files | `supabase/migrations/20261130000000…`, `20261126000001…`, `20261130000001…`, `c2-c3-production-import.sql` |
| 3 | Preflight & verification scripts | `preflight-production.cjs`, `verify-production.cjs`, `inspect-production.cjs`, `scan-committed-jwts.cjs` |
| 4 | Rollback scripts/procedures | `rollback-runbook.md`, `rollback-baseline-prod.json`, `capture-rollback-baseline.cjs` |
| 5 | Environment configuration checklist | `env-config-checklist.md` |
| 6 | Authentication & security report | `auth-security-report.md` |
| 7 | Student data preservation report | `student-data-preservation-report.md` |
| 8 | Production rollout runbook | `production-rollout-runbook.md` |
| 9 | Owner actions | `owner-actions.md` |

## Acceptance status

| Criterion | Status |
|---|---|
| Three features integrated | ✅ on branch + staging |
| 200 lessons prepared for production | ✅ curriculum SQL + content + 100 PDFs staged |
| Vocabulary Library prepared | ✅ C1/C2/C3 production-reconciled |
| Student accounts/data protected | ✅ additive-only plan; preservation verified read-only |
| Migrations reviewed | ✅ preflight ALL CLEAR against live production |
| Preview regression | ✅ 14/14 authenticated browser checks, 27/27 unit tests |
| Production domain is target | ✅ runbook promotes via existing project/domain only |
| Tested rollback strategy | ✅ baselines + reverse SQL captured per component |
| No production changes | ✅ read-only inspection only |
