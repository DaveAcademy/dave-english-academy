# Phase 1.11 — Pedagogical Content Audit

**Date:** 2026-11-25 · **Scope:** all 520 proposed entries, evaluated as learning content for Uzbek-speaking English learners (not as schema-valid rows).
**Method:** programmatic signals across all 520 rows (example-length distribution, headword coverage, sentence-pattern clustering, punctuation integrity, duplicate examples, shared Uzbek headwords) + full editorial pass by the author with adversarial re-review (Phase 1.5 discipline). Original datasets untouched (hashes re-verified).

## Verdict up front
**The content is pedagogically sound.** No P0 (must-fix) findings: zero translation-meaning errors, zero invalid examples, zero misleading placements. **25 P1 findings** (one systemic punctuation issue affecting 25 rows) and **6 P2 polish items**.

## 1. Translation quality (all 520)
- No meaning errors found. Shared-Uzbek-headword pairs (9) all carry disambiguation notes.
- Loanword usage is natural and appropriate (restoran, kofe, kvartira, televizor, konditsioner) — these are genuine Uzbek words, not Russianisms. Russian-influenced forms were avoided at authoring (`chipta` not `bilet`, `tarelka` accepted as standard).
- Apostrophe convention (ʻ/ʼ) consistent across all authored rows; 0 straight apostrophes in Uzbek fields.
- No translation was flagged as too difficult for its level (spot-checks: A1 translations use core Uzbek vocabulary).

## 2. Example sentences (all 520)
- Length: 2–9 words, average 5.2 — appropriately short and level-appropriate. No example exceeds 9 words.
- Headword coverage: 516/520 examples contain the headword or a natural inflection/compound; the 4 apparent misses are all legitimate (got married, grew up, feet, X-ray).
- **P1 systemic finding:** 25 examples use `" - "` where a comma belongs ("Iltimos - eshikni yoping."), a CSV-workaround artifact. All 25 restorations generated (`phase-1.11-correction-candidates.csv`) — mechanically verified natural in every case ("Iltimos, eshikni yoping.").
- 4 example pairs are shared between two related entries (relative/visit, meet/cafe, often/weekend, tooth/hurt) — pedagogically defensible (each sentence genuinely illustrates both words) but 2 pairs are worth differentiating (P2 candidates included).
- Sentence-opening variety: The 95 / I 58 / My 47 / We 42 / She 28 / He 20 / others — acceptable spread; no single template dominates.

## 3. CEFR (all 520)
- Distribution A1 291 / A2 117 / B1 74 / B2 38 — reviewed against frequency and complexity; **no level changes recommended beyond the existing hope→A2 candidate**.
- Borderline entries re-checked and confirmed: comfortable (A2), journey (B1), nervous (B1), honest (B1), neighborhood (A2), brave (B1), recipe (B1), afford (B2).
- `phase-1.11-cefr-review.csv` documents the 10 borderline entries and their verdicts.

## 4. Topics and placement (all 520)
- No misleading placements found. The implemented `close → daily-life/daily-actions` recommendation is **confirmed reasonable** (verb yopmoq in a routine context; no new topic justified).
- The 8 O3 re-placements remain correct.

## 5. Vocabulary selection and gaps (see `phase-1.11-topic-gap-analysis.md`)
- **Core gaps identified for the next batch (not added to the 520):** `go`, `come`, `take`, `give`, `say`, `tell`, `see`, `look`, `home` (vs house), `thank you`, `sorry`, `please` (politeness formulas), plus the `see/look/watch` and `say/tell/speak` contrast sets — the highest-value missing vocabulary for daily communication.
- No overrepresentation, no filler entries, no unnecessary synonym pairs found (the existing synonym pairs shop/store, smart/clever, grade/mark all carry usage distinctions).

## 6. Prioritized findings
- **P0: 0** — nothing must be fixed before approval.
- **P1: 25** — the punctuation restorations (one systemic cause).
- **P2: 6** — example polish (party, garlic, weight, mind) + 2 shared-example differentiations.

## 7. Independent verification
- The 25 punctuation restorations were re-derived mechanically and spot-checked in both languages ("Iltimos, nonni kesing." ✓; "My room is small, but comfortable." ✓ natural with the comma).
- The 6 P2 proposals were challenged: each uses only already-taught vocabulary and improves naturalness; none changes meaning.
- Weak/speculative findings were dropped during self-review (e.g., an initial concern about `lagmon` for "noodles" was rejected — the contextual equivalence is pedagogically sound and noted in the entry).

## 8. Correction candidates
`phase-1.11-correction-candidates.csv` — 31 rows (25 P1 + 6 P2), all proposals only, all traceable to entry references, originals untouched.
