# Phase 4.0 Stage 3 — PracticePage UI: Delivery Report

**Branch:** `feature/vocab-practice` (worktree `s2-wt`) · **Status:** Stage 3 complete — STOPPED before Stage 4/Production.

---

## 1. Delivered

| File | Contents |
|---|---|
| `src/features/vocab-library/PracticePage.jsx` | **new** — practice picker (4 mode cards + accuracy pills + level chips), session runner (one exercise per screen, instant feedback banners, skip, listening auto-play with TTS fallback), completion summary with per-mode results, honest offline notice |
| `src/features/vocab-library/practiceSession.js` | **new** — pure session logic: weak-first selection (accuracy <50% after ≥2 attempts), level filter, mode cycling, per-mode summary aggregation |
| `src/features/vocab-library/VocabLibraryPage.jsx` | modified — third home toggle (**Topics · Word types · Practice**) + `practice` route into PracticePage |
| `supabase/migrations/20261209000001_vocabulary_practice_table.sql` | **renamed** from 20261210000001 (no future-date; docs updated) |
| `tests/practice-session.test.mjs` | **new** — 7 session-logic tests |
| `docs/vocabulary-library/screenshots-phase-4.0-stage3/` | 4 screenshots (picker, session, feedback, summary) |

Untouched: `vocabulary_progress`, SRS logic, Dictionary V1, other modules. **Production untouched** — all work and verification on the local staging build.

## 2. Test results

- Generator suite: 49/49 · Session-logic suite: **7/7** · Store suite: 11/11
- Full regression: **183/184** (1 = pre-existing placement-engine failure)
- Production build: ✓

## 3. Live interaction verification (CDP, real login, staging build)

**Desktop 11/11** — home toggle ✓ · 4 mode cards ✓ · per-mode accuracy pills ✓ · session runner progress ✓ · typed answer + instant feedback ✓ · correct answer revealed ✓ · session completion + per-mode summary ✓ · device-cache persistence ✓ · zero exceptions ✓

**Mobile (390×844): 11/11** — same flow at phone viewport, no overflow.

**Bugs found and fixed during verification:** `useMemo` used after early returns (Rules-of-Hooks violation → "Something went wrong" boundary) — replaced with plain computation; feedback was unmounting instantly because the parent advanced `idx` on grade — split into `gradeAndRecord` (on grade) and `advance` (on Next click).

## 4. Notes

- Preview verification ran against the local staging-baked build; Vercel previews remain SSO-protected.
- The `useMemo` removal means exercise generation is recomputed per render — deterministic and cheap (pure functions), no correctness impact.
- Practice results persist to `vocabulary_practice` (staging) via the verified RLS-locked path; offline writes stay in the device cache and catch up on the next hydration.

**Stopped — Stage 4 (staging review consolidation / Production gate) awaits approval.**
