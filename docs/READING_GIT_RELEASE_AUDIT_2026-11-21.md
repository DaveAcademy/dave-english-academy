# Git Release Audit — Reading Commits (2026-11-21)

**Branch:** `release/dashboard-redesign` (HEAD = `38f79aa`, parent chain `889aa03` ← `1f07a3d` ← `5458d20` ← `6b2f6c6`). **Method:** inspected with `git show --name-status` and `git diff-tree --name-only -r` per commit; working tree and deferred paths re-verified. No commit was rewritten or amended.

## 1. Commit inventory (exact, from Git)

| Commit | Files | Subject |
|---|---:|---|
| `5458d20` | 24 | feat(reading): Reading module — schema, RPCs, content seeds, UI, and tests |
| `1f07a3d` | 6 | feat(reading): wire Reading into app shell, routes, i18n, and navigation |
| `889aa03` | 21 | docs(reading): deployment, migration-history, recovery, and security evidence |
| `38f79aa` | 4 | test(reading): add reading test files omitted from the module commit |
| **Total** | **55** | **55 unique paths, 0 overlaps** (`git diff-tree` union: 55 records, 55 unique) |

**C1 (24):** `scripts/generate-reading-seed.mjs`, `scripts/reading-content-a1.mjs`, `scripts/reading-content-a2.mjs`, `scripts/reading-content-b1-part1..5.mjs` (5), `scripts/reading-content-b1.mjs` (9 scripts total); `src/features/reading/components/{LevelBadge,QuestionInput,ReadingPassage}.jsx` (3), `src/features/reading/lib/{readingApi,readingModel}.js` (2), `src/features/reading/pages/{ReadingAnalytics,ReadingExercise,ReadingLibrary}.jsx` (3); `src/locales/{en,uz}/reading.json`; `supabase/migrations/20261126000000_reading_foundation.sql`, `20261126000100_reading_rpcs.sql`, `20261126000200_reading_seed_a1.sql`, `20261126000210_reading_seed_a2.sql`, `20261126000220_reading_seed_b1.sql`.

**C2 (6, all `M`):** `src/App.jsx`, `src/i18n/index.js`, `src/locales/en/nav.json`, `src/locales/uz/nav.json`, `src/shared/components/Nav.jsx`, `src/shared/components/PortalNav.jsx`.

**C3 (21):** all `docs/READING_*.md` — FINAL_RELEASE_REPORT, MIGRATION_HISTORY_STRATEGY, MIGRATION_RECONCILIATION_2026-11-21, MIGRATION_RECONSTRUCTION_STRATEGY_2026-11-21, OWNER_ACTION_SHEET_2026-11-17, OWNER_DECISION_BRIEF, PG17_VALIDATION_EVIDENCE_2026-11-17, POSTGRES_EXPORT_DIAGNOSIS, POSTGRES_RESTORE_VERIFICATION, PRODUCTION_DEPLOYMENT_RUNBOOK, RECOVERY_STRATEGY, SECOND_PROJECT_{COMPLETE_AUDIT,PRESERVATION_PLAN,READ_ONLY_AUDIT,SAFETY_ASSESSMENT}, SECURITY_ASSESSMENT_CURRENCY_CHECK_2026-11-21, SECURITY_RECOVERABILITY_ASSESSMENT_2026-11-18, SUPABASE_RECOVERY_{FINAL_REPORT,OPTIONS_2026-11-18,OWNER_ACTIONS,REHEARSAL_PLAN}.

**38f79aa (4):** `tests/reading-{schema,content,model,regression}.test.mjs`.

## 2. The accounting discrepancy — explained

Three numbers were reported after the commit session: "55 files", "53 paths at commit time", "48 committed and 5 deferred". All three are correct **but measure different units**:

| Measure | Value | What it counts |
|---|---:|---|
| Files in commits (git-level, dirs expanded) | **55** | 49 untracked files + 6 modified files |
| Porcelain paths at commit time | **53** | 6 modified + 47 untracked *entries* (the directory `src/features/reading/` counts as **1 entry** despite containing 8 files) |
| Committed porcelain entries | **48** | 42 untracked entries + 6 modified |
| Deferred porcelain entries | **5** | see §3 |
| Committed files (dirs expanded) | **55** | 55 = 42 untracked entries expand to 49 files, + 6 modified |

So: **48 + 5 = 53** (entry accounting ✓) and **55 committed files** (file accounting ✓). The 55-vs-53 gap is entirely the `src/features/reading/` directory entry expanding to 8 files (1 entry → 8 files; committed files 49 vs committed entries 42, delta 7, plus... precisely: entries 42 expand to 49 files because `src/features/reading` contributes 8 files for 1 entry). No file is unaccounted for.

## 3. Deferred paths (verified NOT in any commit)

`git diff-tree` union checked: none of the following appear in `5458d20`, `1f07a3d`, `889aa03`, or `38f79aa`:

1. `docs/SPEAKING_EXAM_QUESTIONS.md`
2. `docs/WRITING_EXAM_QUESTIONS.md`
3. `docs/website-audit-2026-11/` (screenshots directory)
4. `tests/placement-cap-staging.test.mjs`
5. `tests/prod-apply-placement-monthly.mjs`

Current working tree still shows exactly these 5 untracked entries; no modified tracked files remain.

## 4. Completeness verification

- `git ls-tree -r HEAD` contains **49 Reading-related paths**: 21 docs + 9 scripts + 8 `src/features/reading/**` + 2 locale packs + 5 migrations + 4 tests. All Reading implementation, tests, and documentation are present at HEAD.
- **Unapproved-content check:** no `SPEAKING/WRITING` exam docs, no screenshots, no placement artifacts, no `prod-apply` script, no `.temp`/secret/config files, and no Homework-source changes entered the commits (C2 touches only nav/i18n/routing shell files; the diff was reviewed line-by-line: 22 insertions are Reading routes/labels/i18n registrations).
- **Reporting error found and corrected (additive):** the commit-session report stated "48 committed" — correct as *porcelain entries*, not files; and its C1 manifest listed the 4 test files, which were in fact committed separately in `38f79aa` after a staging omission. Both facts are restated here; no documentation was overwritten (this file is the dated clarification).

## 5. Conclusion

Git history is clean and complete: 4 commits, 55 files, zero overlaps, zero unapproved inclusions, all deferred paths preserved uncommitted. **No discrepancy in the repository itself — the earlier report mixed entry-level and file-level counts.**
