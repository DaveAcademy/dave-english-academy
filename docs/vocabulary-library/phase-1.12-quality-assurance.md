# Phase 1.12 — Quality Assurance Report

**Date:** 2026-11-25 · **Scope:** Batch 6 dataset + correction reconciliation + patch preview + regression safety.

## 1. Batch 6 dataset (45 rows)
- Schema: 0 errors (17 fields, enums, topic/subtopic validity, rationale coverage, entry_id discipline)
- Encoding: 0 straight apostrophes in Uzbek fields, 0 Cyrillic/ligatures
- Duplicates: 0 within batch, 0 cross-batch (565 rows checked)
- Determinism: JSON source (`batch-6-source.json`) → CSV conversion reproducible
- 1 needs_review: B6-032 good night

## 2. Correction reconciliation (31 rows)
Every Phase 1.11 candidate individually verified (`phase-1.12-correction-reconciliation.csv`):
- 25 P1 punctuation restorations: verified-mechanical (hyphen→comma rule applied in both languages; spot-checked: "Iltimos, nonni kesing." ✓ / "My room is small, but comfortable." ✓)
- 6 P2 example-polish proposals: verified-editorial (each uses only taught vocabulary; meaning unchanged)
- **New findings during verification:** 2 lesson-data defects (gate Cyrillic corruption; look imperative form) — added to the O5 fix list

## 3. Patch preview (deterministic, non-destructive)
`scripts/preview-corrections.mjs` → `phase-1.12-correction-patch-preview.md`:
- 31 before/after sections, 0 unresolved source rows, 0 undefined leaks
- **Byte-identical across runs** (regression-tested: `tests/correction-preview.test.mjs`)
- Dataset hashes asserted unchanged inside the test

## 4. Full test suite
**98 pass / 0 fail** across 7 suites (o9-alternates, dictionary-p0, business-logic, import-candidates, build-approved-dataset, adversarial, correction-preview).

## 5. Source-integrity assertions (inside tests)
- All five batch datasets byte-identical to the Phase 9 audited hashes
- Owner decision record untouched
- Preview script modifies nothing

## 6. Independent editorial pass (Batch 6)
- Contrast sets verified against real Uzbek usage (see/look/watch, say/tell, house/home, job/work, gate/door, excuse me/sorry)
- Polysemy flagged where Uzbek diverges from English (make=yasamoq vs qilmoq; take=olmoq + medicine sense; so=shuning uchun vs juda)
- 1 entry needs_review (good night farewell phrasing)
- Irregular forms recorded (go/went, give/gave, bring/brought, say/said, tell/told, eat/ate, run/ran, write set in B4, take)

## 7. Remaining risks
1. B6-032 good night needs native confirmation (single needs_review)
2. Provisional placements (question words → education; connectors → thinking) documented for future taxonomy decision
3. 2 lesson-data defects await the O5 correction batch
