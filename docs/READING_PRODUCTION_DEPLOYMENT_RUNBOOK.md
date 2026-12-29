# Reading Practice — Production Deployment Runbook (Manual, audited)

> Scope: additive Reading migrations only (`20261126000000`–`20261126000220`).  
> Status: **NO-GO**. Isolated PG17.12 validation improved (fresh apply of all 5, 60/60 seeded instances correct+wrong, RLS/ops matrix, regression/build pass) but **not fully exhaustive**; true parallel concurrency races and prod-auth runtime remain NOT TESTED. **External blockers:** no verified full-project recovery/restore proof and 339-version migration-history inconsistency unresolved.  
> Projects untouched. Do not use `supabase db push --linked` against prod until full ledger parity is proven (unsafe).

## 1) Exact files + verified SHA256 (repo = release = deploy copy)
Verified 2026-11-17:

| # | File | SHA256 | Bytes |
|---|------|--------|------:|
| 1 | `20261126000000_reading_foundation.sql` | `d886dda2bb5d25c8d94f7edaf722443012ba974d40b074dbc0010dd2c6e3f2a1` | 11710 |
| 2 | `20261126000100_reading_rpcs.sql` | `1750a6ebf5e412d5cbacac324084328a8a0d2da4efad7e2116ac0d26f7a746b9` | 34902 |
| 3 | `20261126000200_reading_seed_a1.sql` | `3b4ca5bbe1e5d312d59d32baeaa6f192bbc7eb3e9479c01398eab16e5664642c` | 77418 |
| 4 | `20261126000210_reading_seed_a2.sql` | `9fd9a7f448f39314f218670cdec4e1b18c9cf17bebe739810f6c4d022deb6316` | 86470 |
| 5 | `20261126000220_reading_seed_b1.sql` | `f4bbee925f0231e3bde109fa4ea69a639abcfe140d8af79b2c31fa8fd5479679` | 105718 |

Active copies: `supabase/migrations/`, `%TEMP%\opencode\migration-integration\reading_release_package\migrations\`, `%TEMP%\opencode\migration-integration\supabase\migrations_reading_deploy\`, manifest `%TEMP%\opencode\migration-integration\reading_release_package\SHA256_MANIFEST.json`. RPC 00100 repaired in-repo for PG17 (`reading_norm_answer` syntax); no grading semantic changes.

## 2) Prerequisites / dependency checks (read-only)
- Prod `usqzcsoolkbuxyiiawmx` (PG17). Required deps: `students`, `teacher_group_assignments`, `groups`, `profiles(role)`, `auth.uid()`, `is_admin/is_teacher/is_own_student` (SECURITY DEFINER, `search_path=public`). No `reading_*` objects.
- No changes to Homework/Payments/Exams/Games/Online Tests/Rankings/XP/achievements/`students.points`.
- Ledger: 339 versions, unrecoverable `20261105000000 homework_grade_null_safety`, non-canonical `20261106000000`, 68 unresolved/inferred mappings. `db push --linked` **unsafe** without reconciled history.
- **Backup/restore evidence required:** verified full-project recovery (DB+Auth+Storage+roles/secrets/config/PITR limits). `pg_dump` alone insufficient. **Blocker until proven.**

## 3) Pre-deployment SQL checks (read-only, approved window)
After verified backup artifacts:
```sql
select tablename from pg_tables where schemaname='public' and tablename like 'reading_%';
select proname from pg_proc p join pg_namespace n on n.oid=p.pronamespace where n.nspname='public' and proname like 'reading%' order by 1;
select to_regclass('public.students'), to_regclass('public.teacher_group_assignments'), to_regclass('public.groups');
select version, name from supabase_migrations.schema_migrations order by version desc limit 20;
```
Abort if `reading_*` exist or deps missing.

## 4) Ordered manual execution (single maintenance window)
Apply in order, each with `ON_ERROR_STOP=1` semantics; prefer per-file transaction boundaries where compatible: (1) `20261126000000_reading_foundation.sql`, (2) `20261126000100_reading_rpcs.sql`, (3) `20261126000200_reading_seed_a1.sql`, (4) `20261126000210_reading_seed_a2.sql`, (5) `20261126000220_reading_seed_b1.sql`. Do not run seeds before 1-2 succeed. On failure stop; prefer restore per backup plan over ad-hoc destructive cleanup.

## 5) Tracking (only these 5, no history falsification)
After each successful apply record only: `20261126000000 reading_foundation`, `20261126000100 reading_rpcs`, `20261126000200 reading_seed_a1`, `20261126000210 reading_seed_a2`, `20261126000220 reading_seed_b1`. Do not invent/backfill other missing versions. Future CLI push remains blocked by 339-ledger issues until full reconciliation.

## 6) Post-deployment SQL checks
Expect tables `reading_answers, reading_attempts, reading_exercises, reading_questions, reading_vocab`; exercises 60 (20/20/20), questions 580, vocab 360 (per isolated validated seeds); policies/indexes/functions/grants consistent with migrations; schema_migrations contains the 5 versions.

## 7) Frontend + live verification
Deploy verified Reading UI build (no env changes). Spot-check student start/save/submit/retake, assigned-teacher scoped results, admin overview, unauthorized access denied, no Homework/Payments/Exams regressions.

## 8) Rollback / risks
No down migrations; partial apply may require restore. Data-loss risk without proven recovery. Manual tracking is out-of-band.

## 9) 2026-11-17 validation addendum
- Isolated PG17.12 (WSL), fresh DBs, synthetic deps: final fresh apply `reading_final` 60/580/360 (`%TEMP%\opencode\reading_final_apply.out`), hashes verified/aligned incl. `00100 1750a6eb…`; **62P/0F/7NT + 106P/0F/5NT** (`reading_val_run.out`, `reading_val_full.out`), all 60 correct/wrong 100%/0%, RLS/ops/idempotency PASS. **Concurrency 5P/0F/2NT** (`reading_concurrency.out`) + direct grading-RPC separate-session checks consistent (`reading_grade_conc.out`). **Rollback boundaries 4P/0F/1NT** disposable (`rollback_check.out`). **`node --test` 69/69, `npm run build` pass.**
- **NOT TESTED:** prod Supabase Auth/JWT runtime (requires production-equivalent infra), prod partial-failure recovery/restore rehearsal (no verified target), 339-history reconciliation, unexercised race permutations, no down-migration. Evidence: `docs/READING_PG17_VALIDATION_EVIDENCE_2026-11-17.md`, `docs/READING_OWNER_ACTION_SHEET_2026-11-17.md`.

## 10) 2026-11-18 final pre-release review (non-production)
- Repo hashes re-verified (5 migrations match, incl. `00100 1750a6eb…`); integration reviewed (Homework routes/behavior preserved alongside Reading). `node --test` **69/69 pass**, `npm run build` **pass** on current tree.
- Git/all-ref search: `20261105000000_homework_grade_null_safety.sql` not recovered; `20261106000000_exam_starts_at.sql` not canonical (intent content in `20261105000000_exam_starts_at.sql`). No prod/2nd-project/Vercel/DB/tracking changes performed. See `docs/READING_FINAL_RELEASE_REPORT.md`.
