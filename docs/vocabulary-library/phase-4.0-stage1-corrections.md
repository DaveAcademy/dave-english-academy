# Phase 4.0 — Stage 1 Corrections Report

**Branch:** `feature/vocab-practice` @ `96294e5` · **Status:** corrections complete — STOPPED before Stage 2.

---

## 1. Corrections implemented (all four + D1)

| Fix | Change in `exercises.js` |
|---|---|
| **B1** repeated-headword leak | `maskWord` uses the **global** regex flag — every occurrence of the headword is masked |
| **B2** cross-word false positives | `matchesTyped(target, given, rejectSet)` — a 1-typo match whose normalized form appears in the caller-supplied `rejectSet` is **rejected**; `generateMeaningRecall` builds the set from the pool's other Uzbek answers; `generateListening`/`generateFillBlank` build theirs from other English headwords and attach it as `exercise.reject` |
| **B3** irregular forms | `IRREGULAR_FORMS` map (~55 common verbs, both directions) folded into `wordForms` — went, saw, took, made, etc. now pass the usage check |
| **B4** abbreviation false rejects | Known abbreviations (`Dr. Mr. Mrs. Ms. St. vs. etc. e.g. i.e. Inc. Ltd. Co.`) are stripped before the sentence-count check; a **mid-text sentence ender followed by more text** is the new multi-sentence test (more robust than the old two-punctuation regex) |
| **D1** | Level B Listening: first-letter hint removed (B stays typed-primary, matching the approved plan) |

## 2. Test results

- Generator suite: **49/49 pass** (39 original + 10 correction/regression tests)
- Every correction has a dedicated regression test; pre-existing behaviors re-asserted (single-occurrence masking, tolerance without a reject set, regular forms, real two-sentence rejection)

## 3. Note on the working environment

The shared clone's `exercises.js` was externally reverted mid-session (uncommitted edits lost twice). All corrective work was therefore performed and committed from a **dedicated worktree** checked out at `origin/release/dashboard-redesign` (which also picked up the lessons-redesign baseline + collocation fix), then pushed to `feature/vocab-practice` — the same isolation pattern the deploy script prescribes.

## 4. Final `vocabulary_practice` schema

Unchanged from the Phase 3.2 review (final): PK `(user_id, entry_id, mode)`; `mode` CHECK (4 values); `attempts ≥ 0`, `0 ≤ correct ≤ attempts`, `streak ≥ 0` CHECKs; `last` = date of the most recent attempt in that mode; `updated_at` trigger; four own-rows RLS policies with `with check` (forged `user_id` impossible); authenticated-only grants; additive + reversible (`DROP TABLE`). Full SQL in `phase-4.0-stage1-report.md`.

## 5. Remaining risks (unchanged)

1. Sentence Building validation is mechanical (word usage, length, not-a-copy) — not semantic grading (per approved MVP scope).
2. The irregular-forms map covers the ~55 most common verbs; rarer irregulars can be added incrementally.
3. Shared-clone churn from concurrent sessions — mitigate by continuing Stage 2+ in the dedicated worktree.

**Stopped — awaiting Stage 2 approval.**
