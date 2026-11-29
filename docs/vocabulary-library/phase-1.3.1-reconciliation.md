# Phase 1.3.1 — Reconciliation Report

**Date:** 2026-11-25 · **Scope:** read-only reconciliation of the Phase 1.3 owner review package. Original datasets untouched (SHA-256 verified below). No owner decisions recorded or invented.

---

## 1. Original discrepancies (as reported)

| # | Discrepancy | Verdict |
|---|---|---|
| D-1 | Batch table totals 513 Approve / 3 NOR vs reported 512 / 4 | **Confirmed — batch-approval-summaries.md was wrong**, not the CSV |
| D-2 | Batch/recommendation of the 4 flagged entries unclear | **Resolved** — all 4 verified from the CSV (§3) |
| D-3 | "Eight outstanding issues" vs nine identifiers (O1, O3, O4, O10, O11, O13, O15, O16, O17) | **Confirmed — O4 was omitted from owner-facing summaries**; it is valid and open |

## 2. Evidence and findings

### D-1: B2 row miscount (Approve 108 / NOR 0 → corrected 107→(recount) 108/1 — see below)
- `owner-decision-recommendations.csv` recalculated directly: **Approve 512, Amend 4, Reject 0, Needs Owner Review 4** — the overall totals reported in Phase 1.3 were correct.
- The batch breakdown table in `batch-approval-summaries.md` showed B2 as 108 Approve / 0 NOR, moving B2-105's Needs-Owner-Review status into a footnote. Literal summation of that table therefore produced 513 Approve / 3 NOR.
- **Root cause:** a presentation error when writing the summary table (footnote instead of count), not a data error. The CSV was always correct.
- **Additional defect found during reconciliation (not in the original report):** the `marriage` amendment was keyed to **B2-023**, which in the final worksheet is `glasses` — Batch 2's temp IDs were renumbered during Phase 5 validation, and the recommendation script used a stale reference. `glasses` received an irrelevant amendment; `marriage` (actually **B1-023**) carried a plain Approve. **Corrected:** B2-023 → Approve (amendment cleared), B1-023 → Amend with the `turmush / nikoh` proposal. Totals unchanged (still 512/4/0/4); batch distribution changed (B1 193 Approve + 2 Amend; B2 108 Approve + 0 Amend).

### D-2: Flagged entries (verified from the CSV)
| Ref | Word | Batch | Recommendation |
|---|---|---|---|
| B1-027 | engagement | B1 | Needs Owner Review |
| B1-144 | bottle | B1 | Needs Owner Review |
| B1-154 | dream | B1 | Needs Owner Review |
| B2-105 | tip | **B2** | Needs Owner Review |

### D-3: Issue identifiers
- **O4 origin:** introduced in the open-issues tracker v4 (Phase 5) as the `neighbor` → `neighbour` British-spelling decision; retained through v6. It is **valid and open**.
- **Why the count said "eight":** the owner-decision sheet's Section C listed O1, O3, O10, O11, O13, O15, O16, O17 (8) — O4 was referenced only in a Section A footnote, and the owner-review-pack §C omitted both O4 and O17.
- **Corrected list — 9 owner-decision issues:** O1, O3, **O4**, O10, O11, O13, O15, O16, O17. (Tracker also carries O2/O5/O6/O7/O9/O12/O14/O18, which are technical/process items, not content decisions.)

## 3. Corrected totals (recalculated from the 520-row CSV)

| Recommendation | Count |
|---|---|
| Approve | **512** |
| Amend | **4** — B1-023 marriage, B1-035 neighbor, B5-013 hope, B5-024 sure |
| Reject | **0** |
| Needs Owner Review | **4** — B1-027, B1-144, B1-154 (B1), B2-105 (B2) |

## 4. Corrected batch breakdown

| Batch | Total | Approve | Amend | Reject | NOR | Sum |
|---|---|---|---|---|---|---|
| B1 | 198 | 193 | 2 | 0 | 3 | 198 ✓ |
| B2 | 109 | 108 | 0 | 0 | 1 | 109 ✓ |
| B3 | 75 | 75 | 0 | 0 | 0 | 75 ✓ |
| B4 | 67 | 67 | 0 | 0 | 0 | 67 ✓ |
| B5 | 71 | 69 | 2 | 0 | 0 | 71 ✓ |
| **Total** | **520** | **512** | **4** | **0** | **4** | **520 ✓** |

- 520 rows, 520 unique entry references, 0 duplicates, 0 missing — every entry appears exactly once.

## 5. Complete list of outstanding issues (from tracker v6)

**Owner-decision issues (9):** O1 (tip term), O3 (8 re-placements), O4 (neighbour spelling), O10 (shared-Uzbek-headword sense notes), O11 (hospital placement), O13 (small subtopics), O15 (agree dict entry), O16 (mind idioms deferral), O17 (SA numbering gap).

**Technical/process issues (not owner content decisions):** O2 (sense-add UI — part of O9), O5 (lesson data fixes), O6 (closed in B5 provenance handling), O7 (closed — subtopic gaps), O9 (alternate-translation implementation — BLOCKING), O12 (closed — deferred words adopted in B5), O14 (import runbook — delivered, execution gated), O18 (approval workflow — live via this package).

## 6. Corrections applied to owner-facing documents
1. `batch-approval-summaries.md` — B1/B2 rows corrected (193+2 / 108+0+1); footnote removed; per-batch "requires attention" and recommended decisions updated.
2. `owner-decision-sheet.md` — §B row B6 retargeted to B1-023 (marriage); §C extended with O4 (row C9); §A A1 count corrected (193 unflagged).
3. `owner-review-pack.md` — §C extended with O4 and O17 rows (now 9 decision items).
4. `owner-decision-recommendations.csv` — B2-023 amendment cleared (→ Approve), B1-023 amendment applied.
5. **No original dataset modified. No owner decisions recorded.**

## 7. SHA-256 verification of the five original datasets

| Dataset | SHA-256 (first 16) | Matches Phase 9 record |
|---|---|---|
| batch-1-dataset.csv | `4B6B41B24670628A` | ✓ |
| batch-2-dataset.csv | `F59FDFB6117B21AD` | ✓ |
| batch-3-dataset.csv | `200B70D030D2D42C` | ✓ |
| batch-4-dataset.csv | `0A6526AF1071E3E5` | ✓ |
| batch-5-dataset.csv | `1D5A1A678AECD33C` | ✓ |

## 8. Verdict
All three reported discrepancies are real and now resolved at the document level. The reconciliation introduced one previously undetected defect (wrong amendment target B2-023) which has been corrected. The owner review package (decision sheet + recommendations CSV + summaries) is consistent and ready for the owner. **Phase 2 remains blocked on owner decisions** — 9 issue decisions + 4 flagged entries + blanket approvals per the corrected sheet.
