# Phase 4.0 Stage 1 — Exercise Generators: Delivery Report

**Branch:** `feature/vocab-practice` @ `ebdd785` · **Status:** Stage 1 complete — STOPPED before Stage 2.

---

## 1. Files created / modified

| File | Change |
|---|---|
| `src/features/vocab-library/exercises.js` | **new** — pure generators (4 modes), seeded RNG, distractor picker, Uzbek normalizer + Levenshtein-1 typo helper, word-form stemmer, sentence validator, level adaptation, session builder (~330 lines, zero dependencies beyond the existing pure `normalizeTranslation` lib) |
| `tests/exercises.test.mjs` | **new** — 39 tests (determinism, distractor constraints, masking, level adaptation, validators, no-leak guarantees) |
| Modified: **none** — `progress.js`, `progressStore.js`, `VocabLibraryPage.jsx`, migrations, Dictionary V1: untouched |

## 2. Test results

- Generator suite: **39/39 pass**
- Full regression at the branch commit (clean worktree): **116/117** — the single failure is the **pre-existing `placement-engine` issue** (documented in Phase 3.2; unrelated to Vocabulary)

## 3. Edge cases covered by tests

- Determinism: same seed → identical exercises; same entry+mode → stable rng
- Distractors: same-POS/same-level preference, uniqueness, answer excluded, deterministic order, graceful `null` when a pool cannot supply ≥2 distinct distractors
- Masking: word-boundary respected ("bank" does not mask inside "banker"), case-insensitive, first occurrence, `null` fallback when the headword is absent or inflected ("bakes" ≠ "bake") — callers substitute Meaning Recall
- Typing tolerance: exact/case-insensitive; Levenshtein-1 only for targets ≥4 characters; short words (ona, add) typed exactly; Uzbek apostrophe variants (ʻ ' ʼ `) collapse
- Sentence validator: empty, too-short (per-level minima 3/4/5/8), word-not-used, verbatim example copy, inflected forms accepted (bakes/baking/baked), multi-sentence rejected, C-level 8-word minimum enforced
- Accepted-answer building: translation + sense texts + parenthetical-stripped base forms, deduplicated
- No-leak guarantees: masked prompts contain no headword; meaning-recall prompts contain no Uzbek answer; listening playText is audio-only (never displayed)
- Session builder: mode cycling, null-skipping, count bounds, seed determinism

## 4. Example exercises (identical content at both levels, different scaffolding)

**Level D (heavy scaffolding):**
```json
Meaning Recall     { "prompt": "family", "answer": "oila", "hintLevel": "F…", "choices": 0 }
Listening          { "playText": "family", "choices": ["mother", "family", "friend"], "typed": false }
Fill in the Blank  { "prompt": "My _____ is very important to me.", "choices": ["mother", "family", "friend"] }
Sentence Building  { "word": "bake", "minWords": 3, "modelExample": "My grandmother bakes bread at home." }
```

**Level C (production, no scaffolding):**
```json
Meaning Recall     { "prompt": "family", "answer": "oila", "hintLevel": "", "choices": 0 }
Listening          { "playText": "family", "choices": 0, "typed": true }
Fill in the Blank  { "prompt": "My _____ is very important to me.", "choices": 0, "typed": true }
Sentence Building  { "word": "bake", "minWords": 8, "modelExample": "My grandmother bakes bread at home." }
```

**Coverage stat:** fill-blank generation covers **1,269 / 1,678** entries (75.6% — verbatim headword in the example); the rest fall back to Meaning Recall, per the approved plan.

## 5. Proposed `vocabulary_practice` schema (Stage 2 — prepared, NOT created)

```sql
create table if not exists public.vocabulary_practice (
  user_id uuid not null references auth.users(id) on delete cascade,
  entry_id text not null check (length(entry_id) between 1 and 64),
  mode text not null check (mode in ('meaning-recall','listening','fill-blank','sentence-building')),
  attempts integer not null default 0 check (attempts >= 0),
  correct integer not null default 0 check (correct >= 0 and correct <= attempts),
  streak integer not null default 0 check (streak >= 0),
  last date not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, entry_id, mode)
);
create index if not exists vocabulary_practice_user_mode_idx
  on public.vocabulary_practice(user_id, mode, last);

-- updated_at maintenance trigger (house pattern)
-- RLS: 4 own-rows policies (select/insert/update/delete, auth.uid() = user_id)
-- Grants: select, insert, update, delete to authenticated
-- Reversible: drop table public.vocabulary_practice;
```

Design notes: `entry_id` is the stable **content id** (same convention as `vocabulary_progress` — no FK to `dictionary_entries`); per-mode rows give the weak-mode selection query directly; the recall SRS (`vocabulary_progress`) is untouched.

## 6. Stage 2 preview (not started)

`vocabulary_practice` migration → `practiceStore.js` (hydrate/merge/upsert per mode, clone of the proven pattern) + store tests. Then Stage 3 UI upon review.
