# Phase 1.8 — Staging Preparation Report

**Date:** 2026-11-25 · **Branch:** `feature/vocabulary-library-owner-review` @ `38f79aa` · **Owner approval: still pending — nothing recorded, nothing executed on any database.**

## 1. Work completed
- **Decision executor built and regression-tested:** `scripts/build-approved-dataset.mjs` — deterministic, decision-driven regeneration of the approved dataset + manifest (counts, input/output SHA-256, applied amendments, exclusions). Refuses incomplete decision records; `--preview` never marks APPROVED; BOM-tolerant; proper quoted-CSV parser.
- **Regression test added:** `tests/build-approved-dataset.test.mjs` (3 tests: full-yes → 520 rows APPROVED with corrections + O3/O11 re-placements asserted; incomplete → refused; preview → never APPROVED).
- **Post-approval execution package:** `post-approval-execution-package.md` (Stages A–I with preconditions, actions, verification, rollback, authorization per stage).
- **Decision instrument:** `owner-decisions-record.json` template (machine-readable record the executor consumes; all slots null until the owner answers).
- Staging procedure re-verified complete (`staging-verification-procedure.md`, 8 steps + UAT); rollback asset verified (`rollback-o9.sql`).

## 2. Defects found and fixed during this phase (all caught by the new tooling's own validation)
1. Naive `","` CSV splitting broke on empty quoted fields → replaced with a proper quoted-CSV parser.
2. Column-index mismatch: the recommendations CSV has 14 columns (no `dictionary_entry_id`/examples) — build script assumed 16 → re-indexed; source join now keyed by `temp_id`.
3. `--preview` flag was not reflected in manifest status → fixed.
4. Two test assertions quoted values that are written unquoted → fixed.
5. **Disclosure:** `close` (B2-098) re-placement target in the executor is `people-appearance/character-traits` (closest existing topic) instead of the documented `action-verbs` bucket, which does not exist in the current 12-topic library — flagged for the owner (Q1 note in `phase-1.6-readiness-report.md`).

## 3. Files created or changed
| File | Change |
|---|---|
| `scripts/build-approved-dataset.mjs` | NEW (decision executor) |
| `tests/build-approved-dataset.test.mjs` | NEW (3 regression tests) |
| `docs/vocabulary-library/owner-decisions-record.json` | NEW (template, all slots null) |
| `docs/vocabulary-library/post-approval-execution-package.md` | NEW (Stages A–I) |
| `docs/vocabulary-library/phase-1.6-readiness-report.md` | close-placement disclosure |
| `docs/vocabulary-library/open-issues.md` | v9 bump |

## 4. Tests and results
`node --test tests/*.test.mjs` → **74 pass / 0 fail** (5 suites: o9-alternates, dictionary-p0, business-logic, import-candidates, build-approved-dataset). Build: PASS (Phase 1.4; no app code changed since).

## 5. Staging readiness
Ready for an administrator with Supabase SQL-editor access: `staging-verification-procedure.md` (8 steps + 8 UAT scenarios, expected results and failure criteria included). Missing requirement: **project SQL-editor/DB access for `houmgtsywbxtgsccrkpi`** (only GoTrue credentials exist locally). Steps: apply M1 → M2 → fixture → verify alternate search/`matched_on`/Learn/Review columns → cleanup.

## 6. Waiting on owner approval
The **10 decisions** in `owner-minimal-decision-set.md` (or the 5-question fast path in `owner-final-decisions.md`): Q1 apply recommendations, Q2 batch approvals, Q3 engagement, Q4 tip, Q5 final approval + O8 closure.

## 7. Waiting on administrator access
O9 live verification (O19) — staging SQL execution per the procedure.

## 8. Exact next action
**Owner returns the 5 answers** (one line). Then: fill `owner-decisions-record.json` → run `build-approved-dataset.mjs` → APPROVED manifest + hashes issued → O8 closes → staging verification → production authorization request (P1/P2).
