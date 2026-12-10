# Baseline Report — Master Execution Phase 0

**Date:** 2026-11-25 · **Verified directly against the repository (not prior reports).**

## 1. Git state
- **Repository:** `C:\Users\miste\dave-english-academy-github`
- **Branch:** `release/dashboard-redesign`
- **HEAD:** `38f79aa` — "test(reading): add reading test files omitted from the module commit"
- **Working tree:** all Vocabulary Library work (19 files under `docs/vocabulary-library/`) is **untracked** — none of it has ever been committed. Application code is untouched by this project so far (Phases 1–9 were read-only plus documentation).

## 2. Existing project files (all present, verified)
`approval-worksheet.csv` (113.9 KB) · `batch-{1..5}-dataset.csv` · `batch-{1..5}-review.md` · `final-qa-log.md` · `import-runbook.md` · `library-state-summary.md` · `o9-implementation-spec.md` · `o9-engineering-brief.md` · `open-issues.md` (v6) · `owner-review-pack.md` · `phase-10-engineering-prompt.md`

## 3. Current vocabulary counts (re-verified from the actual CSVs)

| Batch | Entries |
|---|---|
| B1 | 198 |
| B2 | 109 |
| B3 | 75 |
| B4 | 67 |
| B5 | 71 |
| **Total** | **520** |

- Approval worksheet: 520 rows — **520 owner decisions pending** (0 recorded).
- needs_review: 4 (B1-027 engagement, B1-144 bottle, B1-154 dream, B2-105 tip).
- Known audit finding: O17 (SA-5..7 numbering gap) — documentary only.

## 4. Outstanding issues (`open-issues.md` v6)
O1, O3, O8 (gate), O9 (gate), O10, O11, O13, O15, O16, O17, O18 — statuses per tracker. The two hard gates (O8 content approval, O9 implementation) are **open**.

## 5. Environment boundaries (verified from repo config)
- **Production Supabase:** `usqzcsoolkbuxyiiawmx` (`.env.vercel`, linked project `supabase/.temp/project-ref`) — **zero writes made by this project at any time** (Phases 1–9 used read-only `db query` SELECTs only).
- **Test/staging Supabase:** `houmgtsywbxtgsccrkpi` (`.env.phase4.local`, credentials in `phase4-test-credentials.local.json`).
- **Deploy path:** `scripts/deploy-production.sh` / Windows launcher `.cjs` — gated, untouched.
- All prior DDL designs (Phase-3 Deliverable 8, O9 M1/M2) exist **on paper only** — no migration files created.

## 6. Approval status
- **O8:** open — 0/520 decisions recorded.
- **O9:** open — spec + engineering brief complete; no code written; no tests run.
- **O3, O11, O15:** proposed, awaiting owner.
- **O17:** documentary numbering gap, awaiting owner choice.

## 7. Non-interference statement
This baseline **overwrites nothing**: all prior audit records (Phase 9 `final-qa-log.md`, batch reviews) remain intact. Dataset hashes as recorded in `final-qa-log.md` §1 remain the reference point; re-verified counts above match them exactly (520/198/109/75/67/71).

## 8. Next gate
**Phase 1 (owner content review)** — 520 decisions required via `approval-worksheet.csv`. Execution stops here until the owner supplies decisions (guide: `owner-review-guide.md`).
