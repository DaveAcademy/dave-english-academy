# Import Runbook — Vocabulary Library (O14)

**Status:** PLAN ONLY — execution requires owner approval at every checkpoint · **Date:** 2026-11-24
**Scope:** importing approved batches into production `dictionary_entries` + new topic tables (design: `VOCABULARY_LIBRARY_PHASE3_STANDARDS.md` §8), plus follow-on corrections.

## A. Pre-import checks (all must be green)

| # | Check | Evidence source | Blocking |
|---|---|---|---|
| A1 | Owner approval of Batches 1–5 sign-off docs | `batch-{1..5}-review.md` approvals recorded in ledger | YES |
| A2 | Dataset hashes (SHA-256 per CSV) recorded | compute at import start; freeze datasets | YES |
| A3 | Duplicate verification (within + cross-batch) | QA scripts; rerun at import time on frozen hashes | YES |
| A4 | Source-ID verification — every `entry_id` exists in `dictionary_entries` | SQL: `select id from dictionary_entries where id = any(...)` | YES |
| A5 | CEFR/POS/topic/subtopic validation | rerun QA on frozen datasets | YES |
| A6 | Sense-add validation — SA-1..SA-10 resolvable into `alternate_translations`/`usage_note` | map in batch reviews | YES |
| A7 | Unresolved editorial issues cleared | open-issues: O1, O10, O11, O12 decisions recorded | YES |
| A8 | **O9 implemented + tested + approved** | `o9-engineering-brief.md` §5 acceptance | YES |
| A9 | `production-types.ts` regenerated post-M1/M2 | PR check | YES |

## B. Execution sequence (each stage = one ledger entry + checkpoint)

1. **C1 · Topic migration** — apply Phase-3 Deliverable-8 DDL (`vocabulary_topics`, `vocabulary_entry_topics`, `dictionary_entries` +cefr/+verification/+related_words) via ledger process. Verify schema; seed 12 topics + subtopics (INSERT only). **CHECKPOINT: schema + taxonomy verified by owner before any entry import.**
2. **C2 · Entry import (canonical reuses first)** — for the 196 reuse-dictionary rows: UPDATE-only of the additive fields (`cefr`, `verification='verified'`, `related_words`, sense-adds into `alternate_translations`/`usage_note`) keyed by existing UUIDs; no new rows. **CHECKPOINT: row-for-row diff (196 rows changed, 0 added/deleted).**
3. **C3 · New dictionary entries** — INSERT the 239 new + 85 lesson-adopted rows (deduped against live `lower(english)` immediately before insert; unique index is the hard backstop). Batch per topic (10 batches) with per-batch counts. **CHECKPOINT per topic-batch.**
4. **C4 · Topic links** — INSERT `vocabulary_entry_topics` (primary + approved secondaries incl. O3/O11 re-assignments). **CHECKPOINT: one-primary invariant + counts per topic.**
5. **C5 · Import-time UI smoke** — Topics tab + search + Learn/Review + games sanity on staging mirror first; then production spot-check with a test student.
6. **C6 · Lesson corrections (O5)** — separate approved mini-batch (listen imperative, reading POS, orange split, bottle shisha, sad orthography). Never mixed with C2–C4.
7. **C7 · Audio (separate approval)** — per Phase 3 Deliverable 7 pilot-first plan.

## C. Audit ledger fields (one row per execution unit — extend the `game_points_audit_trail` pattern)

`execution_id` (uuid) · `action` (migration|import|update|link|correction) · `batch_id` (B1..B5/topup) · `dataset_sha256` · `migration_file` · `started_at` · `completed_at` · `rows_applied` · `rows_skipped` · `rows_failed` · `failure_detail` · `verification_result` (pass/fail + checker output ref) · `operator` · `rollback_status` (none|partial|full + reference)

## D. Sign-off checkpoints (execution MUST stop)

- After C1 (schema+taxonomy) — owner confirms topic tree.
- After each C3 topic-batch — owner verifies sample + counts.
- After C4 — owner verifies placement (incl. O3/O11).
- After C5 — owner signs off student-visible behavior.
- Any checkpoint failure ⇒ halt, ledger entry with `verification_result=fail`, remediation plan before resume.

## E. Rollback (per stage — never assume one transaction covers all)

| Stage | DB rollback | Compensating ops | App rollback |
|---|---|---|---|
| C1 | drop new tables/columns (single DDL migration — reversible) | re-point any deployed UI reading topics (none yet at C1) | redeploy prior build |
| C2 | **no DB rollback** (UPDATEs) — compensating: restore prior values from pre-import snapshot (export `id, cefr, verification, related_words, alternate_translations, usage_note` before C2; restore from it) | revert sense-adds | redeploy |
| C3 | DELETE by imported-id list captured during insert (`returning id`) | re-run dedup check | redeploy |
| C4 | DELETE links by execution_id | re-link | — |
| C6 | restore original lesson values from snapshot (same pattern as C2) | — | — |
| Any | evidence: ledger + snapshots make every stage independently reversible; **staging rehearsal mandatory** before production (pattern: `docs/READING_RESTORE_POINT_REHEARSAL_2026-11-22.md`) | | |

## F. Immutable invariants during import

1. Existing SRS rows (`student_dictionary_words`) never touched.
2. Favorites, games, rankings untouched.
3. Existing `lesson_vocabulary` untouched (except separately-approved C6).
4. Every write keyed by stable UUID or explicit new-row list — never by english text (per `0048` design note).
