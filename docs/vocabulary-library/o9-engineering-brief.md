# O9 Engineering Brief — Alternate-Translation Support (file-level plan)

**Status:** DESIGN ONLY · **Date:** 2026-11-24 · **Source spec:** `o9-implementation-spec.md` · **Gates:** requires owner approval before any code change

## 1. Repository conventions verified

| Convention | Evidence |
|---|---|
| Migration naming | `supabase/migrations/<YYYYMMDDHHMMSS>_<name>.sql` (e.g. `20261018000014_dictionary_p0_search_saved.sql`); production-reconciliations use `PROD_RECONCILED_` prefix |
| Migration discipline | drop+create re-applies grants (pattern in `20261018000014:150-152`); ledger per `docs/migration-ledger-and-rls-repair-plan.md` |
| Tests | plain `.mjs` test files in `tests/` (e.g. `tests/dictionary-p0.test.mjs` — extend this) |
| Deploy | `scripts/deploy-production.sh` (Windows launcher `deploy-production.cjs`) — gated |
| Types | `supabase/production-types.ts` regenerated after DDL (currently stale — regenerate in same PR) |

## 2. Exact file changes

| # | File | Change |
|---|---|---|
| M1 | `supabase/migrations/<ts>_search_dictionary_unified_v3_alternates.sql` | drop+create `search_dictionary_unified(text,integer)`: add 3 return columns `alternate_translations text[]`, `usage_note text`, `matched_on text`; extend dictionary-branch WHERE + rank CASE with `unnest(alternate_translations)` ilike/trigram; re-apply revoke/grant trio; keep lesson branch returning nulls and `matched_on` from its existing fields |
| M2 | `supabase/migrations/<ts>_dictionary_rpc_alternate_columns.sql` | `get_next_dictionary_words` + `get_due_dictionary_reviews`: add `alternate_translations`, `usage_note` to return tables (additive; verify current bodies first — read-only introspection, pattern of `0116` reconstruction) |
| F1 | `src/features/dictionary/components/shared.jsx` | new `SenseList({ entry })` component: primary uzbek unchanged; parses `pos:` prefixes; renders alternates `text-sm text-ink/60` with POS `Pill`; renders `usage_note` muted; `aria-label` with all senses; `lang="uz"` on Uzbek strings |
| F2 | `src/features/dictionary/components/DictionaryTabs.jsx` | SearchTab result card (~line 900-915): render `<SenseList>` replacing the single-uzbek block; WordsTab rows: same for entry-sourced rows |
| F3 | `src/features/dictionary/pages/Dictionary.jsx` | Learn/Review tabs (lines 80-85, 96+) render via shared card → inherit SenseList; no logic change |
| F4 | `src/features/dictionary/api/dictionaryBridge.js` | no signature change — RPC results pass through; only JSDoc updates |
| F5 | `tests/dictionary-p0.test.mjs` | extend: alternates search cases + no-regression snapshot (see §4) |
| — | `supabase/production-types.ts` | regenerate (npx supabase gen types) in the same PR |

## 3. Safeguards → implementation mapping

1. Preserve primary translations → SenseList keeps `uzbek` as the visual head; alternates render below.
2. Alternates distinct → separate DOM block + muted styling + POS pill.
3. POS distinctions → primary POS pill unchanged; `pos:` prefix parsed per alternate.
4. Example→meaning association → examples stay bound to the row's primary sense; per-sense examples only via `usage_note` free text (v1; structural pairing deferred).
5. Search matches alternates → RPC WHERE/rank extension (M1).
6. No silent primary replacement → alternates are additive columns; no UPDATE path in this phase.
7. Shared Uzbek headwords (park/garden, account/bill, class/lesson, science/subject, study/read, smart/clever, idea/opinion, sure/of course) → sense notes carried in `sense_info`/`usage_note`; UI renders them; **do not** auto-pick the "intended" meaning — the entry's own example disambiguates.
8. SRS/grading unchanged → no changes to `schedule_dictionary_review`, `submit_game_round`, game RPCs (verified: games grade vs `lesson_vocabulary` only).
9. Backward compatibility → same function signature; additive columns; old clients ignore new fields.

## 4. Test plan (`tests/dictionary-p0.test.mjs` extensions)

1. `search_dictionary_unified('sevgi')` returns the `love` row with `matched_on='alternate'` (needs a test fixture entry with alternate `noun: sevgi` — use the phase-4 test project, not production).
2. Regression: for 20 sampled queries, v2 and v3 return identical (id, english, uzbek, rank order) for primary-only matches.
3. `matched_on='english'|'uzbek'` correctness on exact/prefix cases.
4. Lesson-branch rows return null alternates and never crash rendering.
5. UI unit smoke: SenseList renders 0/1/3 alternates + same-POS cases + parses malformed alternate gracefully.
6. Games/SRS untouched: assert `submit_game_round` and `schedule_dictionary_review` definitions unchanged (hash check in test).

## 5. Deployment & rollback sequence

1. Owner approval of this brief → engineering phase (one PR: M1+M2+F1-F5+types+tests).
2. Apply M1/M2 via ledger process (staging/test project first: `houmgtsywbxtgsccrkpi`).
3. Deploy UI; verify on staging.
4. Production migration → production deploy (runbook §B, `import-runbook.md`).
5. **Rollback:** DB — recreate v2 body (kept verbatim in migration history); UI — redeploy previous build; both independent; no data rollback needed (no DML).
6. **O9 acceptance:** all §4 tests pass; zero primary-match ordering regressions; games/SRS untouched; types regenerated; owner sign-off → O9 closes → sense-adds (SA-1..SA-10) become visible → library import unblocked.
