# O9 Acceptance Report — Alternate-Translation Support

**Date:** 2026-11-25 · **Branch:** `feature/vocabulary-library-owner-review` · **Status: CODE COMPLETE — DB application and staging verification pending (no production changes)**

## Files changed / created
| File | Change |
|---|---|
| `supabase/migrations/20261125000001_search_dictionary_unified_v3_alternates.sql` | NEW — search RPC v3: +3 return columns (`alternate_translations[]`, `usage_note`, `matched_on`), alternates searched via `unnest` (exact/prefix/trigram ranks), grant trio re-applied, same signature |
| `supabase/migrations/20261125000002_dictionary_rpc_alternate_columns.sql` | NEW — `get_next_dictionary_words` + `get_due_dictionary_reviews`: +2 additive nullable columns each (NULL for lesson-sourced rows); signatures unchanged; introspected from production definitions before rewriting (verbatim bodies preserved except additive columns) |
| `src/features/dictionary/components/senseLabel.js` | NEW — pure parsing helpers (`parseSense`, `sensesOf`, `hasSenseData`); React-free by design for testability |
| `src/features/dictionary/components/shared.jsx` | +`SenseList` component (renders nothing without data → zero visual delta on current corpus) |
| `src/features/dictionary/components/DictionaryTabs.jsx` | SearchTab result card renders `<SenseList>` |
| `src/features/dictionary/pages/Dictionary.jsx` | Learn card + Review answer render `<SenseList>` |
| `tests/o9-alternates.test.mjs` | NEW — 33 contract checks (migration content, grants, no-DROP/no-DELETE, parser behavior, UI wiring) |

## Tests executed
| Suite | Result |
|---|---|
| `tests/o9-alternates.test.mjs` (new) | **PASS** — all 33 checks |
| `tests/dictionary-p0.test.mjs` (regression) | **PASS** |
| `tests/business-logic.test.mjs` (regression) | **PASS** |
| `npm run build` (vite + PWA) | **PASS** — dist generated, 164 precache entries |

## Safety verification (per brief §3)
- Primary translations: unchanged columns, unchanged ranking order for primary matches (`order by s.rnk, s.english` preserved).
- SRS/favorites/games/grading: **no files touched** beyond the three UI render insertions; `submit_game_round`, `schedule_dictionary_review`, favorites RPCs not modified.
- No `drop table`, no RLS policy changes, no DELETEs in either migration (asserted by tests).
- `matched_on` distinguishes english/uzbek/alternate; UI parses the Batch-2 `pos:` convention tolerantly (unknown prefixes render verbatim).

## Known limitations
1. **Migrations not yet applied anywhere** — the test Supabase project has no database password in this environment (only GoTrue credentials), so live-RPC verification must run where DB access exists (staging session or via dashboard SQL editor). Migration SQL is ready and contract-tested.
2. `production-types.ts` regeneration requires applying M1/M2 first (documented post-migration step).
3. SenseList shows alternates only for `dictionary_entries`-sourced rows (by design — lesson vocabulary has no alternates column).
4. Per-alternate example sentences are not structurally paired (v1 renders them inside `usage_note` free text).

## Rollback
- DB: recreate v2 RPC bodies (kept verbatim in migration history `20261018000014` and this report's introspection); M2 is drop-column-free (create-or-replace) — reverting = re-run previous definitions. No DML anywhere.
- App: redeploy previous build (SenseList renders null without the new columns — safe with or without M1/M2 applied, in either order).

## Acceptance criteria status
| Criterion | Status |
|---|---|
| Alternates searchable (exact/prefix/trigram) | PASS (contract) / PENDING live-RPC verification |
| `matched_on` distinguishes meaning source | PASS (contract) |
| Primary display unchanged when no alternates | PASS (renders null) |
| POS-prefixed alternates parsed | PASS |
| SRS/games/favorites untouched | PASS (no files touched; regression suites pass) |
| Build + existing tests | PASS |
| Live staging verification | PENDING — next session with DB access |
