# Staging Execution Handoff — Vocabulary Library

**For:** the authorized administrator
**Staging project:** `houmgtsywbxtgsccrkpi`
**Production (DO NOT TOUCH):** `usqzcsoolkbuxyiiawmx`
**Date prepared:** 2026-11-26

---

## Required access
- Supabase Dashboard → SQL Editor on project `houmgtsywbxtgsccrkpi`
- Role: Owner or Admin (to run DDL + DML + RLS)
- A test student account on the staging project for UAT

## Environment check
Before starting, confirm you are on the correct project:
```sql
select current_setting('request.headers')::json->>'host' as project_ref;
```
Or verify the project ref in the Dashboard URL.

---

## Execution sequence

### Stage 0 — Read-only preflight (MANDATORY first)
**File:** `docs/vocabulary-library/staging-preflight.sql` (25.9 KB, read-only)
**Action:** Run in the SQL Editor. Capture ALL output.
**Expected:** 215 per-record classifications (MATCH / ID_MISSING / WRONG_WORD) + baseline counts + collision checks.
**Acceptance:** MATCH ≥ 185 AND no unexpected WRONG_WORD spikes. Every non-MATCH record must be individually reviewed and classified per `staging-reconciliation-guide.md`.
**STOP if:** the database name doesn't match staging, or the baseline counts suggest a different schema.
**On completion:** record the classification totals + per-record exceptions in the evidence template (Section B).

### Stage 1 — C1 schema migration
**File:** `supabase/migrations/20261126000001_vocab_library_c1_topics_and_links.sql` (6.6 KB)
**Action:** Run in the SQL Editor.
**Expected:** 2 tables created, 3 columns added to `dictionary_entries`, 12 topics seeded, 4 RLS policies created.
**Verification:** Run `docs/vocabulary-library/c1-verification-queries.sql` — all 4 checks must pass.
**Rollback:** See the checklist §Stage 1.
**STOP if:** any SQL error, or the verification queries return unexpected results.

### Stage 2 — Content import
**Files:** `docs/vocabulary-library/approved/approved-dataset.csv` (565 rows, SHA 80431C38791F30C9) + `c2-c3-import-sql-template.sql`
**Action:**
1. C2: UPDATE the 215 existing entries (SET cefr + verification by stable ID).
2. C3: INSERT the 350 new entries.
3. C4: INSERT 565 topic links.
**Expected:** 565 entries in `dictionary_entries` (pre-existing + new), 565 links in `vocabulary_entry_topics`, 0 duplicates.
**Verification:** run the count queries in the checklist.
**Rollback:** per `import-runbook.md` §E (snapshot restore for C2, captured-ID delete for C3).
**STOP if:** any unique-index collision, any FK violation, or row counts don't match expectations.

### Stage 3 — O9 migrations
**Files:** M1 (`20261125000001`) + M2 (`20261125000002`)
**Action:** Apply M1 (search RPC v3) then M2 (learning RPCs +2 columns).
**Expected:** both functions exist with the new return columns; grants re-applied.
**Verification:** run the 33-check contract suite (`tests/o9-alternates.test.mjs`) against staging.
**Rollback:** re-run the pre-O9 RPC bodies (preserved in `20261018000014`).

### Stage 4 — Student UAT
**Prerequisite:** deploy the gated UI to the staging environment with `VITE_VOCAB_LIBRARY_PREVIEW=true`.
**Action:** run the 10 UAT scenarios in `staging-verification-procedure.md` Step 8.
**Expected:** all 10 scenarios PASS with evidence.
**STOP if:** any scenario FAILS — fix and re-run before proceeding.

---

## Acceptance criteria
| Stage | Acceptance |
|---|---|
| Stage 0 | Preflight output captured; every non-MATCH record classified and resolved |
| Stage 1 | Verification queries all pass; RLS confirmed |
| Stage 2 | 565 entries present; 0 duplicates; topic links match the manifest |
| Stage 3 | O9 contract suite passes against staging |
| Stage 4 | All 10 UAT scenarios pass |
| **Overall** | All stages accepted → the administrator signs the evidence template → O19 closes → P1/P2 authorization may be requested |

---

## Evidence collection
Use `docs/vocabulary-library/staging-execution-evidence-template.md`. Do NOT include passwords, service-role keys, access tokens, or student personal information.

## Production
Requires a **separate explicit owner authorization** after staging acceptance. The production project (`usqzcsoolkbuxyiiawmx`) must not be touched until then.
