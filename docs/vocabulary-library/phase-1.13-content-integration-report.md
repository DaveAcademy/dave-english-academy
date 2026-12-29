# Phase 1.13 — Content Integration Report

**Date:** 2026-11-25 · **Branch:** `feature/vocabulary-library-owner-review` @ `38f79aa`

## Content pipeline
```
6 batch CSVs (PROPOSED, untouched)
  → scripts/build-vocab-content.mjs (validates + sanitizes + structures)
  → src/features/vocab-library/content.json (565 entries, 12 topics, 42 subtopics)
  → src/features/vocab-library/content.js (loader/selectors)
  → VocabLibraryPage.jsx (gated UI)
```

## Integration decisions
1. **Local fixture, not a database.** The 565 proposed entries are not in any Supabase project. The dev preview reads a generated JSON module — proposed content physically cannot leak through production queries because it exists nowhere but the bundle (excluded from production builds — verified).
2. **Stable IDs:** every entry carries its batch reference (`B1/B1-023` format); Batch 6 uses the same schema — no special-casing.
3. **Multiple senses:** parsed from the `pos: text` convention; cross-reference parentheticals and editorial markers stripped by `sanitizeSenseText`; leakage = 0 (test-asserted).
4. **O9 compatibility:** the loader preserves sense structure; when M1/M2 land and real DB rows arrive, the same SenseList/senses shape applies — no data-model conflict.
5. **Dictionary V1:** untouched — no shared files modified; the gated route is additive.

## Batch 6 representation
Batch 6 flows through the identical pipeline (batch-6-dataset.csv is input #6 to the builder). Zero special-case logic — verified by the content test (all 12 topics, 45 Batch 6 entries present, e.g. go/come/take under daily-life; question words under education-school).

## Smallest safe change (documented, not executed)
For production: the C1 migration (topics + entry_topics tables + dictionary_entries.cefr/verification columns per Phase 3 Deliverable 8) plus a content sync — the UI then swaps content.json for the RPC-backed loader. No schema change was made in this phase.
