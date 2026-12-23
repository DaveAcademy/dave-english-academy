# Supabase Production Recovery Rehearsal Plan (R1–R5)
**Date:** 2026-11-18 (checked)  
**Production:** `usqzcsoolkbuxyiiawmx` — **no production/2nd/Vercel/Auth/Storage/settings changes.** **`houmgtsywbxtgsccrkpi` untouched** (read-only backup check only).

## 1. Purpose, rules, execution status
- Goal: repeatable, independently verifiable R1–R5 rehearsal (no purchase), non-destructive and isolated.
- **Executed (read-only, verified):** access/tooling audit; `supabase backups list` (prod+2nd: `pitr_enabled false`, `backups null`, `walg_enabled true`); full DB/Auth/Storage/roles/functions/triggers/FKs/RLS/extensions/ledger inventory via `db query`/`inspect`; functions/secrets/keys presence; local PG17 tooling confirmed. Evidence in `%TEMP%\opencode\recovery-2026-11-18\prod-evidence\` (no secrets/data dumps).
- **Attempted, not verified:** logical DB schema exports and disposable local PG17 cluster init/restore (WSL `pg_dump`/`psql`/`initdb`/`pg_ctl`) — **no confirmed checksummed dump files and no verified restored DB artifacts** produced in this session; `supabase db dump` to local path blocked by missing Docker. **No restoration claim.**
- **Not tested:** R2 sensitive export/restore, R3 object-byte preservation/restore, R5 full config/secret export/restore, integrated Supabase local stack.

## 2. Prerequisites / blockers
| Prereq | Status |
|---|---|
| CLI auth/read inventory | **Available (verified)** |
| Managed backup/PITR evidence | **Verified negative signals:** PITR off, no listed backups; plan/retention **unknown** |
| Verified DB export (checksummed) | **Not achieved** (execution/environment/tooling path issue) |
| Verified isolated PG17 restore | **Not achieved** |
| Privacy-reviewed Auth/Storage/config export access | **Not executed** |
| Docker + `supabase/config.toml` for local stack | **Unavailable** |

## 3. Targets (no-purchase)
| Target | Feasible | Tested |
|---|---|---|
| Local PostgreSQL 17 (WSL 17.12) | Yes (DB-only) | **Attempted, not verified** |
| Supabase local stack | No now | No |
| Other isolated infra | Unknown | No |
| `houmgtsywbxtgsccrkpi` | **Excluded** | No |

## 4. Procedures & actual results

### R1 — Database schema & data
- **Design:** credentialed `pg_dump`/`supabase db dump` (schema+data variants) → SHA-256 manifest; restore to fresh disposable PG17; verify object parity, counts/hashes, FK/constraints, ledger, RLS/grants, queries.
- **Actual:** rich inventory verified (91 public tables, 339 migrations, 278 public functions, 246 public policies, etc.). **Export/restore not verified → NOT TESTED.**

### R2 — Auth users & relevant config
- **Design:** authorized user/identity/linkage + non-secret config inventory; cautious restore (DB/runtime fidelity limits).
- **Actual:** counts only (57/57/76/1288). **NOT TESTED.**

### R3 — Storage buckets, objects, metadata
- **Design:** bucket/policy inventory, full object download + per-object hashes, isolated reupload/verify.
- **Actual:** 3 buckets/254 objects metadata & size summaries only. **NOT TESTED.**

### R4 — Roles, grants, extensions, functions, triggers, RLS, deps
- **Design:** R1 dump + catalog diffs and smoke checks.
- **Actual:** inventory verified (roles, 6 extensions, triggers/FKs, policies/functions). **NOT TESTED (restore).**

### R5 — Project settings, config, relevant secrets
- **Design:** dashboard/config inventory, env/Vercel mapping, secret **names** only in docs; secure handling of values.
- **Actual:** 8 functions, 23 secret names, key record types/names, env var names present — **values/config unknown. NOT TESTED.**

## 5. Evidence (this run)
- `%TEMP%\opencode\recovery-2026-11-18\prod-evidence\`: read-only snapshots (backups JSON for prod/2nd, schemas/extensions/functions/roles/RLS/triggers/FKs/table-stats, ledger summary, auth/storage counts & bucket metadata, grants/settings samples, public object lists). No secrets, no user/object dumps.
- No verified export directory/artifacts.

## 6. Safe next execution order (when unblocked)
1. Produce verified checksummed DB export(s) in a working, authorized environment → isolated local PG17 restore → R1/R4 verification.
2. Dashboard plan/retention/restore confirmation.
3. Privacy-reviewed R2/R3 exports/manifests and R5 inventory (secure handling).
4. Integrated rehearsal only with approved runtime/config. Record PASS/FAIL/PARTIAL/NOT TESTED with manifests.

## 7. Stop conditions
- Missing auth/access, unverified outputs, integrity/sensitivity concerns, or any risk to prod/existing envs. DB-only ≠ full Supabase recovery.

## References (official, checked 2026-11-18)
- https://supabase.com/docs/guides/platform/backups
- https://supabase.com/pricing
- https://supabase.com/docs/reference/cli/supabase-db-dump
- https://supabase.com/docs/guides/auth/managing-user-data
- https://supabase.com/docs/guides/storage/serving/downloads
