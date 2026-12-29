# Phase 1.25 — Desk Collision Review

**Date:** 2026-11-26 · **Entry:** `desk` (B1-069 / B6 furniture subtopic)

## Findings

| Field | Staging (id=318) | Approved (B6) | Compatible? |
|---|---|---|---|
| English | desk | desk | ✅ same |
| Uzbek | parta/stol | parta | ✅ parta is primary; stol is contextual synonym |
| POS | noun | noun | ✅ |
| Difficulty | beginner | A2 | ✅ |
| Example | Put your book on the desk. | I do my homework at my desk. | ✅ both valid contexts |

**Assessment:** **Category A — semantically equivalent and safe to reuse.**

The staging record (id=318) already contains the correct English headword and a compatible Uzbek translation. The approved entry's `parta` is a simplification of `parta/stol` (both are correct Uzbek words for desk). The example sentences describe different but complementary usage contexts.

## Import strategy
1. **Do NOT insert** a duplicate — the `on conflict (lower(english)) do nothing` clause correctly prevents this.
2. **DO update** the staging record (id=318) with `cefr='A2'` and `verification='verified'` — this requires a **supplementary UPDATE** because the desk entry is classified as an INSERT (no production entry_id) in the approved dataset.
3. The approved uzbek `parta` should NOT overwrite the staging `parta/stol` (the latter is more complete).

## Recommended supplementary SQL
```sql
update public.dictionary_entries
set cefr = 'A2', verification = 'verified'
where id = 318;  -- desk
```

## Verification
```sql
select id, english, uzbek, cefr, verification
from public.dictionary_entries where lower(english) = 'desk';
-- expect: id=318, cefr='A2', verification='verified'
```
