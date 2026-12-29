# Staging Reconciliation Guide — Per-Record Matching

**When needed:** the preflight classifies any update target as TEXT_MATCH, CONFLICT, ID_MISSING, MISSING, or AMBIGUOUS.

## Matching classifications (per-record, never aggregate)

| Classification | Condition | Import behaviour |
|---|---|---|
| **ID_MATCH** | ID exists AND `lower(actual.english) = lower(expected.english)` | UPDATE by ID (cefr + verification only) |
| **TEXT_MATCH** | ID missing/wrong, but exactly one record has `lower(english) = lower(expected)` | UPDATE by the staging ID (cefr + verification only) |
| **CONFLICT** | ID exists but `lower(actual.english) ≠ lower(expected.english)` | **BLOCKED** — do NOT update; do NOT fall back to text matching |
| **ID_MISSING** | No record with that ID | Check text matching → TEXT_MATCH or MISSING |
| **MISSING** | No record by ID and no record by text match | **BLOCKED** — treat as INSERT (C3) |
| **AMBIGUOUS** | Multiple text-match candidates | **BLOCKED** — impossible with the unique index, but defensive |

## Key rules

1. **Never update a record solely because its numeric ID matches.** The ID must be verified against the expected English headword.
2. **Never silently fall back** from a CONFLICT to text matching. A CONFLICT means the ID points to a different word — updating it would corrupt the wrong record.
3. **Text matching must use the same normalization as the unique index:** `lower(english)` — case-insensitive, NOT whitespace-trimmed, NOT Unicode-normalized.
4. **Update only cefr and verification.** English, Uzbek, examples, audio, senses, and student data are never touched by the import.

## Reconciliation process (for TEXT_MATCH records)

1. From the preflight results, extract the `staging_id` for each TEXT_MATCH record.
2. Verify the staging record's English headword matches the expected headword exactly (case-insensitive).
3. Use the staging ID in the C2 UPDATE statement.
4. Record the mapping (production_id → staging_id) in the reconciliation log.
