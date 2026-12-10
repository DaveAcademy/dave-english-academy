# Phase 1.25 — Staging Write Plan

**Date:** 2026-11-26 · **Project:** `houmgtsywbxtgsccrkpi` (staging) · **Status: READY — awaiting administrator execution**

---

## Prerequisites
1. O8 CLOSED (approved manifest R2, SHA `80431C38791F30C9`) ✅
2. Stage 0 preflight PASSED (165 ID_MATCH + 50 TEXT_MATCH, 0 conflicts) ✅
3. Staging project ACTIVE_HEALTHY ✅
4. Administrator has SQL Editor access to `houmgtsywbxtgsccrkpi` ⏳
5. The 10 approved correction + 1 desk supplementary UPDATE are documented ⏳

## Execution sequence (9 stages, each with a stop gate)

### Stage 0: Read-only preflight (DONE ✅)
Already executed. Results: 165 ID_MATCH + 50 TEXT_MATCH + 1 collision + 0 conflicts.

### Stage 1: C1 schema migration
**File:** `supabase/migrations/20261126000001_vocab_library_c1_topics_and_links.sql`
**Action:** Run in SQL Editor on staging.
**Expected:** 2 tables created, 3 columns added to `dictionary_entries`, 14 topics seeded, 4 RLS policies, grants applied.
**Verification:** `c1-verification-queries.sql` — all 4 checks pass.
**Rollback:** DROP the 2 tables, DROP the 3 columns (all additive).

### Stage 2: C1 acceptance
**Action:** Verify the 4 checks from `c1-verification-queries.sql`.
**STOP if:** any check fails or any unexpected table/column appears.

### Stage 3: C2/C3 content import
**Files:** `c2-c3-reconciled-import.sql` (215 C2 UPDATEs + 350 C3 INSERTs)
**Supplementary:** desk UPDATE (id=318, cefr=A2, verification=verified) — the on-conflict-do-nothing skips the INSERT, so this supplementary UPDATE is needed.
**Expected:** 215 existing entries updated + ~349 new entries inserted + 1 existing entry updated (desk) = 565 total entries.

### Stage 4: Content integrity
**Verification queries:**
- Total entries = 565
- 0 duplicate headwords (lower(english) unique index)
- Topic link count = 565
- 0 needs_review remaining (all verified)

### Stage 5: M1/M2 migrations
**Files:** `20261125000001_search_dictionary_unified_v3_alternates.sql` + `20261125000002_dictionary_rpc_alternate_columns.sql`
**Expected:** search RPC v3 deployed + learning RPCs with 2 new columns.

### Stage 6: O9 verification
**Action:** Run the 33-check contract suite against staging.
**Expected:** all checks pass.

### Stage 7: Application integration
**Action:** Deploy the gated UI to staging with `VITE_VOCAB_LIBRARY_PREVIEW=true`. Verify the student can access the Vocabulary Library.

### Stage 8: Student UAT
Run the 10 UAT scenarios per `staging-verification-procedure.md`.

### Stage 9: Staging acceptance
Produce the signed evidence template. All stages must have independent PASS evidence.

---

## Supplementary updates (beyond the C2/C3 batch)
| Entry | Staging ID | Action | Reason |
|---|---|---|---|
| desk | 318 | SET cefr='A2', verification='verified' | Exists in staging but classified as INSERT (no production entry_id) |
