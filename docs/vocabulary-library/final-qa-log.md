# Final QA Log — Independent Audit (Phase 9)

**Date:** 2026-11-24 · **Method:** all figures recomputed directly from the five dataset CSVs via independent scripts; prior reports NOT trusted. Dataset SHA-256 (first 16 hex): B1 `4B6B41B24670628A` · B2 `F59FDFB6117B21AD` · B3 `200B70D030D2D42C` · B4 `0A6526AF1071E3E5` · B5 `1D5A1A678AECD33C`.

## 1. Dataset integrity

| Check | B1 | B2 | B3 | B4 | B5 | Total |
|---|---|---|---|---|---|---|
| Actual rows | 198 | 109 | 75 | 67 | 71 | **520** |
| Required fields non-empty (12 fields × 520) | ✓ | ✓ | ✓ | ✓ | ✓ | 0 missing |
| Unique temp_ids | ✓ | ✓ | ✓ | ✓ | ✓ | 0 dups |
| Valid CEFR / POS / source enums | ✓ | ✓ | ✓ | ✓ | ✓ | 0 errors |
| Topic/subtopic references valid (12 topics / 37 subtopics) | ✓ | ✓ | ✓ | ✓ | ✓ | 0 errors |
| entry_id only on reuse-dictionary rows | ✓ | ✓ | ✓ | ✓ | ✓ | 0 violations |
| IPA completeness | ✓ | ✓ | ✓ | ✓ | ✓ | 0 missing |
| >A1 rationale coverage | ✓ | ✓ | ✓ | ✓ | ✓ | 229/229 |
| Straight apostrophes / Cyrillic / ligatures in authored fields | ✓ | ✓ | ✓ | ✓ | ✓ | 0 found |
| Example pairs complete | ✓ | ✓ | ✓ | ✓ | ✓ | 0 missing |

## 2. Cross-batch integrity
- Exact duplicate headwords: **0** (520 unique under `lower(english)` normalization).
- Potential duplicate meanings / shared Uzbek headwords: exact-equality pairs **4** (smart/clever=aqlli, shop/store=doʻkon, exercise/practice=mashq qilmoq, grade/mark=baho) + 8 partial-overlap pairs already tracked in O10 (bogʻ, hisob, mehmonxona, dars, fan, oʻqimoq, fikr, retsept, albatta). All carry sense notes; none merged.
- Sense-add consistency: **7 numbered proposals found in datasets** (SA-1..4, 8..10) — see discrepancy D1.
- Conflicting translations: 0 unresolved beyond the documented conflict registers (LC-01..60 all have dispositions).
- Conflicting CEFR assignments for the same headword: 0 (headwords are unique).
- Topic placement consistency: 0 invalid references; provisional placements (O3 ×8, O11) documented, not silently moved.

## 3. Reconciliation vs `library-state-summary.md`

| Figure | Recomputed | Reported | Match |
|---|---|---|---|
| Total entries | 520 | 520 | ✓ |
| Canonical reuses | 196 | 196 | ✓ |
| Lesson adoptions | 85 | 85 | ✓ |
| Newly authored | 239 | 239 | ✓ |
| CEFR A1/A2/B1/B2 | 291/117/74/38 | 291/117/74/38 | ✓ |
| Topic distribution (12 topics) | 80/63/53/50/44/43/38/37/37/29/26/20 | same | ✓ |
| needs_review | 4 (B1-027, B1-144, B1-154, B2-105) | 4 | ✓ |
| Sense-adds | 7 numbered | "10 (SA-1..SA-10)" | **✗ D1** |

### D1 — SA numbering discrepancy (documented, not silently "fixed")
Batch reviews cumulatively referenced SA-1..SA-10, but the datasets contain only SA-1, SA-2, SA-3, SA-4, SA-8, SA-9, SA-10. **Cause:** numbers SA-5..SA-7 were skipped when Batch 4 assigned its three proposals (B4-027 exercise was labelled SA-9, B4-005 cold SA-8, B4-044 break SA-10) — an editorial numbering slip, not missing content. **Resolution for owner:** either renumber SA-8..10 → SA-5..7 at import, or leave the gap. No content impact. Logged here; correction deferred to owner per phase rules.

## 4. Data-integrity checks
- CSV round-trip: every dataset re-imported after final write; row counts stable (520 across all reads this phase).
- Worksheet: 520 rows generated directly from the five datasets; **field-level comparison vs sources: 0 mismatches** (english, uzbek, entry_id spot-verified per row); owner_decision/owner_notes blank; 4 needs_review rows marked; UTF-8 + ʻ/ʼ preserved (Export-Csv UTF-8 with quoting; re-parse verified).
- Truncation history (B3/B4 incidents) already documented in batch reviews; no new incidents this phase.
- No rows disappeared, no silent dedup, no column shifts detected in the final audit pass.

## 5. Verdict
All five datasets and the approval worksheet are internally consistent and reconcile with the reported library state, with **one editorial numbering discrepancy (D1)** referred to the owner. The package is ready for owner review.
