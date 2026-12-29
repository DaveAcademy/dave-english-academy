# Phase 1.14 — Learning Method Review

**Date:** 2026-11-25 · **Verdict:** the pre-Phase-1.14 view was passive reading; the implemented recall-first reveal makes it actual vocabulary learning.

## Evaluation (against the phase's questions)
| Question | Pre-1.14 | Post-1.14 |
|---|---|---|
| English-first or Uzbek-first? | Both shown at once — no recall | **English-first**: headword + English example visible; Uzbek revealed on demand |
| Examples visible at the right time? | EN example visible; UZ example revealed with everything else | EN example visible pre-reveal (context for recall); UZ example revealed with the meaning |
| Translations reveal too much too soon? | Yes — meaning, senses, and notes all immediate | **Fixed**: reveal interaction; senses/notes only post-reveal |
| Can students recall before revealing? | No | **Yes** — the reveal button exists precisely for this |
| Revisiting words practical? | Prev/next existed but revealed everything | Prev/next **resets reveal** — each word is a fresh recall attempt |
| Multiple senses understandable? | take showed none (stripped editorial note) | **Fixed**: clean polysemy overrides (take ×3, make ×2, home, so) |

## Why this is the simplest effective workflow
The phase explicitly warns against automatic active-recall features. The implemented reveal is the minimum intervention that converts passive reading into recall practice: one tap, no scoring, no state stored, no gamification. It reuses the exact interaction pattern the existing Dictionary Learn cards already established (`showUzbek` in `Dictionary.jsx`), so students see one consistent convention across both surfaces.

## Deliberately not implemented
Spaced-repetition scheduling (SRS territory — Dictionary V1 owns it), flashcard decks, session scoring, streaks. These would duplicate SRS or add gamification the phase excludes.

## Evidence
- Reveal interaction: `VocabLibraryPage.jsx` EntryDetail (`revealed` state, "Show meaning" button, reset on prev/next).
- Test: `tests/vocab-content.test.mjs` asserts `Show meaning` + `setRevealed(false); onOpen(` (reveal reset) in the page source.
