# Phase 1.13 — QA Report

**Date:** 2026-11-25 · **Suite: 101 pass / 0 fail (7 files) · Build: PASS**

## New tests (`tests/vocab-content.test.mjs`, 3 tests)
1. **Content integrity:** 565 entries, 12 topics, 42 subtopics, every topic has EN+UZ metadata, every subtopic back-references its topic, no duplicate headwords, required learning fields present, **zero editorial leakage** in notes and senses.
2. **Access boundary:** build-time gate present in App.jsx + PortalNav; route registered conditionally; page documented as proposed-content preview.
3. **Editorial deep-check:** risky entries (look, gate, dream, marriage, tip) sampled — no imperative forms, no Cyrillic, no correction markers in the learning view; dream shows verb primary + tush/orzu senses with cross-refs stripped.

## Regression
- Full suite: 101 pass / 0 fail (all prior suites intact).
- Build: PASS (164 precache entries).

## Production exclusion (verified, not assumed)
- `dist` contains **no** VocabLibraryPage chunk, **no** content.json, **no** flag/route strings.
- The only "vocab" chunks in dist are pre-existing Dictionary V1 files (MyVocabulary, Vocabulary, VocabularyQuiz) — untouched.

## Manual/structural verification
- Navigation: topics → topic → subtopic → entry → prev/next (state-based; context preserved by design — no route loss possible without a page reload).
- Mobile: single-column layouts, min-height tap targets, `break-words` on all long strings; desktop: 2-col grids.
- Missing optional fields: entry.detail renders nulls as absent blocks (SenseList returns null without data — test-asserted pattern).
- Long translations: `break-words` on every text node (pattern-verified).
- Empty states: "Entry not found." fallback for unknown ids.

## Defects found and fixed during this phase
1. Content builder field-name mismatch (`example_uzbek` vs `example_uz`) — fixed.
2. Editorial cross-references leaked into 3+ senses (B1-082 house, B2-095 garlic, B3-053 stairs) — `sanitizeSenseText` added; leakage now test-asserted at 0.
