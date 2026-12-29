# Phase 3.2 — Final Release Isolation Check (READ-ONLY)

**Date:** 2026-12-07 · **Read-only** — no import, no deploy, no Production modification.

---

## 1. Lessons commit history — verified

| Item | Finding |
|---|---|
| Currently deployed Production deployment | `dpl_4p8dPjX2XgpYDoTxmzij7GZMGa7D` (`j07os5gc9`), target=production, Ready, created 2026-12-07 17:03:48 (+05) |
| Deployed source commit | **`c695f83`** — created 16:59:50, deployed 4 minutes later by the lessons session |
| Is `c695f83` in Production history? | **YES** — live bundle contains its marker (`hubResumePage` / "Resume at page") |
| Is `c695f83` an ancestor of the vocab release commit `a2654e4`? | **YES** (linear history: 30b0692 → 9532227 → c695f83 → bfd486a → a2654e4 → 95d8c44) |
| Live-site sanity | Rename h1 "Vocabulary" live ✓ · expansion NOT live (vocab chunk 185 KB, no "Word types") ✓ · no staging URL leak ✓ |

**Conclusion: the Lessons redesign is ALREADY DEPLOYED — it is NOT new release content.** The earlier audit's isolation FAIL is resolved: the correct release baseline is `c695f83`, not `30b0692`.

## 2. Release diff — `c695f83..a2654e4` (exactly what a Production deploy would add)

**20 files, 100% Vocabulary** (zero non-vocab `src/` files — verified):

| File | Change |
|---|---|
| `src/features/vocab-library/content.json` | 1,678-entry dataset (was 565) |
| `src/features/vocab-library/content.js` | +49 (type groups, levels, filters) |
| `src/features/vocab-library/VocabLibraryPage.jsx` | +78/−78 (word-type view, level chips) |
| `tests/vocab-content.test.mjs` | expectations 1,678/19/59 |
| `scripts/build-vocab-content.mjs` | batches 1–15, new topics |
| `docs/vocabulary-library/batch-7..15-dataset.csv` | 9 new dataset files (1,113 entries) |
| `docs/vocabulary-library/phase-3.0/3.1 reports + 5 screenshots + open-issues` | documentation |

No Lessons, Homework or Dictionary files are included. No additional Lessons changes exist between the live baseline and the release commit.

## 3. The 98 metadata merges — exact field evidence

All 98 MERGE statements (verified by parsing the import SQL) set **exactly two fields**:

```sql
update public.dictionary_entries
set cefr = '<A1|A2|B1|B2>', verification = 'verified'
where id = <existing production id> and lower(english) = '<headword>';
```

- **CEFR distribution of the 98:** A1 79 · A2 2 · B1 16 · B2 1
- English headwords: **unchanged** (the `lower(english)` guard refuses a mismatched row)
- Definitions / Uzbek translations / examples: **unchanged** — no `uzbank`/`example`/`example_uzbek` assignment appears in the merge block (verified programmatically)
- Dictionary V1 search/display: unaffected (columns it reads are untouched)
- Only approved Vocabulary metadata (difficulty level + editorial state) is added

## 4. Release checks re-run at the exact release commit `a2654e4`

| Check | Result |
|---|---|
| Production build (`vite build`) | ✓ (vocab chunk contains word-type view + full 1,678 dataset) |
| Vocabulary + full test suite | **116/117** — the single failure (`placement-engine` "mastery = 60") is pre-existing: verified failing at the deployed baseline `30b0692`, and zero placement files changed in the release range (30b0692..a2654e4 placement diff is empty; c695f83 touched only lessons files) |
| Import SQL validation | 1,015 entry inserts · 98 merges (2 fields each) · 6 topic inserts · 1,678 idempotent link inserts · wrapped in a transaction |
| Duplicate check | 1,015 inserts have zero collisions with the live 744 headwords; unique `lower(english)` + conflict-do-nothing double-guard |
| Topic-link check | 1,678 idempotent link statements cover every approved entry; `not exists` guard; unique (entry_id, topic_id) |
| Rollback readiness | Pre-import id snapshot (744 ids) + 98-row metadata snapshot captured; rollback SQL procedure documented |
| Production untouched during this check | ✓ (read-only queries, detached worktree builds, no deploys, no imports) |

## 5. Release structure recommendation

**No vocabulary-only branch is needed.** The live Production baseline is already `c695f83`, so the release diff (`c695f83..a2654e4`) is exclusively Vocabulary. The established workflow applies unchanged:

1. Run `phase-3.1-production-import.sql` on Production (Supabase SQL editor / UTF-8-safe applier) — 1,015 inserts + 98 metadata merges + topics/links
2. Run `phase-3.1-verification.sql` (expect: entries 1,759 · approved 1,678 · active topics 19 · links 1,678+565... exact expected values documented in the file)
3. Deploy via `npm run deploy:production` from `origin/release/dashboard-redesign` @ `a2654e4`
4. Live student verification (desktop + mobile)

**Release commit SHA: `a2654e4`** (branch tip `95d8c44` adds only this audit's documentation).
**Production baseline SHA: `c695f83`** (live deployment `dpl_4p8dPjX2XgpYDoTxmzij7GZMGa7D`).

**Stopped — awaiting explicit Production approval.**
