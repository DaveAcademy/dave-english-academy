# Phase 1.14 — Implemented Improvements

**Date:** 2026-11-25 · **All changes on `feature/vocabulary-library-owner-review`; production unaffected.**

## IMP-1 (P1) — Recall-first meaning reveal
- **Was:** entry detail showed English + Uzbek + senses + notes simultaneously (passive reading).
- **Now:** English headword + English example visible; "Show meaning" reveals the Uzbek translation, additional senses, Uzbek example, and usage note. Prev/next resets the reveal so each word is a fresh recall attempt.
- **Files:** `src/features/vocab-library/VocabLibraryPage.jsx`.
- **Evidence:** test asserts `Show meaning` + reveal-reset in the page source; manual walkthrough of Tasks B/C/D.

## IMP-2 (P1) — Uzbek subtopic names
- **Was:** 42 subtopics showed English slug text only.
- **Now:** every subtopic shows its Uzbek name under the English name (e.g. "fruit vegetables" / "Meva-sabzavotlar").
- **Files:** `scripts/build-vocab-content.mjs` (SUBTOPIC_UZ map), content.json, VocabLibraryPage subtopic cards.

## IMP-3 (P1) — Uzbek topic descriptions
- **Was:** 12 topics had English-only descriptions.
- **Now:** each topic card shows the Uzbek description under the English one.
- **Files:** build script TOPIC_META (`description_uz` × 12), content.json, topic view.

## IMP-4 (P1) — Polysemy overrides for high-value multi-sense words
- **Was:** `take` showed no additional meanings (editorial note stripped); `make` similar.
- **Now:** clean student-facing senses: take → dori ichmoq / suratga olmoq / olib ketmoq; make → qilmoq / reja tuzmoq; home → uy distinction; so → juda (degree). No editorial references.
- **Files:** build script `SENSE_OVERRIDES` (keyed by stable id), content.json.

## IMP-5 (P1) — Display-time punctuation restoration
- **Was:** 25 examples carried the `" - "` CSV-workaround ("Iltimos - eshikni yoping.").
- **Now:** `normalizePunctuation()` in the builder renders natural commas ("Iltimos, eshikni yoping.") in the learning view. **Source datasets remain byte-identical** (raw-byte hashes re-verified) — this is a display transform mirroring the pending Phase 1.11 P1 corrections; if the owner rejects those corrections, the builder line is reverted.
- **Evidence:** content test asserts zero `" - "` remaining in all 1,040 examples (520 EN + 520 UZ).

## IMP-6 (P2) — Larger prev/next tap targets
- `py-2` → `py-2.5` on the entry-navigation buttons.

## Verification
- `node --test tests/*.test.mjs` → **102 pass / 0 fail**
- `npm run build` → PASS
- Production `dist`: 0 gated-feature chunks/strings (re-verified after every change)
- Datasets: raw-byte hashes match Phase 9 audited revision
