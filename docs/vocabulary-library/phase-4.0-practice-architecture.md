# Phase 4.0 — Active Vocabulary Practice: Architecture Audit & Implementation Plan

**Date:** 2026-12-07 · **Branch:** `feature/vocab-practice` (from `origin/release/dashboard-redesign` @ `a6bbc49`)
**Status:** PLAN ONLY — no implementation started, per instructions.

---

## Part A — Architecture Audit (verified against live code/data)

### 1. Existing vocabulary data structure
- `src/features/vocab-library/content.json`: **1,678 entries**. Fields: `id` (content id, e.g. `B1/B1-001`), `entry_id` (production bigint, 215 entries), `english`, `uzbek`, `pos` (12 values incl. `collocation`, `phrasal verb`, `modal verb`), `cefr` (A1/A2/B1/B2 = academy D/A/B/C), `topic`, `subtopic`, `example_en`, `example_uz`, `senses[]`, `learningOrder`, `note`, `source`.
- 19 topics / 59 subtopics / 12 word-type groups with live counts (`content.js TYPE_GROUPS`).
- **Practice-relevant gap:** the headword does not always appear verbatim inside `example_en` (inflected forms: "ran", "children"). Fill-in-the-blank generation needs a coverage rule (§D.3).

### 2. Progress tables and persistence
- `vocabulary_progress` (Production, live): `user_id uuid, entry_id text, state, streak, lapses, due date, last date, updated_at` — PK `(user_id, entry_id)`, **no FK to dictionary_entries**, 4 RLS policies (`auth.uid() = user_id`), house grants. Live rows: 16 (genuine student use).
- `src/features/vocab-library/progressStore.js`: `hydrateProgress` (DB + device-cache merge, newest-wins), `pushProgress` (per-grade upsert incl. `user_id`), offline catch-up, graceful degradation. 7 dedicated tests.
- Reusable as-is; the store pattern will be cloned for practice persistence.

### 3. Current spaced repetition
- `progress.js` (pure, 11+ tests): `INTERVALS_DAYS = [0,1,3,7,14,30]`, binary `grade()` (correct/wrong), mastery at 4-streak, `isDue`, `buildSessionQueue` (due-first, **70% review cap**, retry-once), `mergeProgress` (newest-wins cross-device), `summarize`.
- **Safety constraint honored:** the recall state machine, intervals, and grading stay untouched. Practice modes add a parallel competence layer, not a replacement.

### 4. Learning and review components
- `VocabLibraryPage.jsx` (445 lines): home (study panel + mode toggle + topics), word-type views, subtopic lists with `LevelChips`, `EntryCard`, `EntryDetail` (recall-first reveal), `StudySession`, `searchEntries` (EN+UZ). All state-machine based (`setView`), mobile-verified.
- `LevelChips`, `Pill`, `EntryCard`, feedback-banner visual patterns are directly reusable.

### 5. Lesson practice components that can be reused
- **`src/lib/normalizeTranslation.js`** (pure lib, homework-grade): trims/collapses/strips wrappers for typed answers — **directly importable** for Meaning Recall and typed Fill-in-the-Blank. No fuzzy matching by design; we add a separate Levenshtein-1 typo-tolerance helper in the practice feature.
- **`QuestionRenderer.jsx`** (homework): multiple-choice, typed translation with `accepted_targets`, matching, and the correct/incorrect feedback banners with explanations — strong **reference patterns**, but homework-coupled (question_data shape, exam styling). We replicate the interaction patterns inside the vocab feature rather than importing the component.
- **`speak()` / `showSpeechFallback()`** (dictionary shared.jsx): used by every entry's audio button — **directly reusable** for Listening Practice.
- Lesson-hub quiz runs off the `exams` table (homework pipeline) — **not reusable** for vocabulary (different data model); we build vocabulary-native generators instead.

