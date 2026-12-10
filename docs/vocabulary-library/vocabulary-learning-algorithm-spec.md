# Vocabulary Learning System Spec (Phase 1.15)

**Date:** 2026-11-25 · **Status: implemented (local/dev) — DB persistence and student enablement gated**

## Architecture
```
content.json (proposed, generated)     progress (per-device localStorage)
        ↓                                      ↓
VocabLibraryPage.jsx  ←──── progress.js (pure logic: states, scheduler, queue)
        ↓                                      ↓
  Topics → Subtopics → List → Learning view → Study session
```
- **No parallel system:** reuses Dictionary V1's `speak()` helpers, Pill/card conventions, and (post-C1) the `student_dictionary_words`-style SRS shape.
- **Separation:** `progress.js` is pure logic (node-testable); `progressStore.js` is the only storage-aware file (swappable for an authenticated RPC at integration).

## Learning-state model (Workstream E)
| State | Meaning | Transition |
|---|---|---|
| new | in library, never studied | first "I remembered" → learning |
| learning | 1 correct recall | streak 2 → review |
| review | 2+ correct, intervals growing | streak 4 → mastered |
| mastered | 4+ consecutive correct | a later lapse → lapsed (relearning) |
| lapsed | forgotten after learning | correct → learning (recovered) |

**Honesty rule:** one correct answer never marks mastered (MASTER_STREAK=4, test-asserted).

## Review scheduler (Workstream F)
Intervals by consecutive-correct streak: **[0, 1, 3, 7, 14, 30] days** (index = min(streak, 5)). Wrong answer → lapsed, streak 0, due immediately (same session). Overdue words simply stay due (no punishment). Transparent — the whole algorithm is 30 lines in `progress.js`.

## Study session (Workstream G)
- Queue: due reviews first (most overdue), capped at 70% so new words keep entering; new words in `learningOrder`; overflow reviews fill only when no new words remain (test-asserted).
- Card: English + audio + "Recall the Uzbek meaning" → **Show meaning** → self-grade **Practice again / I remembered** (self-graded = no ambiguous marking; alternative translations shown before grading).
- Cap 10 cards/session; end summary (remembered vs practice-again); progress saved per grade (stopping early loses nothing).
- Progress summary on the library home: Learning / Review / Mastered / Due counts + "saved on this device only" disclosure.

## Search (Workstream I)
Client-side over the 565 entries: exact EN (rank 0) → EN prefix (1) → UZ prefix/contains (2) → EN contains (3); top 20. Justified: 565 words need lookup; no server round-trip required for a local fixture.

## Audio (Workstream H)
Existing `speak()` helper + `showSpeechFallback()` reused — no modification to Dictionary V1. Limitations (device-dependent TTS quality/voices) disclosed; stored-audio architecture remains the Phase 3 audio-pilot plan.

## Access boundary (unchanged)
Dev-only flag (`DEV && VITE_VOCAB_LIBRARY_PREVIEW=true`); production `dist` excludes the feature (verified); progress is per-device localStorage — nothing uploaded, nothing shared between students.

## Integration readiness (Workstream J)
When C1 is authorized: `progressStore.js` swaps to an authenticated RPC writing the same record shape into a per-student table (RLS: `is_own_student`); `content.json` swaps to the DB-backed loader; the learning-order field migrates into the taxonomy tables. Scheduler logic (progress.js) is unchanged — it is environment-independent.
