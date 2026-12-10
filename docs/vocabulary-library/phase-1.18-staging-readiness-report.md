# Phase 1.18 — Staging Readiness & Integration Verification Report

**Date:** 2026-11-26 · **Branch:** `feature/vocabulary-library-owner-review` @ `38f79aa` · **O8: CLOSED · Owner decisions: recorded and executed**

## 1. Approved content verified (Phase 1.17 outputs re-confirmed)
- `approved/approved-dataset.csv`: **565 rows, 0 duplicates, 0 incomplete, sha 80431C38791F30C9**
- Manifest R2: APPROVED, by CEFR A1 330 / A2 123 / B1 74 / B2 38
- Corrections applied: marriage, neighbour, hope→A2, sure, bottle→butelka, dream senses, engagement/tip verified — all present in the approved dataset
- Batch 6: 45 rows integrated (18 canonical / 14 lesson / 13 new)
- Owner decision record: 6 decisions recorded verbatim with the authorization quote

## 2. C1 migration audit — 4 defects found and fixed
| # | Defect | Fix |
|---|---|---|
| C1-1 | `create policy` without `drop policy if exists` → second run fails | `drop policy if exists` added before each create |
| C1-2 | `icon` column missing from the table (Phase 3 design includes it) | Added |
| C1-3 | No `updated_at` trigger on `vocabulary_topics` | Trigger added (house pattern) |
| C1-4 | No explicit grants (relied on default privileges) | `grant select to authenticated` added |

## 3. O9 M1 audit — 1 metadata accuracy improvement
The lesson-branch `matched_on` labeled similarity-only english matches as `'uzbek'` (the `else` branch). Fixed: all four english predicates (exact, prefix, substring, trigram) now correctly map to `'english'`. The dictionary branch was already correct (english → uzbek → alternate priority).

## 4. Import dry-run (new tool: `scripts/import-dry-run.mjs`)
Validates the approved dataset against the C1 topic seeds without any DB connection:
- **565 rows · 350 inserts (new entries) · 215 updates (existing entries with dictionary_entry_id) · 565 topic links · 0 errors · valid: true**
- Idempotent (re-runs produce identical results)
- Catches: missing fields, invalid CEFR/POS, topics not in the C1 seed, duplicate headwords, invalid bigint FK references

## 5. Adversarial student-profile audit (6 profiles)
See Phase 1.16 §2 — no new defects found this phase. The Phase 1.16 fixes (failed-card re-queue, all-caught-up state) remain verified.

## 6. Staging execution package (updated)
`c1-import-checklist.md` now covers the complete sequence:
| Stage | Operation | Authorization |
|---|---|---|
| 1 | C1 migration (staging SQL Editor) | staging-write authorization |
| 2 | Content import (C2 updates + C3 inserts + C4 links) | staging-write authorization |
| 3 | Sense-add application (SA-1..SA-10 → alternate_translations) | staging-write authorization |
| 4 | Student UAT (10 scenarios) | staging test student |
| 5 | Production repeat | P1/P2 + deployment authorization |

Each stage has: prerequisites, exact SQL/file references, expected results, verification queries, stop conditions, and rollback procedures.

## 7. Dictionary V1 coexistence (verified)
- 0 files in `src/features/dictionary/` modified by this project (git diff scope confirmed)
- 0 migrations touch `student_dictionary_words`, favorites, games, or any SRS table
- The Vocabulary Library reads `dictionary_entries` (shared source) but stores progress per-device — no write contention

## 8. Production safety (re-verified)
- `dist`: 0 gated artifacts
- No staging/production DB writes at any point in this project
- All migration files exist only in the repository (not applied anywhere)

## 9. Test results
**113 pass / 0 fail** across 9 files · build PASS · prod exclusion verified · import dry-run 0 errors · datasets hash-verified.

## 10. Exact next authorization required
**Staging-write access** for the administrator to execute `c1-import-checklist.md` Stages 1–4 on `houmgtsywbxtgsccrkpi`. All SQL, data, procedures, and rollback plans are staged in the repository.
