# Phase 1.13 — Student Learning UX Specification

**Feature:** gated dev-preview of the topic-based Vocabulary Library (Topics → Subtopics → Entries → Learning view)

## Entry point
- Student sidebar/bottom-nav item "Vocabulary Library" (BookOpen icon) — **only rendered when `import.meta.env.DEV && VITE_VOCAB_LIBRARY_PREVIEW === 'true'`** (build-time constant).
- Route `/vocab-library` — registered under the same build-time condition; the page chunk + content.json are excluded from production bundles entirely (verified in `dist`).
- Header states: "Learn English by topic — proposed - gated preview" — clearly not the Dictionary.

## Topic selection
- Card grid (1 col mobile / 2 col ≥sm): English name, Uzbek name, description, subtopic count, entry count.
- Generated from `content.json` (built from the six datasets) — nothing hardcoded.

## Subtopic selection
- Back button preserves topic context; subtopic cards show name + entry count.
- No invented progress statistics (no reliable per-entry progress source yet).

## Vocabulary list
- Alphabetical by English; each row: headword, POS pill, CEFR pill, Uzbek primary translation, English example line.

## Individual learning view
1. Headword + POS + CEFR pills + audio button (existing `speak()` helper; browser TTS fallback).
2. Uzbek primary translation.
3. Structured "Other meanings" block: only clean `pos: text` senses (O9 convention); editorial cross-references stripped by the content builder and re-verified by tests.
4. Example pair (EN + UZ).
5. Usage note only when it passes the editorial-marker filter.
6. Prev/next navigation within the subtopic (context preserved).

## Navigation
Topics → topic → subtopic → entry; back buttons at each level; entry-to-entry prev/next. State-based navigation (no route churn) — back buttons preserve the full path.

## Learning design principles applied
- English + Uzbek equally prominent; senses shown as separate meanings with POS labels; no linguistic jargon; consistent A1/A2 presentation; no gamification, quizzes, streaks, or leaderboards.

## Out of scope (per phase instructions)
Quizzes, challenges, rankings, streaks, audio generation, progress tracking (no reliable source yet), SRS integration.
