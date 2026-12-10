# Supabase Production Recovery — Final Report
**Date:** 2026-11-18 (checked)  
**Production:** `usqzcsoolkbuxyiiawmx` (Dave English Academy, org `sissbggppmrbajitixbd`, `ap-south-1`, `ACTIVE_HEALTHY`, PG 17.6.1.141, linked). **`houmgtsywbxtgsccrkpi`: untouched** (read-only backup parity check only).  
**Scope:** autonomous read-only investigation, preservation assessment, and isolated rehearsal attempt. **No production/2nd/Vercel/Auth/Storage/settings changes, no migrations applied/tracked, no purchases, no destructive actions, no secrets exposed/recorded.** (A `supabase db dump --dry-run` revealed connection details in tool output during investigation; **not recorded in any doc/repo**.)

## 1. What I investigated independently
| Area | Actions (read-only) | Result |
|---|---|---|
| Access/tooling | Repo linkage (`.temp` project-ref), env var **names** only, `.vercel/project.json` IDs redacted, CLI 2.109.1, WSL PG17 tools (`psql/pg_dump/initdb/pg_ctl` 17.12), Docker absent | **VERIFIED** available access/tooling; no local Supabase stack |
| Platform/backups | `supabase backups list --output json` for prod and (read-only) 2nd project | **VERIFIED:** both `walg_enabled: true`, `pitr_enabled: false`, `physical_backup_data: {}`, `backups: null` — **no listed backups/restore points** |
| Projects/functions/secrets/keys | `projects list/json`, `functions list`, `secrets list` (digests), `projects api-keys` metadata, `orgs list` | **VERIFIED (presence/metadata):** 8 active functions; 23 secret names; API key records/types/prefixes (values not recorded) |
| DB inventory | `db query --linked` / `inspect db table-stats` for version, schemas/tables, extensions, functions by schema, RLS, roles, triggers/FKs, grants sample, settings sample, migration ledger | **VERIFIED** (snapshots in `%TEMP%\opencode\recovery-2026-11-18\prod-evidence\`, no secrets): PG 17.6; 339 migrations latest `20261121000200`; schemas `auth 27, public 91, storage 10, realtime 10, vault 1, supabase_migrations 1`; extensions `pg_stat_statements 1.11, pg_trgm 1.6, pgcrypto 1.3, plpgsql 1.0, supabase_vault 0.3.1, uuid-ossp 1.1`; functions incl. public 278/storage 24/realtime 19/extensions 55/auth 4; RLS public 246/storage 4; roles incl. `postgres,supabase_admin,anon,authenticated,service_role,authenticator,storage/auth/realtime admins,pgbouncer`; triggers/FKs inventoried |
| Auth/Storage metadata | Count/metadata queries only (no user/object export) | **VERIFIED (counts/metadata):** auth users 57, identities 57, sessions 76, refresh tokens 1288; buckets `attachments` (private), `dictionary-audio` (public, mp3, 5.24MB), `game-content` (public, images, 4.19MB); ~254 objects (~162MB attachments, ~1.66MB game-content) |
| Subscription/plan/retention | CLI/API available to me | **UNKNOWN** (dashboard/billing not available) |

## 2. What I attempted to export/preserve
| Item | Action | Outcome |
|---|---|---|
| R1/R4 metadata preservation | Saved read-only catalog/ledger/backup/object/role/RLS/extension/trigger/FK evidence locally | **Completed (metadata only)** — `%TEMP%\opencode\recovery-2026-11-18\prod-evidence\` |
| R1 logical DB export (schema/data) | `supabase db dump --linked` (failed: Docker prerequisite for local path); direct `pg_dump`/`psql` via pooler and export scripts in WSL | **Not verified/completed:** no confirmed checksummed dump artifacts produced in this session |
| R2 Auth users/config | Counts/metadata only | **Not exported** (sensitive; no verified config/runtime capture) |
| R3 Storage objects | Bucket/object metadata & sizes only | **Not exported** (no object bytes downloaded) |
| R5 Settings/config/secrets | Names/presence only | **Not exported** (values unknown) |

## 3. Local restoration rehearsal
- **Target:** isolated disposable local PostgreSQL 17 on WSL (separate instance/DB concept; no `houmgtsywbxtgsccrkpi`, no existing DBs overwritten). **No purchase.**
- **Performed:** verified local PG17 binaries/service presence; attempted disposable cluster init/start/stop and DB dump/restore workflows multiple times.
- **Result:** **Not verified.** No persisted, checksummed dump and no independently verifiable restored database state/artifacts produced (commands/execution paths did not yield confirmed outputs). **No restoration evidence to claim.**

## 4. Verified (and not verified) by component
| Component | Verified | Status |
|---|---|---|
| **R1 PostgreSQL database** | Inventory, ledger, object/role/policy/extension/trigger/FK counts | **NOT TESTED** (no verified export/restore) |
| **R2 Auth users & config** | User/identity/session/token counts only | **NOT TESTED** |
| **R3 Storage buckets & objects** | Bucket/object metadata, counts, aggregate sizes | **NOT TESTED** |
| **R4 Roles/grants/functions/extensions/RLS/deps** | Catalog inventory | **PARTIAL inventory / NOT TESTED restore** |
| **R5 Project settings/config/secrets** | Names/presence (functions, secrets, keys, env var names) | **NOT TESTED** |

*A successful PostgreSQL restore does **not** constitute full Supabase recovery.*

## 5. Permissions/access unavailable or limiting
1. **Executable/verified dump+restore path not completed:** `supabase db dump` local flow required Docker; direct pooler-based export/WSL cluster orchestration did not produce verifiable artifacts in this session — **blocks R1/R4 verification**.
2. **Dashboard/plan/retention/restore UI:** unavailable — plan/retention **UNKNOWN** (CLI verified: PITR off, no listed backups).
3. **Sensitive/privileged exports:** Auth user/config details, Storage object bytes, secret/config values not exported (privacy/handling/verification constraints) — **blocks R2/R3/R5**.
4. **No Docker/`supabase/config.toml`:** blocks integrated local-stack rehearsal.

## 6. Can complete recovery be done without purchasing anything?
- **DB-only (R1/R4) verified recovery:** **Not verified now**, but **potentially feasible without purchase** if a working, authorized dump+restore execution path is used (local PG17 available; read access present). Current platform signals show **no listed backups and PITR disabled**.
- **Full Supabase recovery (R1–R5):** **Not verified** and cannot be claimed without successful, evidenced preservation/restore of Auth config/runtime elements, all Storage objects, settings/secrets/integrations, and/or confirmed managed restore capability (plan-dependent) — none demonstrated.

## 7. Exact remaining owner actions
1. **Enable a verifiable DB-only rehearsal:** authorize/execute (in an environment where it completes successfully) a read-only full logical DB export of `usqzcsoolkbuxyiiawmx` to secure local storage outside repo with SHA-256 manifest + restore into a **fresh disposable local PostgreSQL 17** DB and verify R1/R4. (No purchase; read-only source; sensitive local dump; no secrets in chat.)
2. **Dashboard (no secrets):** confirm plan tier, backup retention, and any restore/download options (CLI: PITR off, no backups listed).
3. **If fuller proof required:** authorize privacy-reviewed R2/R3 exports (Auth linkage/config inventory, Storage object manifests+bytes) and secure R5 handling (secret names/locations only in shared artifacts).
4. **If integrated rehearsal required:** approve Docker/local Supabase stack or other isolated target; keep `houmgtsywbxtgsccrkpi` excluded.

## 8. Completion criteria outcome
**Outcome C:** genuine execution/environment and access/permission blockers prevent verified full or verified partial (DB-restore) recovery at this time. Autonomous read-only investigation and metadata preservation were completed as far as permitted; export/restore verification was attempted but not completed; gaps precisely documented.

**Updated/created docs:** `docs/READING_SUPABASE_RECOVERY_OPTIONS_2026-11-18.md`, `docs/READING_SUPABASE_RECOVERY_REHEARSAL_PLAN.md`, `docs/READING_SUPABASE_RECOVERY_OWNER_ACTIONS.md`, `docs/READING_SUPABASE_RECOVERY_FINAL_REPORT.md`. **Production deployment remains outside this task.**

## 9. Security & recoverability addendum (2026-11-18, read-only)
- **Evidence added (preserved, no overwrites):** `docs/READING_SECURITY_RECOVERABILITY_ASSESSMENT_2026-11-18.md` with artifacts `C:\Users\miste\.local\dave-academy-recovery-2026-11-18\security-assessment-20261118-204500\{evidence,sql,logs}\`; fresh compat validation `restore-verify-20261118-compat-20261118-195948\{logs,evidence}\`; prior exports/plain restore untouched.
- **RLS/policy definition comparison (public):** prod vs compat catalog **246/246 MATCH** (name, table, command, roles, USING, WITH CHECK); public RLS enablement/FORCE RLS **91/91 MATCH**. 4 prod `storage.objects` policies excluded from CLI dump/compat restore.
- **Policy dependencies:** 63 policies depend on `auth.uid()`, 4 on `auth.role()`; 0 on `auth.jwt()`/JWT-claim settings/`auth.users` refs/storage refs in policy expressions (67/246 with any dep). Schema-level managed deps (e.g. `profiles_id_fkey -> auth.users`, storage-dependent view) remain.
- **Inventory (prod, read-only):** 31 roles, 22 memberships, 24 default privileges, 6 extensions (incl. `supabase_vault`), 2 publications, 250 policies (246 public/4 storage), 12,433 table grants (public 2,631), 4,011 routine grants, 1,687 schema grants, 537 function-security entries, 197 SECURITY DEFINER (192 public/3 storage/2 vault). CLI exports preserve included public DDL/policy/RLS/GRANT-REVOKE-OWNER-default-privilege/SECDEF definitions; roles dump limited (4 `ALTER ROLE` timeout statements); managed auth/storage/vault data/config/secrets/bytes and full role attributes/memberships not preserved/proven.
- **Functional RLS equivalence:** **NOT CLAIMED** (NULL auth stubs, placeholder roles). Additional isolated Supabase-equivalent tests required for real JWT/authenticated-user behavior, storage policies/runtime, helper/SECURITY DEFINER execution, and privilege boundaries.
- **Verdict update:** structural recovery of included public schema/policies/RLS and exported public rows is evidenced in isolation; **complete Supabase recovery remains NOT PROVEN** (Auth/Storage/Vault/secrets/roles-config/runtime/backups-PITR gaps). **Reading deployment remains NO-GO** until migration-history, Auth/JWT, recovery, and approval gates are resolved.

## 10. Currency re-verification (2026-11-21, read-only, post-restart)
- **Evidence added (preserved, no overwrites):** `docs/READING_SECURITY_ASSESSMENT_CURRENCY_CHECK_2026-11-21.md` with artifacts `C:\Users\miste\.local\dave-academy-recovery-2026-11-21\security-assessment-20261121-191343\{evidence,sql,logs}` (SHA-256 manifest included).
- **Result:** identical snapshot SQL re-run against production 2026-11-21 and field-level diffed against the preserved 2026-11-18 bundle: **zero security-catalog drift** — 250/250 policies (incl. USING/WITH CHECK), 91/91 public RLS/FORCE, 31/31 role attributes, 22 memberships, 386 function-security entries, grants, default privileges, extensions, publications all identical. Only deltas: platform-managed realtime daily partition rotation (ealtime.messages_2026_11_15..17 -> ..._22..24) and auth.refresh_tokens 1,288 -> 1,305 (session churn). Vault DB rows 0 visible (Nov-18 "23 secret names" were platform Edge Function secrets, names only).
- **Conclusion:** the 2026-11-18 security & recoverability assessment and its compat-restore comparison remain **current as of 2026-11-21**; compat restore correctly **not** re-run (see `restore-verify-20261121-191343-compat\NOT_RE_RUN_NOTE.txt`). **Reading deployment remains NO-GO** until migration-history, Auth/JWT, recovery, and approval gates are resolved. Flagged: recovery docs + Reading implementation still uncommitted in git.

## 11. Migration-history reconciliation update (2026-11-21, read-only)
- **Evidence added (preserved, no overwrites):** `docs/READING_MIGRATION_RECONCILIATION_2026-11-21.md` + artifacts `C:\Users\miste\.local\dave-academy-recovery-2026-11-21\migration-reconciliation\` (SHA-256 manifest included).
- **Result:** all 339 ledger versions classified using the ledger's own `statements` column (applied SQL, 262/339 rows): 256 PROVEN (245 content-exact), 14 PROVEN-LEDGER-ONLY (applied SQL recovered; local file drifted - 5 wholesale), 65 STRONGLY SUPPORTED (version-exact, statements empty), 3 MARKER-ONLY (out-of-band applies), 1 UNRECOVERABLE (`homework_grade_null_safety`; statements column empty = independent confirmation). The prior 68 unresolved: 64 now STRONGLY SUPPORTED, 1 PROVEN, 1 PROVEN-LEDGER-ONLY, 1 MARKER-ONLY, 1 UNRECOVERABLE. Ledger text carries cp437 mojibake (prod data verified clean).
- **Verdict impact:** **NO-GO reinforced** - local migration set is not a faithful applied-history record; `supabase db push --linked` remains prohibited. Verified-history reconstruction from ledger statements is now possible (owner-approval required). All other gates unchanged.

## 12. Migration-history reconstruction strategy (2026-11-21, proposal only)
- **Evidence added (preserved, no overwrites):** `docs/READING_MIGRATION_RECONSTRUCTION_STRATEGY_2026-11-21.md`.
- **Content:** compares (A) reconstructing local files from exact ledger statements (A1 archive now / A2 gated active-dir alignment), (B) verified baseline + reconciled-exceptions register with forward-only manual workflow, (C) controlled manual apply-and-track for unreconstructable exceptions (3 marker-only + 1 unrecoverable). Recommends A1+B now, A2 only after recovery-rehearsal gate + parse validation + scratch `migration list` + archived dry-run review + explicit approval. Includes the permanent Phase 3 workflow (fingerprint verification per apply, naming/timestamp controls, pre-deploy drift checks, safe apply procedure with UTF-8 statement verification, post-deploy checks, recovery runbook, recurrence guards).
- **No changes executed.** `supabase db push --linked` remains prohibited; Reading deployment remains NO-GO.
