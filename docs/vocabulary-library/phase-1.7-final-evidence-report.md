# Phase 1.7 — Final Evidence Report

**Date:** 2026-11-25 · **Branch:** `feature/vocabulary-library-owner-review` @ `38f79aa` · **All evidence freshly generated this phase.**

## 1. The five decisions — evidence-based review

### Q1 — Apply the 14 editorial recommendations → **Recommend: Yes**
Reviewed individually. 10 are objectively verifiable (spelling convention, POS correction, documented gaps, numbering, provenance); 4 carry documented judgment (dream sense priority, hope CEFR, sure register, small-subtopic policy) — each reversible and recorded in `editorial-corrections-candidates.csv`. None changes an entry's meaning adversely; none lacks evidence. **No item warrants separation from the group**, though the owner may split any (the candidates file keeps them individually traceable).

### Q2 — Approve the five batches (512 unflagged rows) → **Recommend: Yes**
Scope re-verified from the CSV this phase: B1 193 (excl. B1-023/B1-035 amendments, B1-027/B1-144/B1-154 flagged) · B2 108 (excl. B2-105 flagged) · B3 75 · B4 67 · B5 69 (excl. B5-013/B5-024 amendments). All four flagged entries, all amendment candidates, and all issue-affected rows are **outside** the blankets. Hashes re-verified. No conflicting decisions exist.

### Q3 — engagement `fotixa toʻy` → **Recommend: Approve + usage note**
Sense verified (betrothal). Representation: `fotixa toʻy` primary; recommended usage note: *"'engagement' also names the period between fotixa toʻy and the wedding; 'engagement ring' is taught later if needed."* Other senses (employment/battle) correctly excluded. Owner confirms the cultural anchor (both `fotixa toʻy` and `uxlatish` are defensible).

### Q4 — tip → **Recommend: Approve with note**
Gratuity sense (`choychaqa`), B2, example correct. Note: *"tipping is not customary in Uzbekistan; common when travelling abroad."* Advice sense (`maslahat`) deferred. Alternative (defer the entry) costs nothing if preferred — owner's call.

### Q5 — Final content approval + O8 closure → **Recommend: Yes, after Q1–Q4**
Approved revision would be: **520 entries** (512 blankets + 4 newly decided), **5 corrections applied** (marriage, neighbour, dream+tush, hope, sure), **8 re-placements** per O3, hospital per O11, `agree` entry created at import (C3). The current 516-row candidate file regenerates to include the 4 newly decided rows. O8 closes for approved rows only; production import remains a separate gate (P1/P2). If any flagged entry stays undecided, **hold O8 open** for that row only.

## 2. Remaining uncertainties (honest)
- engagement/tip: cultural judgment — evidence prepared, decision is yours.
- hope (A2) and sure (form): judgment-backed, medium-high confidence.
- O9 live behavior: contract-tested, not yet executed against a live database.

## 3. Final verified content scope
520 entries · 12 topics / 37 subtopics · sources 196/85/239 · CEFR 291/117/74/38 · 0 duplicates · 100% rationale coverage · post-decision approved scope 520 (5 with corrections) · candidate file 516 regenerates on decision.

## 4. Test / build results (fresh this phase)
| Suite | Result |
|---|---|
| o9-alternates | PASS |
| dictionary-p0 | PASS |
| business-logic | PASS |
| import-candidates | PASS |
| npm run build | PASS (Phase 1.4; no code changed since) |

## 5. Staging requirements (blocked by admin access, procedure ready)
`staging-verification-procedure.md`: 8 steps — apply M1/M2, verify RPC definitions, fixture insert, alternate search + `matched_on`, Learn/Review columns, UI verification, cleanup, **plus 8 student-facing UAT scenarios** (added this phase). Failure criteria stated per step.

## 6. Production-import readiness
Prepared and gated: candidate file (validated by test), manifest hashes, dry-run SQL, rollback (snapshot/C2, captured-IDs/C3, execution_id/C4, `rollback-o9.sql` for RPCs), staging-rehearsal requirement. Awaiting: O8 + O9 acceptance + explicit P1/P2 authorization.

## 7. Remaining authorization gates (all open, none bypassed)
O8 (your Q1–Q5 answers) → O9 acceptance (staging) → P1/P2 production authorization → deployment authorization → audio authorization.

## 8. Exact next action
**Owner answers the 5 questions in `owner-final-decisions.md`** (one line). Then: corrections applied as dated revision → approved manifest + hashes issued → O8 closes → staging verification runs → production authorization requested.
