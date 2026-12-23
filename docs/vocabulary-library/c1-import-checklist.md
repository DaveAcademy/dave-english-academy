# C1 + Import Execution Checklist — Staging Project

**Staging project:** `houmgtsywbxtgsccrkpi` · **Never production** (`usqzcsoolkbuxyiiawmx`)
**Prerequisites:** Owner authorization for staging writes · SQL Editor access · O8 CLOSED (approved manifest R2)

---

## Stage 0 — Read-only preflight (MANDATORY before any write)

**File:** `docs/vocabulary-library/staging-preflight.sql`

1. Open the SQL Editor on staging project `houmgtsywbxtgsccrkpi`.
2. Run the full script. It is 100% read-only.
3. Capture the results (copy the output or screenshot).

**Expected results:**
- Section 1: confirms the staging database name
- Section 2: baseline counts (dictionary_entries, vocabulary_topics, vocabulary_entry_topics, lesson_vocabulary)
- Section 3: 215 update-target ID checks → per-record classification
- Section 4: summary counts by classification
- Section 5: insert-candidate headword collisions
- Section 6: text-match reconciliation check

**Record-level classification (applies to EACH of the 215 update targets individually):**

| Classification | Meaning | Import action |
|---|---|---|
| **MATCH** | ID exists AND English headword matches | Eligible for ID-based UPDATE after field validation |
| **TEXT_MATCH** | ID missing/wrong, but exactly one record matches by `lower(english)` | Eligible for UPDATE using the staging ID |
| **CONFLICT** | ID exists but refers to a different word | **BLOCKED** — do NOT update by that ID; do NOT fall back to text matching |
| **ID_MISSING** | No record with that ID exists | Check text matching → TEXT_MATCH or MISSING |
| **MISSING** | No record by ID and no record by text match | **BLOCKED** — treat as INSERT (C3) |
| **AMBIGUOUS** | Cannot be classified | **BLOCKED** — investigate manually |

**Per-record rule: every record is individually classified and individually approved or blocked. Aggregate match percentages are REPORTING ONLY — they never authorize or bypass an individual record's classification. A 99% match rate does not make the 1% safe to skip.**

**Review requirement:** every record classified as TEXT_MATCH, CONFLICT, or MISSING must be individually reviewed and approved by the administrator before the import proceeds. Only MATCH records can be approved in bulk.

**Evidence to capture:** preflight SQL output (full), saved as `staging-preflight-results.txt`.

---

## Stage 1 — C1 migration

**File:** `supabase/migrations/20261126000001_vocab_library_c1_topics_and_links.sql`

1. Review the file contents.
2. Execute in the SQL Editor.
3. Run `docs/vocabulary-library/c1-verification-queries.sql`.

**Expected results:**
- `vocabulary_topics` has 14 rows (12 + culture-traditions + media-arts)
- `vocabulary_entry_topics` has 0 rows
- `dictionary_entries` has `cefr`, `verification`, `related_words` columns

**Rollback:**
```sql
drop table if exists public.vocabulary_entry_topics;
drop table if exists public.vocabulary_topics;
alter table public.dictionary_entries drop column if exists cefr;
alter table public.dictionary_entries drop column if exists verification;
alter table public.dictionary_entries drop column if exists related_words;
```

**Evidence:** SQL Editor output + verification query results.

---

## Stage 2 — Content import

**Files:** `approved/approved-dataset.csv` (565 rows, SHA 80431C38791F30C9) + `c2-c3-import-sql-template.sql`

### 2a. C2 — Update existing entries
- Use the **per-record classified IDs** from Stage 0.
- MATCH records: use the confirmed ID directly.
- TEXT_MATCH records: use the staging ID from the text-match reconciliation.
- CONFLICT / MISSING / AMBIGUOUS records: **EXCLUDED from import** until individually resolved.
- Set ONLY `cefr` and `verification`. Do NOT overwrite english, uzbek, examples, or any other field.

### 2b. C3 — Insert new entries
- Generate INSERT statements from approved rows classified as new.
- `on conflict (lower(english)) do nothing` is the duplicate backstop.
- Pre-verified in Stage 0 Section 5 (collision check).

**Rollback:** restore from the pre-import snapshot captured in Stage 0 Section 2.

**Evidence:** row counts before/after, sample entries verified, classification summary.

---

## Stage 3 — O9 migrations (M1 + M2)

**Files:** `supabase/migrations/20261125000001_search_dictionary_unified_v3_alternates.sql` + `20261125000002_dictionary_rpc_alternate_columns.sql`

1. Apply M1 (search RPC v3) — drop+create, grant trio re-applied.
2. Apply M2 (learning RPCs +2 columns).
3. Run the contract checks: alternate search, `matched_on`, Learn/Review columns.

**Rollback:** re-run the pre-O9 RPC definitions (preserved in the git history and `20261018000014`).

---

## Stage 4 — Student UAT

Run the 10 UAT scenarios in `staging-verification-procedure.md` Step 8.

---

## Stage 5 — Production (separate authorization required)

After staging acceptance: repeat Stages 1–3 on production `usqzcsoolkbuxyiiawmx` + deploy the UI with the feature flag enabled. Requires **separate explicit owner authorization**.

---

## Unique index reference

The unique index on `dictionary_entries` is `lower(english)`:
- **Case-insensitive:** 'hello' and 'Hello' are the same key
- **NOT whitespace-trimmed:** ' hello' and 'hello' are DIFFERENT keys
- **NOT Unicode-normalized:** NFC and NFD forms are DIFFERENT keys

The preflight text matching uses `lower(de.english) = lower(expected)` — matching the index semantics for case but NOT for whitespace or Unicode. The preflight must be run to confirm that no whitespace or Unicode variants exist in the staging data before relying on text matching.
