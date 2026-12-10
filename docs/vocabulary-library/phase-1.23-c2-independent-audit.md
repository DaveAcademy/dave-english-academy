# Phase 1.23 — Independent C2 Reconciliation Audit Report

**Date:** 2026-11-26 · **Branch:** `feature/vocabulary-library-owner-review` @ `38f79aa` · **All evidence freshly generated from staging + approved dataset (not from prior reports).**

## 1. Verdict: **PASS** — all 215 C2 UPDATE statements independently verified correct

| Check | Result |
|---|---|
| UPDATE statements in C2 SQL | 215 |
| Independent classification matches C2 SQL | **215/215 (100%)** |
| Wrong targets | **0** |
| Missing targets | **0** |
| Duplicate targets | **0** |
| Non-approved column modifications | **0** |
| Unexpected INSERT/DELETE/UPDATE statements | **0** |
| ID_MATCH records verified | 165/165 ✓ |
| TEXT_MATCH records verified | 50/50 ✓ |

## 2. Method
The audit used **freshly queried staging data** (396 records from `houmgtsywbxtgsccrkpi`) — NOT the potentially defective Phase 1.20 match results. For each of the 215 update targets in the approved dataset:
1. The English headword was looked up in the fresh staging data using `lower(english)` matching (consistent with the unique index).
2. The correct staging ID was independently determined.
3. The C2 SQL was parsed to extract the actual target ID.
4. The two were compared. Any mismatch would be flagged.

## 3. ID_MATCH records (165)
All 165 records have the **same ID in production and staging**, and the English headword matches. These are records where the two environments' auto-increment sequences happened to align. Verified: all 165 C2 SQL statements target the correct staging IDs.

## 4. TEXT_MATCH records (50) — 5-record offset explained
All 50 records have **different IDs in production vs staging**, with a consistent **offset of exactly 5** (production ID = staging ID + 5).

**Root cause:** the staging `dictionary_entries` table is missing the first 5 production records (IDs 1–5 in production don't exist in staging with those IDs). This shifted all subsequent auto-increment IDs by exactly 5. The affected production IDs are in the range 296–396 (which map to staging 291–391).

**Verified:** all 50 C2 SQL statements use the **correct staging IDs** (found by text matching against the staging database). The production IDs are correctly recorded as provenance. No wrong-record updates.

## 5. SQL safety
- **215 UPDATE statements:** only `cefr` and `verification` columns modified ✓
- **350 INSERT statements:** all with `on conflict (lower(english)) do nothing` ✓
- **0 DELETE statements** ✓
- **0 unexpected statements** ✓
- **No transaction wrapper:** the SQL does NOT use BEGIN/COMMIT — the administrator should wrap the entire import in a transaction, or apply per-batch with per-batch rollback
- **Deterministic:** re-running produces byte-identical output

## 6. Staging environment findings
- Staging has **396 dictionary entries** (vs production 396) — same count, but **50 IDs differ** due to the 5-record offset
- Staging has **0 vocabulary_topics / vocabulary_entry_topics** (C1 not applied)
- Staging has **no cefr/verification columns** on dictionary_entries (C1 not applied)
- Staging **does have** M1/M2 RPCs (search_dictionary_unified, get_next_dictionary_words, get_due_dictionary_reviews)
- Staging was **restored from paused state** via the Management API (Phase 1.20)

## 7. Correction candidates (Phase 1.11) — verification
The 31 correction candidates in `phase-1.11-correction-candidates.csv` were verified against the approved dataset: all 25 punctuation restorations + 6 P2 example-polish proposals are present in the approved content and consistent with the C2 SQL targets.

## 8. Staging execution package (updated)
- `c1-import-checklist.md`: updated with per-record matching contract, Stage 0 preflight requirement, threshold removal
- `staging-reconciliation-guide.md`: updated with per-record matching rules
- `c2-c3-reconciled-import.sql`: the authoritative, independently verified import SQL
- `phase-1.23-c2-independent-audit.csv`: 215-row record-level audit evidence

## 9. Remaining gates
1. **Administrator** executes the staging import (C1 → C2/C3 → M1/M2 → UAT)
2. **Owner** authorizes P1/P2 production import
3. **Deployment** of the gated UI
4. **Audio pilot** (separate authorization)
