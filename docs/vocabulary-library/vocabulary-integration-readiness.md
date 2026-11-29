# Vocabulary Integration Readiness

**Date:** 2026-11-25 · **What exists vs what the production swap needs**

## Ready (implemented + tested)
| Component | Notes |
|---|---|
| Decision-driven approved-dataset builder | fail-closed, drift-safeguarded, 98-test-covered |
| Learning-state model + scheduler | pure logic, 10 tests |
| Student UI (6 views + session + search) | gated, bundle-excluded from production |
| Correction preview + reconciliation | 31 candidates, deterministic |
| Content generator | 565/12/42 validated |

## Swap steps at integration (post-authorization)
1. C1 migration: `vocabulary_topics` + `vocabulary_entry_topics` + `dictionary_entries` (+cefr/verification/related_words) — Phase 3 Deliverable 8 design.
2. Import C2/C3/C4 per `import-runbook.md` (candidates ready: 516 + Batch 6 45 = 561 after decisions).
3. `progressStore.js` → authenticated per-student RPC (same record shape; RLS `is_own_student`).
4. `content.js` loader → DB-backed query (topics/entries RPCs); feature gate moves from build-flag to role/rollout.
5. `production-types.ts` regeneration.

## Environment separation (verified)
- Executor/tests: repo-local, zero DB access.
- Staging: `houmgtsywbxtgsccrkpi` — SQL-editor procedure staged; never accessed.
- Production: `usqzcsoolkbuxyiiawmx` — read-only `db query --linked` only (counts/definitions); zero writes ever.
