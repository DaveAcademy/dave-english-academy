# Import Preparation (Phase 6) — Dry-Run Plan & Candidates

**Date:** 2026-11-25 · **Status: PREPARED, NOT EXECUTED — everything below awaits O8 (content) and P1/P2 (production authorization)**

## Import candidate file
`import-candidates.csv` — **516 rows** = 512 recommended-Approve + 4 recommended-Amend (amendment values already applied in the candidate). 4 Needs-Owner-Review rows excluded. Every row tagged `CANDIDATE - PENDING O8`. SHA-256 (first 16): `E04E19DFCC5893D7`.

## Dry-run verification plan (read-only, run before any write)
```sql
-- 1. Every candidate entry_id must exist (reused rows)
--    source: import-candidates.csv column entry_id (196 non-null)
-- 2. New-row dedup check (320 rows with blank entry_id)
--    none of these lower(english) values may exist:
select lower(english) from public.dictionary_entries
where lower(english) in (/* paste 320 headwords */);
-- 3. Expected write volumes (see manifest below)
```
Additional pre-checks: topics table exists (C1 DDL) before `vocabulary_entry_topics` inserts; `cefr`/`verification` columns exist before C2 updates.

## Expected affected row counts (from the 516 candidates)
| Operation | Rows |
|---|---|
| C2 — UPDATE existing `dictionary_entries` (reuse rows: cefr, verification, related_words, sense-adds) | 196 |
| C3 — INSERT new `dictionary_entries` (new 239 + lesson-adopted 85, minus 8 O3 rows counted once) | 316* |
| C4 — INSERT `vocabulary_entry_topics` | 516 primary + approved secondaries |
| C6 — separate lesson-vocabulary corrections | 0 (separate approval) |

*Exact C3 count reconciles at import time against live `lower(english)` (the 182-word lesson/dictionary overlap and 516-candidate dedup are re-verified in the dry-run).

## Rollback plan (summary — full detail in `import-runbook.md` §E)
- C1: drop created tables/columns (single DDL migration).
- C2: restore prior values from the pre-import snapshot (`id, cefr, verification, related_words, alternate_translations, usage_note` exported before C2).
- C3: DELETE by `returning id` list captured during insert.
- C4: DELETE links by execution_id.
- Staging rehearsal mandatory before production.

## Post-import verification queries
```sql
select count(*) from public.dictionary_entries;                       -- expect pre-count + ~316
select count(*) from public.vocabulary_topics;                       -- expect 12 + subtopics
select count(*) from public.vocabulary_entry_topics where is_primary; -- expect 516
select english, alternate_translations from public.dictionary_entries
 where english = 'love';                                              -- expect sense-add SA-1
```

## Dependencies still outstanding
1. **O8** — owner content approval (decision sheet pending).
2. **O9 acceptance** — migrations written + contract-tested; live staging verification pending (needs DB access to the test project).
3. **P1/P2** — explicit production authorization (Phase 7 gate).
