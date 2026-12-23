# Reading PG17 Validation Evidence (2026-11-17, isolated, reconciled)

## Artifact/hash integrity
- **RPC:** `supabase/migrations/20261126000100_reading_rpcs.sql` = `1750a6ebf5e412d5cbacac324084328a8a0d2da4efad7e2116ac0d26f7a746b9` (34902). Identical in repo, release `%TEMP%\opencode\migration-integration\reading_release_package\migrations\`, deploy `%TEMP%\opencode\migration-integration\supabase\migrations_reading_deploy\`; `%TEMP%\opencode\migration-integration\reading_release_package\SHA256_MANIFEST.json` matches (generated 2026-11-17). Previously requested same hash was unrecovered then repaired in-repo (PG17 `reading_norm_answer` malformed nested `lower(regexp_replace(translate...))` syntax error fixed; normalization/grading semantics preserved).
- **Migrations (5, ordered):** `00000 d886dda2…11710`, `00100 1750a6eb…34902`, `00200 3b4ca5bb…77418`, `00210 9fd9a7f4…86470`, `00220 f4bbee92…105718`.

## Environment & commands
- **WSL Ubuntu-24.04, PostgreSQL 17.12**, `psql -v ON_ERROR_STOP=1`, synthetic auth/roles/profiles/groups/students (incl. `english_name`)/teacher_group_assignments/helpers. Fresh DBs `reading_ext`, `reading_val_full`.
- **Regression:** `tests/reading-regression.test.mjs` (no malformed `lower(regexp_replace(translate...))`). **`node --test` (all): 69/69 pass, 0 fail. `npm run build`: pass.**
- **Fresh apply (all 5):** `%TEMP%\opencode\prep_reading_ext.sh`, `%TEMP%\opencode\run_reading_full.sh` (applies base+5 to fresh `reading_ext`/`reading_val_full`).
- **Harnesses/outputs:** `%TEMP%\opencode\{reading_base.sql,run_reading_val.sh,reading_val.sql,reading_val_run.out}` (norm/grading/flows/analytics/edges baseline 62P/0F/7NT, prior run), `%TEMP%\opencode\{reading_pg17_harness.mjs,reading_val_full.sql,run_reading_full.sh,reading_val_full.out}` (content/instances/RLS matrix/concurrency).

## Reproducible PASS / FAIL / NOT TESTED
- **Seed/content (all instances):** exercises 60 (A1/A2/B1 20 each), questions 580, vocab 360, qtypes 120/60/180/100/120, all linked, key shapes OK; **all 60 exercises submitted fully-correct (100%) and retaken fully-wrong (0%) via RPCs** — `instances.all_60_correct_and_wrong` PASS.
- **RLS/ops matrix (isolated, direct table ops + scoped checks):** anon/student/assigned-teacher/unassigned-teacher/admin × `reading_exercises,vocab,questions,attempts,answers` SELECT/INSERT/UPDATE/DELETE exercised with expected denies/restrictions/RLS filtering recorded; cross-student isolation and unassigned-teacher scope PASS (106 PASS in `reading_val_full.out`, 0 FAIL).
- **Concurrency (deterministic):** duplicate saves upsert single row, duplicate submit idempotent/submitted-once PASS. **NOT TESTED:** true parallel multi-session simultaneous starts/saves/submits/grading/retake races.
- **Prior isolated baseline (not repeated):** norm/grading/all-types/flows/analytics/edges/idempotent-retake 62 PASS, 0 FAIL (`reading_val_run.out`).
- **NOT TESTED (7, environment/external):** (1) true parallel concurrency races; (2) prod Supabase Auth runtime (isolated synthetic deps only); (3) full-project recovery/restore rehearsal (no verified isolated restore target/access) — **blocker**; (4) 339-version migration-history reconciliation — **blocker**; (5) rollback/down-migration (none provided); plus any residual unexercised semantic paths beyond recorded matrix/instances.

## Limitations
Isolated PG17/synthetic only; direct-table privilege grants in harness affect operation semantics vs prod client paths. No prod/second project/Vercel/migration history changes. `grade_reading_answer`/`finalize_reading_attempt` revoked from anon/auth/public (internal). **GO/NO-GO: NO-GO** until external blockers (recovery proof, 339-history reconciliation/approved strategy) resolved and prod-equivalent Auth/JWT runtime validated.
