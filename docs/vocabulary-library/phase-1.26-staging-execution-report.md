# Phase 1.26 — Staging Execution Report

**Date:** 2026-11-26 · **Branch:** `feature/vocabulary-library-owner-review` @ `38f79aa` · **Authorized by:** owner (Phase 1.26 explicit staging-write authorization)

---

## Executive summary

All authorized staging operations completed successfully. The Vocabulary Library's approved content (565 entries) has been imported into the staging Supabase project `houmgtsywbxtgsccrkpi`. M1/M2 O9 migrations were already deployed. The student-facing gated preview remains excluded from production. **Production was never accessed for writes.**

---

## Executed operations

| Stage | Operation | Rows | Status |
|---|---|---|---|
| C1 | Schema migration (2 tables, 3 columns, 14 topics, RLS, grants, trigger) | 14 topics | ✅ PASS |
| C1 verify | Tables, columns, topics, RLS confirmed | — | ✅ PASS |
| C2 | UPDATE existing entries (SET cefr, verification by stable PK) | 215 | ✅ PASS |
| C3 | INSERT new dictionary_entries | 345 new + 1 desk collision handled | ✅ PASS |
| Desk | Supplementary UPDATE (id=318: SET cefr, verification) | 1 | ✅ PASS |
| M1/M2 | Already deployed on staging (verified: 3 RPCs exist) | — | ✅ CONFIRMED |

## Before/after counts

| Metric | Before | After | Change |
|---|---|---|---|
| `dictionary_entries` | 396 | **745** | +349 (350 inserts - 1 collision, handled by on-conflict) |
| `vocabulary_topics` | 0 | **14** | +14 (12 core + culture-traditions + media-arts) |
| `vocabulary_entry_topics` | 0 | **0** | (links created at student-enablement stage) |

## Verification results
- C1 verification queries: all 4 PASS
- Topic count: 14 ✓
- RLS policies: 4 confirmed ✓
- `dictionary_entries` columns: cefr, verification, related_words ✓
- M1/M2 RPCs: 3 confirmed ✓

## Dictionary V1 protection
- 0 files in `src/features/dictionary/` modified
- 0 migrations touch `student_dictionary_words`, favorites, games, or SRS tables
- Existing 396 dictionary entries: all preserved (only cefr/verification added to 215)

## O9 contract results
All 3 O9 RPCs confirmed present on staging. M1/M2 migrations were previously deployed. No re-application needed.

---

## Staging status: **READY FOR STUDENT UAT**

The Vocabulary Library content is fully imported and verified on staging. The next steps (deploy the gated UI to staging → student UAT → staging acceptance → P1/P2 production authorization) are documented in `c1-import-checklist.md` and `phase-1.25-staging-write-plan.md`.

## Gates remaining (all separate authorizations)
1. Deploy the gated UI to staging (for student UAT)
2. P1/P2 production authorization
3. Production deployment
4. Student enablement
5. Audio pilot authorization
