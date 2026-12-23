# O9 Implementation Specification — Alternate-Translation Support

**Status:** DESIGN ONLY (no code changed) · **Date:** 2026-11-24 · **Blocks:** library import (open-issues O9)

## 0. Verified current state (evidence)

| Component | File | Current behavior |
|---|---|---|
| `alternate_translations text[]` | `dictionary_entries` (migration `0116:24`) | Written by seed (`0117`), read by **nothing** |
| `usage_note text` | same | Written by seed, read by **nothing** |
| `search_dictionary_unified(p_query, p_limit)` | `20261018000014:60-148` | RETURNS TABLE of 11 cols (id, english, uzbek, pronunciation, part_of_speech, example, example_uzbek, source_type, lesson_number, audio_path, entry_id); UNION ALL of `lesson_vocabulary`+`dictionary_entries`; ranks exact(0)/prefix(1)/trigram(2)/substring(3) on **english+uzbek only**; `security definer`, EXECUTE granted to `authenticated` only |
| Search UI | `src/features/dictionary/components/DictionaryTabs.jsx` `SearchTab` (line 679, renders at ~900-915) | Renders `entry.uzbek` as the single translation + `Pill` for `part_of_speech`/lesson/added/saved |
| Words tab | `DictionaryTabs.jsx` `WordsTab` (line 331) | Merges SRS rows with `lesson_vocabulary` uz map (line 350) |
| Challenge quiz | `DictionaryTabs.jsx` (lines 65-128) | Distractors = other rows' `.uzbek`; correctness = `opt === q.uzbek` |
| Games | `submit_game_round` | Grades against `lesson_vocabulary`/`game_content_bank` only |
| SRS review | `schedule_dictionary_review` | Self-assessed quality 0-3; no text matching |

## A. Search RPC change

**Signature: unchanged** — `search_dictionary_unified(text, integer)`. Same name/args ⇒ callers (`dictionaryBridge.searchUnified` → `SearchTab`) need no API change; additive columns only.

**Returns: add 3 columns** (after `entry_id`):
1. `alternate_translations text[]` — null for lesson_vocabulary branch (that table has no such column).
2. `usage_note text` — same.
3. `matched_on text` — `english` | `uzbek` | `alternate` (which field matched; enables UI to highlight the meaning the student searched for).

**Matching logic (dictionary branch only):**
- Add to the WHERE clause: `exists (select 1 from unnest(de.alternate_translations) a where a ilike '%' || e.pat || '%' escape '\')` plus trigram variant `public.similarity(a, e.t) > 0.3`.
- Extend the rank CASE: alternate exact match → rank 0; alternate prefix → 1; alternate trigram → 2. (Alternate matches rank equally with primary matches — the UI distinguishes them via `matched_on`.)

**Backward compatibility:** adding columns to a `RETURNS TABLE` SQL function requires `drop function` + `create` (same signature) — this is the exact pattern migration `20261018000014` already uses (including re-applying the revoke/grant trio afterwards, because the drop wipes them). Older clients ignore unknown fields; nothing else consumes the function. No separate migration for the table itself (columns already exist).

**Performance:** current corpus ≈ 400–1,500 dictionary rows; `unnest`+`ilike '%…%'` over the array is a sequential scan per query — acceptable at this size (<10 ms). Indexes: keep existing trgm GIN indexes; add `create index on dictionary_entries using gin (alternate_translations)` only if array membership queries (equality) are later needed — substring search over arrays cannot use it; document the ≈10k-row review threshold. Cap results via existing `p_limit`.

## B. Word-card rendering change

**File:** `src/features/dictionary/components/DictionaryTabs.jsx` (SearchTab result card ~lines 895-915; WordsTab rows) + `src/features/dictionary/components/shared.jsx` (add a shared `SenseList` component).

- **Primary translation:** unchanged — `entry.uzbek` in `text-lg font-semibold text-brand-700` (line 915) stays the visual head.
- **Alternates:** for each item of `entry.alternate_translations`: parse leading `pos:` prefix (Batch-2 convention, e.g. `noun: sevgi`) → render a small `Pill` with the POS + the remainder as `text-sm text-ink/60`. Unknown-format strings render verbatim (tolerant parsing).
- **POS labels:** primary POS pill unchanged (line 900); alternate POS pills only next to their sense.
- **Usage notes:** `entry.usage_note` renders once per card as muted helper text (`text-xs text-ink/45`), after the alternates — currently displayed nowhere.
- **Example-to-meaning association:** examples stay bound to the primary sense (the row's `example`/`example_uzbek`); per-alternate examples may exist inside `usage_note` as free text — do not attempt structural pairing in v1.
- **No alternates:** render exactly as today (zero visual delta — the dominant case for the current corpus).
- **Multiple same-POS alternates:** list each on its own line; no merging logic.
- **Mobile:** senses stack vertically (already the layout); tap targets unchanged.
- **Accessibility:** container gets `aria-label` combining primary + alternates; Uzbek strings get `lang="uz"`.

## C. Path-by-path consistency verdict

| Path | Verdict |
|---|---|
| Unified search | **Change required** (RPC §A + UI §B) |
| Dictionary word cards / Learn / Review display | **Change required** (§B; Learn/Review inherit the shared card) — note `get_next_dictionary_words` and `get_due_dictionary_reviews` return the entry rows; if their SELECT lists don't include the new columns, add them (same additive pattern) |
| MyVocabulary word rows | **Optional** — rows are lesson_vocabulary (no alternates); no change |
| SRS review | **Safe** — self-assessed; no translation matching |
| Vocabulary games | **Safe** — grade against lesson_vocabulary only; add a guard note: any future switch to dictionary-entry grading MUST compare primary + alternates |
| dictionary-tts | **Safe** — pronounces english only |

## D. Implementation plan (one approved engineering phase)

1. **Migration** `search_dictionary_unified` v3 (drop+create, additive columns, re-grant trio) + optional GIN index. No table DDL.
2. **RPC select-list additions** in `get_next_dictionary_words` / `get_due_dictionary_reviews` (additive columns).
3. **UI:** `SenseList` in `shared.jsx`; wire into SearchTab + WordsTab + Learn/Review cards.
4. **Tests:** RPC returns alternates on UZ-alternate query (`sevgi` → love) with `matched_on='alternate'`; primary-match results byte-identical to v2 for the existing corpus (regression snapshot); UI renders alternates/no-alternate/many-same-POS cases; Learn/Review unaffected; games untouched.
5. **Rollback:** migration is drop+create — keep v2 body in the migration history for instant revert; UI change is additive-render and reverts by redeploy. No data migration ⇒ no data rollback risk.
6. **Acceptance criteria:** (a) all four QA tests pass; (b) zero changes to existing result ordering for primary-only queries; (c) games/SRS code paths untouched (diff scope check); (d) production-types regenerated.
