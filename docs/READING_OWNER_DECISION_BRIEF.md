# Reading Practice — Owner Decision Brief (2026-11-17, reconciled)

**NO-GO.** No prod `usqzcsoolkbuxyiiawmx`, second project `houmgtsywbxtgsccrkpi`, Vercel, or migration-history changes.

## Integrity
- RPC `20261126000100_reading_rpcs.sql` **`1750a6ebf5e412d5cbacac324084328a8a0d2da4efad7e2116ac0d26f7a746b9`** (34902) — PG17 `reading_norm_answer` syntax fixed, semantics preserved. Repo/release/deploy/manifest aligned (`%TEMP%\opencode\migration-integration\reading_release_package\SHA256_MANIFEST.json`). Migrations 00000/00200/00210/00220 hashes unchanged.

## Isolated validation (PG17.12 WSL, synthetic, fresh applies)
- **PASS:** all 5 migrations apply in order (final fresh `reading_final` 60/580/360, `%TEMP%\opencode\reading_final_apply.out`, hashes verified/aligned); **all 60 seeded exercises** correct=100% & retake-wrong=0% via RPCs; RLS/ops matrix and scope checks; norm/grading/flows/analytics/edges; idempotent saves/submits. Totals: baseline 62P/0F/7NT + extended 106P/0F/5NT (`%TEMP%\opencode\reading_val_run.out`, `reading_val_full.out`). **`node --test` 69/69, `npm run build` pass.**
- **Concurrency:** 5P/0F/2NT (`%TEMP%\opencode\reading_concurrency.out`); direct grading RPCs (separate sessions) consistent/single-finalize (`%TEMP%\opencode\reading_grade_conc.out`). **NOT TESTED:** prod Supabase Auth/JWT runtime (requires production-equivalent infra), unexercised race permutations.
- **Rollback:** 4P/0F/1NT disposable boundaries (`%TEMP%\opencode\rollback_check.out`). **NOT TESTED (blocker):** prod partial-failure recovery (no verified full-project restore/rehearsal target). No down-migrations.

## Deployment blockers (explicit)
1. No verified full recovery/restore proof/target. 2. 339-ledger inconsistency unresolved (`db push --linked` unsafe). 3. Prod-equivalent Auth/JWT runtime and prod recovery unvalidated.

**Decision:** **NO-GO** until blockers resolved via verified procedures. See `docs/READING_OWNER_ACTION_SHEET_2026-11-17.md`, `docs/READING_PG17_VALIDATION_EVIDENCE_2026-11-17.md`, `docs/READING_PRODUCTION_DEPLOYMENT_RUNBOOK.md`.

**2026-11-18 addendum:** hashes/integration re-verified; `node --test` 69/69 and `npm run build` pass. Missing migration sources not recoverable from searched git refs; no prod/Vercel/DB changes. Final status: `docs/READING_FINAL_RELEASE_REPORT.md` (**NOT DEPLOYED**).
