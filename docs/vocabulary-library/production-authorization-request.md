# PRODUCTION AUTHORIZATION REQUEST — Vocabulary Library Import

**Date:** 2026-11-25 · **THIS IS THE PHASE 7 GATE. Nothing below has been executed.**

## What will happen (only after your explicit "authorized" reply)

| Stage | Operation | Scope |
|---|---|---|
| C1 | DDL: `vocabulary_topics` + `vocabulary_entry_topics` tables, `dictionary_entries` +3 columns (`cefr`, `verification`, `related_words`), seed 12 topics + subtopics | New tables/columns only |
| C2 | UPDATE 196 existing `dictionary_entries` rows (additive: cefr, verification, related_words, sense-adds into `alternate_translations`/`usage_note`) | No value overwrites; pre-import snapshot taken |
| C3 | INSERT ~316 new dictionary entries (exact count fixed by dry-run dedup) | New rows only |
| C4 | INSERT topic links (516 primary + approved secondaries) | New rows only |
| C5 | Post-import verification queries + staging-first rehearsal | Read-only |

Plus, BEFORE any of the above: **O9 migrations M1/M2** (search/RPC alternate support) — also production writes, same authorization.

## What will NOT happen
No deletions. No `lesson_vocabulary` changes. No SRS/favorites/games/ranking data touched. No student records touched. No scope expansion mid-execution.

## Risks & mitigations
- Shared-Uzbek-headword confusion → mitigated by O10 sense notes (needs your O10 approval).
- Import partial failure → per-stage rollback (snapshot restore / captured-ID delete), staging rehearsal first.
- Wrong-topic placement → all placements frozen in `import-candidates.csv` for your review.

## Evidence attached
- Approved content: pending your decision sheet (`owner-final-decisions.md`) → manifest generated at Phase 3 close.
- Candidate file: `import-candidates.csv` (516 rows, SHA-256 `E04E19DFCC5893D7…`).
- Plan: `import-runbook.md` + `import-preparation.md`.
- O9: implemented + contract-tested (`o9-acceptance-report.md`), staging verification pending.

## Required authorization statement
> "I authorize: (1) O9 migrations M1+M2 on production, (2) import stages C1–C4 exactly as presented in `import-runbook.md` / `import-preparation.md`, (3) post-import verification reads."
