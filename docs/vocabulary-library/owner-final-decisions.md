# Owner Final Decisions — 5 questions total

*(Consolidated in Phase 1.6 from the earlier 23 → 10 → 5. Grouping rationale in `phase-1.6-readiness-report.md`. Answer inline or fill the blanks.)*

---

## A. Decisions requiring owner judgment

**Q1 — Apply the 14 editorial recommendations?**
Recommended: **Yes** — each is evidence-backed and independently re-audited (Phase 1.5).
Affected: 5 corrections (marriage, neighbour, dream+tush note, hope→A2, sure) + 8 topic re-placements + agree entry + 3 documentation items.
Risk if wrong: low — all reversible, staged in `editorial-corrections-candidates.csv`.
→ *Your answer:* ________

**Q2 — Approve the five batches (unflagged rows only: 193 + 108 + 75 + 67 + 69 = 512)?**
Recommended: **Yes** — 0 QA errors, 0 rejections after full independent review.
Excludes: the 4 flagged entries (Q3–Q4) and the 5 Q1 corrections (applied on approval).
Risk if wrong: a rejected batch is simply not imported.
→ *Your answer (or list per-batch exceptions):* ________

**Q3 — engagement (B1-027):** accept Uzbek anchor **`fotixa toʻy`** (the cultural ceremony), with `uxlatish` noted as a dated alternative? Other English senses (employment, battle) deliberately excluded at this level.
Recommended: **Yes.** Risk: trivially amendable later.
→ *Your answer:* ________

**Q4 — tip (B2-105):** teach **`choychaqa`** with the note "not customary in Uzbekistan, common when travelling" — or defer the word?
Recommended: **Approve with note.** Risk: one B2 word; deferral costs nothing.
→ *Your answer:* ________

## B. Editorial corrections (applied when Q1 = yes)

| Ref | Entry | Field | Original → Proposed |
|---|---|---|---|
| B1-023 | marriage | uzbek | turmush qurish → **turmush / nikoh** |
| B1-035 | neighbor | english | neighbor → **neighbour** (BrE; AmE labeled) |
| B1-154 | dream | alternates | + **noun: tush (sleep dream)** — alongside `orzu` (aspiration); note: `tush` = sleeping dream, `orzu` = aspiration — **not interchangeable** |
| B5-013 | hope | cefr | A1 → **A2** |
| B5-024 | sure | uzbek | ishonch bilan / albatta → **aniq / ishonchli** |

## C. Content approval

Approving Q1+Q2 (with Q3/Q4 answers) defines the approved revision:
- **Q2 alone:** 512 rows (batch blankets; the 4 flagged entries and 5 correction rows are excluded from blankets by construction).
- **Q1 adds:** the 4 amendment rows (marriage, neighbour, hope, sure — with corrections applied) and the 8 re-placements/notes; it also resolves bottle (B1-144) and dream (B1-154) via their recommended representations.
- **Q3 adds:** engagement (B1-027). **Q4 adds:** tip (B2-105).
- **Full-yes result: all 520 entries approved** (5 with corrections applied); the import candidate file (currently 516) regenerates to 520 with the 4 newly decided rows included.
Exact revision and dataset hashes: `content-approval-candidate.md` (R1-2026-11-25; originals SHA-256-verified, re-checked 2026-11-25).

## D. Final authorization — six separate gates (do not conflate)

| Gate | Unlocked by | Status |
|---|---|---|
| 1. Content approval | Q1+Q2 (+Q3/Q4) | pending you |
| 2. O8 closure | gate 1 | pending |
| 3. O9 technical acceptance | staging run of `staging-verification-procedure.md` (admin with SQL-editor access) | pending — code+tests complete |
| 4. Production import authorization | separate explicit statement after gates 1–3 (`production-authorization-request.md`) | pending |
| 5. Deployment authorization | separate (student-facing build release) | pending |
| 6. Bulk audio authorization | separate (20-word pilot first, per Phase 3 Deliverable 7) | pending |

---

### One-line fast path (if you agree with everything)
`Q1 yes; Q2 yes (all five batches); Q3 yes; Q4 approve with note; D1–D2 yes — content approved, O8 closed.`
