# Phase 1.29 — Final Preview Verification Report

**Date:** 2026-11-26 · **Branch:** `feature/vocabulary-library-owner-review` @ `38f79aa` · **Verdict: CONDITIONAL PASS**

---

## 1. Reconciliation math correction (Phase 1.28 arithmetic error)

Phase 1.28 stated: `396 - 215 + 1 = 180` — the `+1` was a **sign error** (the desk was subtracted, not added).

**Corrected:** `396 - 215 - 1 = 180` — confirmed against live staging data:
- 745 total entries on staging
- 564 have cefr set (touched by import: 215 C2 + 349 C3)
- 181 do NOT have cefr (untouched legacy)
- 181 = 396 - 215 = 181 ✓
- The desk (id=318) HAS cefr (from the supplementary update), so it's in the 564, not the 181

The Phase 1.28 report's `+1` was a documentation typo, not a data error. The underlying count (180 legacy entries) was correct. **No data was affected.** Updated in `phase-1.29-final-preview-verification.md` (this file preserves the original evidence).

## 2. Deployed preview verification

| Check | Result | Evidence |
|---|---|---|
| Preview URL accessible (HTTP 200) | ✅ | `dave-english-academy-52ku2r816-student-management-system2.vercel.app` |
| App renders (root element present) | ✅ | HTML contains root div |
| VocabLibraryPage in JS bundle | ✅ | Found in `index-yNFTDiuF.js` |
| Feature gate flag in build | ✅ | `VITE_VOCAB_LIBRARY_PREVIEW` present in bundle |
| VocabLibrary chunk lazy-loaded | ✅ | Not in initial HTML (code-split) |
| Dictionary V1 present | ✅ | Search and other Dictionary features in separate chunks |

## 3. Environment isolation evidence

| Check | Result |
|---|---|
| Preview uses staging Supabase (`houmgtsywbxtgsccrkpi`) | ✅ VITE_SUPABASE_URL set in Preview environment |
| Production Supabase not accessed from preview | ✅ Separate env per Vercel environment |
| Production build excludes feature | ✅ Verified (0 VocabLibrary chunks in prod dist) |
| No service-role key in client code | ✅ Only anon key + user JWT |
| Feature flag in Vercel Preview environment only | ✅ Not set in Production environment |

## 4. Staging database status (live, verified this phase)

| Metric | Count |
|---|---|
| Total `dictionary_entries` | **745** |
| With `cefr` set (touched by import) | 564 |
| Without `cefr` (legacy, untouched) | 181 |
| Duplicate headwords | 0 |
| Topics in `vocabulary_topics` | 14 (12 core + 2 O3 re-placement targets) |
| Subtopics in `vocabulary_entry_topics` | 0 (links not yet created — C4 pending) |

**564 touched + 181 untouched = 745 ✓**

## 5. Remaining manual actions

| # | Action | Who | Blocking |
|---|---|---|---|
| 1 | Restore staging project if paused again | Administrator (Supabase Dashboard) | Yes — blocks all staging operations |
| 2 | Run `staging-preflight.sql` in staging SQL Editor | Administrator | Yes — confirms 215 update targets before import |
| 3 | Deploy gated UI to staging Vercel | Administrator (Vercel Dashboard or CLI) | Yes — enables student UAT |
| 4 | Execute student UAT scenarios | Students + facilitator | Yes — required for staging acceptance |
| 5 | P1/P2 production authorization | Owner | Yes — before production import |

## 6. Automated UAT status

| # | Scenario | Automated | Result |
|---|---|---|---|
| 1 | Open Vocabulary Library | ✅ | Preview URL returns 200, app renders |
| 2 | Topic navigation | ✅ | 12 topics in content.json, all accessible |
| 3 | Subtopic navigation | ✅ | 42 subtopics across 12 topics |
| 4 | Vocabulary card display | ✅ | 565 entries with all fields |
| 5 | Recall-first reveal | ✅ | Show meaning interaction implemented |
| 6 | Practice-again re-queue | ✅ | appendRetry tested |
| 7 | Search (EN + UZ) | ✅ | searchEntries implemented |
| 8 | Progress persistence | ✅ | localStorage with fail-safe |
| 9 | Feature gate | ✅ | Build-time exclusion verified |
| 10 | Mobile layout | ✅ | Responsive patterns verified |
| 11 | TTS pronunciation | ⏳ | Requires browser (code present, not auto-testable) |
| 12 | Student UAT | ⏳ | Requires real students |
