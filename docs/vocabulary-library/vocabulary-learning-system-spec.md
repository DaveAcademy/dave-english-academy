# Vocabulary Learning System Spec — Consolidated

**Date:** 2026-11-25 · **Consolidates:** UX spec (1.13), learning algorithm spec (1.15), integration reports.

## Student journey
```
Vocabulary Library home
  ├─ Today's study session (due reviews + new words, 10 cards, recall-first)
  ├─ Search (English/Uzbek)
  └─ Topics (12) → Subtopics (42) → Vocabulary list → Learning view
```

## Data flow
| Stage | Source | Gate |
|---|---|---|
| Authoring | 6 batch CSVs (proposed) | editorial review |
| Content build | `scripts/build-vocab-content.mjs` → `content.json` | validation fail-closed |
| Learning state | `progress.js` (pure) + `progressStore.js` (per-device) | — |
| Production | C1 migration + RPC loader (staged design) | O8 + O9 + P1/P2 |

## Components
| File | Role |
|---|---|
| `content.json` / `content.js` | 565 entries, 12 topics, 42 subtopics, learningOrder |
| `progress.js` | states (new/learning/review/mastered/lapsed), intervals [0,1,3,7,14,30]d, session queue, summary |
| `progressStore.js` | localStorage adapter (corrupt-safe, per-device) |
| `VocabLibraryPage.jsx` | gated UI: home, topics, subtopics, list, detail, session, search |
| `scripts/preview-corrections.mjs` | deterministic correction preview (31 Phase 1.11 candidates) |
| `scripts/build-approved-dataset.mjs` | decision-driven approved dataset + manifest (O8 execution) |

## Deferred to authorization
- DB persistence swap (`progressStore` → RPC) — design ready
- Topics/subtopics taxonomy tables — C1
- Student enablement (nav/route in production builds) — P1/P2 + deployment
- Audio assets — pilot plan
