# Reading Release — Owner Action Sheet (2026-11-17, updated)

**Verdict: NO-GO** (no prod/2nd-project/Vercel/SQL/migration-tracking changes). Isolated PG17 complete: fresh apply 60/580/360 (`reading_final_apply.out`), hashes aligned incl. `00100 1750a6ebf5e412d5cbacac324084328a8a0d2da4efad7e2116ac0d26f7a746b9`; RLS/flows/grading/idempotency/all-60 pass (62/0/7 + 106/0/5); concurrency 5/0/2 + direct grading-RPC separate-session checks consistent (`reading_concurrency.out`,`reading_grade_conc.out`); rollback boundaries 4/0/1 disposable (`rollback_check.out`); `node --test` 69/69, `npm run build` pass. **Dev frozen** pending blocker resolution.

## 1) Recovery proof required (missing access/target)
- **Required:** verified full-project restore/rehearsal on isolated, prod-equivalent target proving recovery of **DB schema+data, Auth/GoTrue users+identities, Storage (buckets+object bytes), roles/grants/extensions, secrets/config/external deps, PITR/backup limits** with steps/timings/sign-off (`pg_dump` alone insufficient).
- **Missing:** dashboard/support confirmation of plan/retention/PITR/snapshots for `usqzcsoolkbuxyiiawmx`; confirmed isolated restore target + access/credentials (no purchase); executed rehearsal evidence. **Prod partial-failure recovery NOT TESTED**; no down-migrations (rollback = restore).
- Detail/plan: `docs/READING_RECOVERY_STRATEGY.md`.

## 2) 339-version migration-history inconsistency
- Prod ledger **339** (latest `20261121000200`), no `20261126*`/`reading_*`; **270 proven / 1 strongly supported / 68 unresolved** mappings; unrecovered `20261105000000_homework_grade_null_safety`; non-canonical `20261106000000_exam_starts_at`; duplicate/invalid timestamps. `supabase db push --linked` **unsafe** (replay/drift/mis-detect). Cannot claim parity or safe CLI workflow.
- Strategies/recommendation: `docs/READING_MIGRATION_HISTORY_STRATEGY.md` (pursue A+B, adopt manual-only policy D(1); do not deploy under C until blockers credibly resolved).

## 3) Risks — manual apply & tracking only 5 Reading migrations
- Out-of-band history/ledger drift; future tooling (`db push/pull`, diff/repair) may mis-detect/cause harmful actions; mixed state persists.
- Partial/failed apply without proven restore = data-loss/downtime; prod runtime may diverge from isolated results.
- “Track only 5” accurate-but-incomplete vs 339 reality; live prod deps unverified at runtime. **Not recommended** absent verified recovery + owner-approved history handling.

## 4) Maintenance window & credentials (precise) — if ever approved
- Approved low-traffic window, change freeze, on-call owner, verified rollback point/restore target ready; agreed halt criteria.
- Privileged DB access to `usqzcsoolkbuxyiiawmx` (SQL/verification); Supabase project/admin access for migration tracking/reconciliation and backup/restore ops; Storage/Auth admin access for recovery validation (secrets handled securely).
- Staging/prod-equivalent env for **Supabase Auth/JWT runtime** validation (NOT reproducible in isolated synthetic PG17 harness).

## 5) Decisions requiring explicit owner approval
- **Recovery:** confirm plan/PITR/retention; provide/authorize isolated restore target (and any use of `houmgtsywbxtgsccrkpi`, which would modify it) and credentials; approve restore proof sufficiency, rollback trigger/owner.
- **Migration history:** provide sources/access for evidence recovery or formally accept documented gaps; approve manual-only policy (no `db push --linked`) and any track-only-5 reconciliation approach.
- **Risk acceptance (if proceeding):** residual NOT TESTED — prod Auth/JWT runtime, prod partial-failure recovery, unexercised race permutations; accept manual/history-drift risks.
- **Deployment gate:** approve go/no-go, window, halt criteria. **No deployment recommended** unless both major blockers have credible, independently verified solutions.

## 6) Ordered deployment decision plan (only after approvals + verified blockers)
1. **Required recovery proof (gate):** independently verified full-project restore/rehearsal evidence (DB+Auth+Storage+roles/config/PITR) on isolated target; rollback point confirmed.
2. **Migration-history decision (gate):** owner-approved strategy for 339-ledger gaps (A+B evidence + D(1) manual-only/no `db push --linked`) and explicit handling of track-only-5.
3. **Owner approvals (explicit):** recovery sufficiency + rollback trigger/owner; history/strategy & risk acceptance (incl. residual NOT TESTED: prod Auth/JWT, prod recovery, unexercised races); window, credentials, go/no-go and halt criteria.
4. **Maintenance window & credentials:** approved low-traffic window, freeze, on-call owner; privileged prod DB + Supabase admin (tracking/backup/restore/Auth/Storage as needed); prod-equivalent Auth/JWT validation env.
5. **Pre-deployment checks (read-only):** hashes/manifest match approved artifacts; backup/restore proof ready; confirm no `reading_*` in prod, deps present, ledger state recorded.
6. **Five Reading migrations in exact order (manual, audited, `ON_ERROR_STOP`, stop on error):** `20261126000000_reading_foundation` → `20261126000100_reading_rpcs (1750a6eb…)` → `20261126000200_reading_seed_a1` → `20261126000210_reading_seed_a2` → `20261126000220_reading_seed_b1`.
7. **Accurate migration tracking:** record only these 5 versions accurately per approved strategy (no history falsification, no `db push --linked`).
8. **Frontend deployment (if approved):** deploy verified Reading UI build; no Vercel env/config changes unless separately approved.
9. **Student and staff live verification:** counts 60/580/360; authorized smoke (student start/save/submit/retake/idempotent), RLS denies anon/unauthorized, staff scope correct; **no Homework/other regressions**.
10. **Monitoring, halt criteria, and recovery actions:** monitor errors/latency; on verify failure, integrity risk, or halt trigger execute approved restore/rollback immediately and stop.

**Evidence:** `docs/READING_PG17_VALIDATION_EVIDENCE_2026-11-17.md`, `docs/READING_PRODUCTION_DEPLOYMENT_RUNBOOK.md`, `docs/READING_OWNER_DECISION_BRIEF.md`, `docs/READING_RECOVERY_STRATEGY.md`, `docs/READING_MIGRATION_HISTORY_STRATEGY.md`, `docs/READING_FINAL_RELEASE_REPORT.md`, `%TEMP%\opencode\{reading_final_apply.out,reading_concurrency.out,reading_grade_conc.out,rollback_check.out,reading_val_full.out}`.

**2026-11-18 (final review):** hashes/integration re-verified; `node --test` 69/69, `npm run build` pass. Missing migration SQL not recovered from git refs. No prod/2nd/Vercel/DB/tracking changes. **NOT DEPLOYED — NO-GO** pending verified recovery rehearsal + reconciled/approved migration-history handling + prod-equivalent validation/access.