### 6. Authentication and RLS
- All vocabulary tables: authenticated read, staff write where applicable, progress strictly own-rows (verified live in Phases 2.0/3.1). The new practice table will copy the exact `vocabulary_progress` RLS/grant pattern (proven by isolation probes on both environments).
- Client auth: seeded-session flows verified; `supabaseClient` baked per-environment; publishable keys only.

### 7. Mobile interface and navigation
- Mobile checks passed (6/6): no horizontal overflow, tap-reveal, collapsed "More" nav (vocab reachable by direct route + desktop nav). Practice views will use the same single-column card layout, 44px+ touch targets, chips.

---

## Part B — Proposed practice architecture

### B.1 Exercise model (pure, testable)
New file `src/features/vocab-library/exercises.js` — deterministic generators (seeded shuffle) producing exercise objects:

```
{ mode, entryId, prompt, answer, accepted[], choices[], hintLevel, explain }
```

| Mode | Prompt | Answer | Distractor source | Feedback after answer |
|---|---|---|---|---|
| **Meaning Recall** (EN→UZ, typed) | English word + POS + level | Uzbek translation (+ sense texts as accepted) | — | Full entry card: translation, example, note |
| **Listening** (audio→EN) | `speak(word)` (replay button) | English word typed | — (D/A: 3-choice) | Word + translation + example |
| **Fill in the Blank** | `example_en` with target masked (`_____`) | The headword (typed or chosen) | 3 same-POS, same-level words from the same pool | Full sentence + translation |
| **Sentence Building** (production) | Word + its Uzbek example translation | Student writes an **original** English sentence | — | Client-side checks + model sentence revealed after |

**Level adaptation (D/A/B/C):**
- D: 2–3 choices, typed answers get first-letter hint; listening always MCQ.
- A: 3–4 choices; typing without hints.
- B: typing primary; sentence min 5 words.
- C: typing only; sentence min 8 words; no MCQ.

**Fill-blank coverage rule:** generate only for entries whose `example_en` contains the headword verbatim (case-insensitive). Coverage audited during implementation; entries without verbatim occurrences fall back to Meaning Recall items in sessions.

**Sentence Building grading (MVP, honest):** client-side validators — (1) contains a stem-tolerant form of the word, (2) minimum length by level, (3) not a verbatim copy of `example_en`, (4) single sentence. Verdict: pass / try-again with specific reason. Model sentence (`example_en`) + Uzbek translation revealed after submission. AI/teacher review is explicitly out of MVP scope.

**Recognition vs recall vs production (principle):**
- Recognition (MCQ) never advances the recall SRS state — it only feeds mode accuracy.
- Production (typed) feeds mode accuracy; the **recall SRS remains the only mastery track**, advanced solely by the existing recall-first flow.
- Practice sessions select entries via: due recall items first, then weak-mode entries (lowest per-mode accuracy), then new words — reusing `buildSessionQueue` ordering where possible.

### B.2 New components
```
src/features/vocab-library/
  exercises.js          pure generators + distractor pickers + typo helper
  practiceStore.js      per-mode persistence (clone of progressStore pattern)
  PracticePage.jsx      mode picker → session runner → summary (reuses Pill/EntryCard/LevelChips patterns)
```
Home gains a third mode card: **Topics | Word types | Practice**. No changes to existing views beyond the toggle.

### B.3 Session flow
Pick mode → optional level chip → N exercises (default 10) → one exercise per screen with instant feedback banner → per-mode summary (attempts, correct, streak) → back to practice home (personal stats update).

---

## Part C — Progress-tracking design

- **New additive table `vocabulary_practice`** (mirrors the proven pattern):
  `user_id uuid, entry_id text, mode text (4 values), attempts int, correct int, streak int, last date, updated_at` — PK `(user_id, entry_id, mode)`; index `(user_id, mode, last)`; RLS own-rows ×4 policies; house grants; `updated_at` trigger.
