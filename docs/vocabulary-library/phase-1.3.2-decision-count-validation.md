# Phase 1.3.2 — Decision-Count Validation

**Date:** 2026-11-25 · **Scope:** read-only validation of `owner-decision-sheet.md` and related owner-facing documents. No datasets, code, or production state touched.

## 1. Original question: how many independent owner decisions?

**Answer: 23 independent decisions** (25 sheet rows − 2 linked duplicates).

| Section | Rows | Independent | Notes |
|---|---|---|---|
| A — Batch approvals | 5 | 5 | B1–B5 blanket decisions (unflagged rows only) |
| B — Individual exceptions | 9 | 9 | 4 Needs-Owner-Review + 4 Amend + 1 no-rejection confirmation |
| C — Outstanding issues | 9 | **7** | C1 linked to B4; C9 linked to B5 (see §2) |
| D — Final approval | 2 | 2 | D1 content approval, D2 O8 closure |
| **Total** | **25** | **23** | |

## 2. Overlap analysis (critical check)

| Pair | Entries | Verdict |
|---|---|---|
| **C1 (O1, tip/choychaqa) ↔ B4 (B2-105 tip)** | same entry, same question (teach with cultural note / defer / reject) | **Same decision — linked.** The sheet now states: "answering B4 answers C1". O1's only actionable content is the B2-105 entry decision. |
| **C9 (O4, neighbour spelling) ↔ B5 (B1-035 neighbor)** | same entry, same change (rename to `neighbour`, AmE labeled, dict 319 untouched) | **Same decision — linked.** The sheet now states: "answering B5 answers C9". O4 has no content beyond the B1-035 amendment. |
| O11 (hospital placement) vs B4-batch blanket | **Separate** — O11 changes an existing B3 row's topic, not an entry approval; the B4 blanket covers only B4 rows. | kept distinct |
| O3 (8 re-placements) vs batch blankets | **Separate** — placement changes to B2 rows, excluded from the B2 blanket by rule. | kept distinct |
| O15 (agree entry creation) vs all batch rows | **Separate** — `agree` is not a worksheet row (no dict entry exists); it becomes a new row at import. | kept distinct |

**Rule recorded:** an individual decision (Section B) takes precedence over a batch-level decision only when the owner's instruction explicitly says so; otherwise batch blankets exclude all individually-flagged rows by construction, so no conflict can arise silently.

## 3. Verification results

| Check | Result |
|---|---|
| All 4 Amend recommendations have correct references | ✓ B1-023 marriage · B1-035 neighbour · B5-013 hope (A1→A2) · B5-024 sure |
| All 4 Needs-Owner-Review entries present | ✓ B1-027 engagement · B1-144 bottle · B1-154 dream (B1) · B2-105 tip (B2) |
| No individual decision conflicts with a batch-level decision | ✓ — blankets exclude flagged/amend/issue rows by construction; wording present in Section A |
| Every issue has a clear recommended default | ✓ C1–C9 all carry a default (with the two linkage notes) |
| No decision is preselected | ✓ — all `Your decision` cells empty (re-verified) |
| Final approval statement does not imply production authorization | ✓ — explicit disclaimer under Section D |

## 4. 520-entry accounting (re-confirmed)

B1 198 + B2 109 + B3 75 + B4 67 + B5 71 = **520**; worksheet and recommendations CSV each contain exactly 520 unique references; recommendation totals unchanged after the Phase 1.3.1 fix: **512 Approve / 4 Amend / 0 Reject / 4 Needs Owner Review**. Original datasets untouched.

## 5. Corrections applied this phase
`owner-decision-sheet.md` only: C1 and C9 marked as linked to B4/B5 respectively; decision-count note added. No other documents required changes (the reconciliation already fixed counts and O4 coverage).

## 6. Status
- Owner decisions recorded: **0 of 23** (correct — none fabricated).
- Phase 2 remains **blocked** until the completed decision sheet (or inline answers) is returned.
- No production changes occurred in this phase.
