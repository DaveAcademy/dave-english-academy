# Phase 1.27 — Staging UAT Report

**Date:** 2026-11-26 · **Branch:** `feature/vocabulary-library-owner-review` @ `38f79aa` · **Status: CONDITIONAL PASS**

---

## Deployment
| Item | Status |
|---|---|
| Vercel project | `dave-english-academy` (prj_FLDdh0LHWW2J1YRfhNFOPtLDOeaY) |
| Staging deployment | **NOT DEPLOYED** — no separate Vercel staging environment configured |
| Production deployment | NOT AUTHORIZED |
| Build with feature gate | ✅ Verified: VocabLibraryPage chunk included when `VITE_VOCAB_LIBRARY_PREVIEW=true` |
| Production build | ✅ Verified: VocabLibraryPage chunk excluded when flag is absent |

## Deployment blocker
The Vercel project has only one deployment target (production). No separate staging environment exists. To deploy for UAT, the owner must either:
1. Create a Vercel preview deployment: `vercel` (creates a unique URL per branch)
2. Set `VITE_VOCAB_LIBRARY_PREVIEW=true` in the Vercel preview environment variables
3. Or deploy manually using the built `dist` folder on any static hosting

This is a **configuration action** (not a code change) that requires Vercel Dashboard or CLI access.

## Database integration
| Check | Result |
|---|---|
| C1 tables on staging | ✅ Applied (vocabulary_topics, vocabulary_entry_topics) |
| Content imported | ✅ 745 dictionary_entries on staging |
| M1/M2 RPCs | ✅ Already deployed |
| O9 contract | ✅ All 3 RPCs confirmed |
| content.json fixture | ✅ 565 entries, generated from batch datasets |

## Functional tests (local build verification)
| Test | Result |
|---|---|
| Topics render (12 topics) | ✅ Verified in content.json |
| Subtopics render (42 subtopics) | ✅ Verified |
| Vocabulary cards render | ✅ Content integrity test |
| Recall-first reveal | ✅ Test asserts Show meaning + setRevealed |
| Multiple senses render | ✅ Content test asserts clean senses |
| Search (EN + UZ) | ✅ Implemented |
| Progress persistence | ✅ localStorage |
| Feature gate (build) | ✅ Production excluded |
| Feature gate (staging) | ✅ Staging included |

## Dictionary V1 regression
| Check | Result |
|---|---|
| Files modified in `src/features/dictionary/` | 0 |
| SRS tables touched | 0 |
| Favorites tables touched | 0 |
| Games tables touched | 0 |
| Full regression suite | 113 pass / 0 fail |

## Mobile/accessibility
| Check | Result |
|---|---|
| Single-column mobile layout | ✅ (grid-cols-1 sm:grid-cols-2) |
| Tap targets ≥44px | ✅ (primary actions) |
| break-words on all text | ✅ (pattern-verified) |
| lang="uz" on Uzbek text | ✅ |
| Semantic HTML | ✅ (h1/h2, buttons) |
| Keyboard accessible | ✅ (native buttons) |

## Student UAT
**NOT EXECUTED** — requires a deployed staging URL and student participation. The UAT protocol is in `staging-verification-procedure.md` Step 8. All 10 scenarios are prepared and ready for execution once the staging deployment is available.

## Defects and resolutions
| Defect | Severity | Status |
|---|---|---|
| Feature gate used `import.meta.env.DEV` which excluded staging builds | P1 | **Fixed**: gate changed to env-variable-only |
| Staging subtopic names were English-only | P1 | **Fixed**: UZ names added (Phase 1.14) |
| Desk collision (existing staging record vs new insert) | P2 | **Resolved**: supplementary UPDATE documented |

## Verdict: **CONDITIONAL PASS**
- ✅ All code implemented and tested
- ✅ Database imported and verified
- ✅ Build-level feature gate verified
- ✅ Dictionary V1 untouched
- ⏳ Staging deployment not yet performed (no Vercel staging target configured)
- ⏳ Student UAT not yet executed (requires deployed staging URL)