- Existing `vocabulary_progress` is **not altered** — zero risk to the live recall SRS and student progress.
- Per-mode accuracy = correct/attempts; "weak entry" = any mode accuracy < 50% with ≥2 attempts → prioritized in session selection.
- Cross-device: same hydrate/merge/upsert pattern as progressStore (newest `last` wins).

## Part D — Database changes (genuinely necessary: yes — one additive table)

- **One new migration:** `20261209000001_vocabulary_practice_table.sql` — CREATE TABLE + index + trigger + 4 RLS policies + grants. Additive, reversible (`DROP TABLE`), house pattern identical to `20261201000001`.
- No columns added to existing tables; no Dictionary V1 tables touched; no data backfill needed.
- Considered and rejected: extending `vocabulary_progress` with mode columns (overloads the recall SRS semantics and risks the existing state machine); localStorage-only persistence (breaks the established cross-device guarantee students now have).

## Part E — Security and migration considerations

- RLS: 4 own-rows policies + authenticated-only grants — identical to the live, probe-verified `vocabulary_progress` pattern.
- Migration is additive and reversible; applied to **staging first**, then Production only after owner approval (same gate as Phase 3.1).
- No secrets, no new dependencies, no Dictionary V1 or other-module changes.
- Client bundle: only publishable keys (unchanged).

## Part F — UI/UX proposal

- Home: three-mode toggle (**Topics · Word types · Practice**) — same visual weight, no clutter.
- Practice home: 4 mode cards with personal accuracy % + "weak words" hint count; level chips reused; session length fixed at 10 (consistent with recall sessions).
- Exercise screens: one question per view; large touch targets (min 44px); instant colored feedback (reuse QuestionRenderer banner visuals); "Show meaning" never auto-reveals before answering; skip allowed (counts as attempt, shown in summary).
- Uzbek in typed answers: mobile keyboard is user-side; typo tolerance via Levenshtein-1 + normalizer keeps D/A frustration low.
- No gamification: no points, streaks, or badges (per learning principles).

## Part G — Testing strategy

1. **Pure generator tests** (`exercises.test.mjs`): determinism with fixed seed, correct answer always present and unique among choices, distractor POS/level constraints, blank-masking coverage rule, level adaptation (hint/no-MCQ rules), typo helper.
2. **Practice store tests** (mock Supabase, clone of the 7 progressStore tests): hydrate/merge per mode, upsert payload shape, offline fallback.
3. **UI journey (CDP, desktop + mobile):** all 4 modes end-to-end, feedback banners, level chips, session summary, persistence across reload, existing views regression (topics/types/search/recall).
4. **Full suite + build** on the feature branch; staging preview verification with a staging student; production only after owner review.

## Part H — Estimated implementation stages

| Stage | Scope | Est. size |
|---|---|---|
| 1 | `exercises.js` generators + typo helper + tests | ~400 lines + tests |
| 2 | Migration + `practiceStore.js` + tests | SQL + ~120 lines |
| 3 | `PracticePage.jsx` (4 modes + session + summary) | ~400 lines |
| 4 | Home toggle integration + nav polish | ~40 lines |
| 5 | CDP verification (desktop + mobile) + fixes | scripts |
| 6 | Staging preview + report → owner review | docs |

Stage 2's migration applies to **staging only** during this phase; Production application is a separate approval gate after review.

---

## Risks / open points for review

1. **Listening mode depends on browser TTS** — fallback: text-first reveal with an "audio played" honest-check on devices without speech synthesis.
2. **Sentence Building auto-grading is advisory** (client-side heuristics) — true grading needs AI/teacher review, deliberately deferred.
3. **Fill-blank coverage** — entries without verbatim headword occurrences serve as Meaning Recall items instead (no forced awkward blanks).
4. **Uzbek typed input** — students may use apostrophe variants (ʻ/'/'); the typo helper + accepted-variants set handles the common cases.
