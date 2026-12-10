# Phase 1.14 — Usability Audit

**Date:** 2026-11-25 · **Method:** code-level walkthrough of the four student tasks (Tasks A–E) against `VocabLibraryPage.jsx` + `content.json` + fresh test/build evidence. Mobile perspective: 375px single-column layouts, existing tap-target and break-words patterns.

## Task A — Find vocabulary about food
- Path: Topics → "Food & Drink" (Ovqat va ichimliklar) → subtopic → word. **4 taps** to a word.
- **Finding U1 (P1, fixed):** subtopic names were English-only slug text ("fruit vegetables", "renting", "problem solving") — beginners navigate by Uzbek. **Fixed:** all 42 subtopics now carry Uzbek names (e.g. Meva-sabzavotlar, Ijara, Muammo yechish), shown under the English name.
- **Finding U2 (P1, fixed):** topic descriptions were English-only. **Fixed:** Uzbek descriptions added for all 12 topics.

## Task B — Learn an unfamiliar word
- Detail view showed English + Uzbek + example + senses all at once — **no recall opportunity**.
- **Finding U3 (P1, fixed):** recall-first reveal implemented — English headword + English example visible; Uzbek translation, other meanings, Uzbek example, and usage note appear after "Show meaning". Mirrors the existing Dictionary Learn-card convention. Prev/next resets the reveal (study flow).
- Audio available from the start (pronunciation practice before meaning reveal) ✓.

## Task C — Study 10–15 words
- Prev/next navigation exists ✓; reveal resets on word change ✓ (U3).
- **Finding U4 (P2, fixed):** prev/next tap targets were `py-2` — enlarged to `py-2.5`.
- No other friction: list → detail → next is 1 tap per word.

## Task D — Multiple meanings (take, make, look, see, so, home)
- **Finding U5 (P1, fixed):** `take` — the library's most polysemous verb — showed **no** alternate meanings (its dataset note was editorial and stripped by the safety filter). Polysemy overrides added for take (3 senses: dori ichmoq, suratga olmoq, olib ketmoq), make (2), home, so — all clean student-facing text, no editorial refs (test-asserted).
- see/look contrast already present ✓; right/get not in the library (get is a Batch 7 candidate).
- Senses render as separate labelled meanings, never merged into the primary translation ✓.

## Task E — Phone (375px)
- Single-column grids ✓; tap targets ≥44px on primary actions; prev/next enlarged (U4).
- Long translations: `break-words` on every text node ✓.
- Text sizes: xs on secondary metadata only.
- **Finding U6 (P2):** sentence-opening variety could improve ("The" starts 95 examples) — deferred to content authoring guidelines, not a UI defect.
- Accessibility: semantic buttons throughout, aria-labels on audio + sense blocks, `lang="uz"` on Uzbek text (screen-reader pronunciation), keyboard-native buttons, reduced-motion safe (color transitions only).

## 6. Performance
- content.json ≈ 565 entries loaded once via static import; per-subtopic rendering (max ~24 rows) — no virtualization needed at this scale.
- Production build: **0 gated artifacts** (verified after every change this phase).

## Verdict
5 findings: 4 P1 fixed (U1–U3, U5), 1 P2 fixed (U4). No P0. The remaining experience is appropriate for beginner Uzbek learners on mobile.
