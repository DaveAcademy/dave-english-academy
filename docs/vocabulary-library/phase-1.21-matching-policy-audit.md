# Phase 1.21 — Matching Policy Audit Report

**Date:** 2026-11-26 · **Branch:** `feature/vocabulary-library-owner-review` @ `38f79aa`

## 1. Threshold audit — both thresholds REMOVED
| Threshold | Origin | Justification | Verdict |
|---|---|---|---|
| MATCH ≥86% → ID-based updates | Phase 1.20 checklist (my authorship) | **None** — arbitrary number with no empirical or technical basis | **REMOVED** |
| MATCH <47% → text matching | Phase 1.20 checklist | **None** — same | **REMOVED** |
| ID_MISSING+WRONG_WORD >30% → stop | Phase 1.20 checklist | **None** | **REMOVED** |

**Why they were dangerous:** a 99% match rate with 1 CONFLICT would have allowed that 1 wrong-record update to proceed silently. A 50% match rate with 100 valid text matches would have triggered an unnecessary strategy change. Both are unsafe.

**Replacement:** per-record classification (ID_MATCH / TEXT_MATCH / CONFLICT / MISSING / AMBIGUOUS). Every record is individually classified and individually approved or blocked. Aggregate counts are reporting only.

## 2. Record-level matching contract (implemented in checklist)
| Classification | Condition | Import action |
|---|---|---|
| ID_MATCH | ID exists AND headword matches | UPDATE by ID (cefr + verification only) |
| TEXT_MATCH | ID missing/wrong; exactly one `lower(english)` match | UPDATE by the staging ID |
| CONFLICT | ID exists but different word | BLOCKED |
| ID_MISSING | No record with that ID | Check text matching |
| MISSING | No record by ID or text | BLOCKED → INSERT |
| AMBIGUOUS | Multiple candidates | BLOCKED (defensive) |

## 3. Unique index audit
- Index: `lower(english)` on `dictionary_entries` (migration `0116:31`)
- **Case-insensitive:** ✓ — `lower()` normalization matches the import comparison
- **NOT whitespace-trimmed:** ✗ — `' hello'` and `'hello'` are DIFFERENT keys; the import comparison uses the same `lower()` semantics (no trim) so it's consistent
- **NOT Unicode-normalized:** ✗ — NFC and NFD forms are different keys; the import comparison doesn't normalize either
- **Not partial:** ✓ — applies to all rows
- **Already exists in staging** if the staging project applied migration `0116` — must be verified by the preflight

**Consistency verdict:** the import text matching (`lower(english) = lower(expected)`) uses the **same normalization** as the unique index — no unexpected equivalences. ✓

## 4. Staging preflight hardened
The preflight SQL produces per-record classifications (MATCH / ID_MISSING / WRONG_WORD) with actual-vs-expected comparison. The administrator reviews each non-MATCH record individually. The checklist documents the exact matching contract per classification.

## 5. Administrator procedure updated
The checklist now requires:
1. Run preflight → get per-record classifications
2. Review every non-MATCH record individually
3. Only MATCH records can be bulk-approved
4. TEXT_MATCH records need individual staging-ID confirmation
5. CONFLICT / MISSING / AMBIGUOUS records are excluded until resolved
6. Aggregate percentages are reported but never authorize a bypass

## 6. Test results
**113 pass / 0 fail** across 9 files. No code changes this phase (policy/audit only). The matching contract is enforced by the checklist and the staging procedure, not by application code changes.

## 7. Remaining live staging requirements
1. Run `staging-preflight.sql` → get per-record classifications
2. Review non-MATCH records per the contract
3. Apply C1 → C2/C3 → M1/M2 → UAT per the checklist
4. Evidence: preflight output, per-record classification log, import verification results
