# Supabase Production Recovery Options (Autonomous Assessment, 2026-11-18)

**Production:** `usqzcsoolkbuxyiiawmx` (Dave English Academy, org `Dave English Academy`/`sissbggppmrbajitixbd`, `ap-south-1`, `ACTIVE_HEALTHY`, PG `17.6.1.141`, repo-linked) — **VERIFIED** via existing local Supabase CLI auth + read-only CLI/DB queries.  
**Second project:** `houmgtsywbxtgsccrkpi` (homework-test) — **UNTOUCHED** (only read-only `backups list` queried for parity evidence).  
**Scope:** pre-deploy recovery assessment only. **No production/2nd/Vercel/Auth/Storage/settings changes, no migrations applied/tracked, no purchases, no destructive actions, no secrets recorded/exposed.**

## 0. Independently investigated (evidence)
| Area | Method (read-only) | Result |
|---|---|---|
| CLI auth/projects | `supabase --version` (2.109.1), `projects list/json` | **VERIFIED:** authenticated; `usqzcsoolkbuxyiiawmx` linked; `houmgtsywbxtgsccrkpi` present but untouched |
| Backups/PITR (prod) | `supabase backups list --project-ref usqzcsoolkbuxyiiawmx --output json` | **VERIFIED:** `walg_enabled: true`, `pitr_enabled: false`, `physical_backup_data: {}`, `backups: null` (no listed backups/restore points) |
| Backups/PITR (2nd, read-only) | `supabase backups list --project-ref houmgtsywbxtgsccrkpi --output json` | **VERIFIED:** `walg_enabled: true`, `pitr_enabled: false`, `backups: null` (untouched) |
| DB identity/ledger | `db query --linked` (version, migration count/max) | **VERIFIED:** PostgreSQL 17.6; 339 migrations, latest `20261121000200` |
| Schema/objects inventory | catalog queries: schemas/tables, extensions, functions by schema, RLS counts, roles, triggers/FKs summaries, table-stats, grants sample | **VERIFIED:** tables `auth 27, public 91, storage 10, realtime 10, vault 1, supabase_migrations 1`; extensions `pg_stat_statements 1.11, pg_trgm 1.6, pgcrypto 1.3, plpgsql 1.0, supabase_vault 0.3.1, uuid-ossp 1.1`; functions incl. `public 278, storage 24, realtime 19, extensions 55, auth 4`; RLS `public 246, storage 4`; roles incl. `postgres, supabase_admin, anon, authenticated, service_role, authenticator, storage/auth/realtime admins, pgbouncer`; triggers/FKs present |
| Auth/Storage inventory | count/metadata queries (no user/object export) | **VERIFIED (counts/metadata):** auth users 57, identities 57, sessions 76, refresh tokens 1288; 3 buckets (`attachments` private, `dictionary-audio` public mp3/5.24MB, `game-content` public images/4.19MB), ~254 objects (~162MB attachments, ~1.66MB game-content) |
| Edge functions/secrets/keys | `functions list`, `secrets list` (digests only), `projects api-keys` metadata | **VERIFIED (presence/names/types):** 8 active functions; 23 secret names present (values not recorded); legacy/publishable/secret key records exist (values not recorded) |
| Local infra/config names | Windows+WSL Ubuntu-24.04, `psql/pg_dump/initdb/pg_ctl` 17.12, Docker absent; repo env var names / `.vercel` linkage (IDs redacted) | **VERIFIED/PARTIAL:** local PG17 tooling available, no Docker/local Supabase stack; config/secret **values** unknown |
| Preservation exports | `supabase db dump` (failed: Docker prerequisite), direct `pg_dump`/`psql` via pooler and isolated WSL PG17 init/restore attempts | **NOT VERIFIED/INCOMPLETE:** no confirmed checksummed dump files and no verified restored database artifacts produced (CLI `db query` works; direct pooler/WSL orchestration did not yield verifiable outputs in this session) |
| Evidence saved (local, no secrets) | `%TEMP%\opencode\recovery-2026-11-18\prod-evidence\*` | Catalog/backup/ledger/auth-storage counts/metadata snapshots (read-only) |

**UNKNOWN (no available access/tooling):** subscription/plan tier & billing, managed logical-backup retention/download UI, actual restorable backup points, Auth provider/config/secrets/SMTP/JWT/session/MFA config, Storage object bytes (not downloaded), project settings/API/edge config beyond presence, Vercel live env values, anything requiring dashboard-only or higher privilege.

## 1. Backup capabilities — documented vs project (checked 2026-11-18)

| Capability | Documented (official) | Project status |
|---|---|---|
| WAL/physical backup flag | Platform-managed per plan | **VERIFIED:** `walg_enabled: true` |
| Listed backups / restore points | Visible/downloadable when available | **VERIFIED:** `backups: null`, `physical_backup_data: {}` — **none listed** |
| PITR | Add-on (Pro/Team/Enterprise), WAL-based | **VERIFIED:** `pitr_enabled: false` |
| Automatic daily backups & retention | Plan-dependent (e.g. Pro 7d/Team 14d/Enterprise up to 30d), dashboard | **UNKNOWN** (plan/dashboard unconfirmed) |
| Logical export (`db dump`/`pg_dump`) | Possible with authorized DB access | **PARTIAL:** access/tooling exist; **completed verified export: no** |
| Auth/Storage/config/secrets | DB tables vs config/secrets/objects split; objects not in DB backups | **PARTIAL inventory; exports/restore unverified** |

**Distinctions:** logical DB dump ≠ managed backup/PITR restore ≠ full Supabase recovery (DB + Auth runtime/config + Storage objects + settings/secrets/integrations).

## 2. No-cost recovery alternatives (actual status)

| Alternative | Preserves | Gaps | Possible | Tested | Suitability |
|---|---|---|---|---|---|
| Logical DB export (`supabase db dump`/`pg_dump`) | Schema/data/roles as permitted | Storage bytes, Auth config/secrets, settings/keys, managed-role fidelity | Yes (partial) | **Attempted, not verified** | Necessary, not proven |
| Local PostgreSQL 17 restore (WSL, no purchase) | DB content/logic/RLS/migrations behavior if restored | No Supabase Auth/Storage services/config/secrets | Yes (DB-only) | **Attempted, not verified** | Best no-cost DB path, unproven |
| Local Supabase stack | PG+Auth+Storage approximation | Parity/import complexity; needs Docker/config | Conditional | **No** (Docker/config absent) | Infeasible now |
| Auth export/restore | User/identity/linkage partial | Provider secrets, sessions/MFA, full fidelity | Partial | **No** (counts only) | Insufficient alone |
| Storage objects preservation | Buckets/metadata + bytes if downloaded | Transfer/access controls | Conditional | **No** (metadata only) | Required for R3, not done |
| Config/secrets inventory | Names/presence/structure | Secret values, dashboard-only | Partial | **Partial** | Required for R5, incomplete |
| Repo/prior artifacts | Migrations/catalog history | Not a live verified backup | Adjunct | **Reviewed** | Insufficient |

## 3. R1–R5 status
| Component | Export/preserve | Independent restore | Status |
|---|---|---|---|
| R1 DB schema/data | Possible; not completed/verified | Possible to local PG17; not verified | **NOT TESTED** |
| R2 Auth users/config | Counts only | Complex/unproven | **NOT TESTED** (partial inventory) |
| R3 Storage buckets/objects/metadata | Metadata/counts only | Not attempted | **NOT TESTED** (partial inventory) |
| R4 Roles/grants/extensions/functions/triggers/RLS/deps | Inventory verified | Not verified | **PARTIAL inventory / NOT TESTED restore** |
| R5 Project settings/config/secrets | Names/presence only | Not attempted | **NOT TESTED** |

## 4. No-purchase restoration target
- **Local PostgreSQL 17 (WSL): AVAILABLE** for DB-only rehearsal; **no verified restore completed**.
- **Supabase local stack: NOT AVAILABLE** (Docker/config). **Other infra: UNKNOWN.** **`houmgtsywbxtgsccrkpi`: EXCLUDED.**
- **Managed PITR/listed backups: not evidenced** (`pitr_enabled false`, `backups null`); plan/retention **UNKNOWN**.

## 5. Cheapest viable path (no purchase)
1. Complete a **verified, checksummed read-only logical DB export** and **restore to a fresh disposable local PG17** for R1/R4 evidence (requires successful dump/restore execution in a working environment).
2. Obtain **dashboard confirmation** of plan/retention/restore options (CLI shows no backups, PITR off).
3. If fuller recovery needed: authorized, privacy-reviewed R2/R3/R5 preservation and, if feasible, integrated rehearsal target (no purchase ≠ no setup/approval).

## 6. Final assessment
**Verdict: RECOVERY POSSIBLE BUT NOT TESTED.** Strong inventory and negative backup signals verified (`pitr_enabled false`, no listed backups); **no completed export, no verified restore, no R1–R5 restoration proof**. DB-only proof, if later achieved, ≠ full Supabase recovery.

## 7. Exact next actions / blocker
- **Technical/execution blocker:** produce and verify checksummed DB dump(s) and isolated local PG17 restore (R1/R4) — attempted but not verifiable in this session (direct pooler dump/WSL cluster orchestration yielded no confirmed artifacts; `supabase db dump` path required Docker). Needs a successful execution path/environment or approved alternative export method.
- **Owner (no secrets in chat):** (1) confirm plan/backup retention/restore options in dashboard; (2) authorize/enable a verifiable DB-only export+restore run in a suitable environment; (3) if required, authorize privacy-reviewed R2/R3/R5 exports and/or integrated target. **Do not use `houmgtsywbxtgsccrkpi`.**

## References (official, checked 2026-11-18)
- https://supabase.com/docs/guides/platform/backups
- https://supabase.com/pricing
- https://supabase.com/docs/guides/local-development/cli/getting-started
- https://supabase.com/docs/reference/cli/supabase-db-dump
- https://supabase.com/docs/guides/auth/managing-user-data
- https://supabase.com/docs/guides/storage/serving/downloads

## 8. Security & recoverability addendum (2026-11-18, read-only)
- **New evidence (no prod writes/overwrites):** `docs/READING_SECURITY_RECOVERABILITY_ASSESSMENT_2026-11-18.md`, assessment artifacts `C:\Users\miste\.local\dave-academy-recovery-2026-11-18\security-assessment-20261118-204500\{evidence,sql,logs}\`, compat restore evidence `C:\Users\miste\.local\dave-academy-recovery-2026-11-18\restore-verify-20261118-compat-20261118-195948\{logs,evidence}\` (preserved alongside prior `restore-verify-20261118-185230` and exports).
- **Public RLS/policy recoverability (structural):** prod vs compat catalog comparison **246/246 public policies MATCH** on name/table/command/roles/USING/WITH CHECK; **91/91 public tables MATCH** on RLS enablement and FORCE RLS. Prod also has 4 managed `storage.objects` policies not in CLI schema dump/compat restore.
- **Dependencies:** 67/246 public policies reference `auth.uid()` (63) or `auth.role()` (4); no policy expressions reference `auth.jwt()`, request/JWT-claim settings, `auth.users`, or storage objects/buckets/foldername. Schema-level managed deps remain (e.g. `profiles_id_fkey -> auth.users`, storage-dependent view).
- **Grants/roles/ownership/SECDEF inventory:** prod 31 roles/22 memberships/24 default privileges, 12,433 table grants (public 2,631), 4,011 routine grants, 1,687 schema grants, 537 function-security entries with 197 SECURITY DEFINER total (192 public/3 storage/2 vault). Compat restore (stubs) differs materially in roles/memberships/default privileges/managed schemas/SECDEF coverage; CLI schema dump preserves GRANT/REVOKE/OWNER/DEFAULT PRIVILEGES/policy/RLS/SECDEF definitions in included scope, roles dump is limited (4 `ALTER ROLE ... SET statement_timeout` only), and managed auth/storage/vault/realtime internals, secrets/config, and object bytes are not preserved/proven.
- **Functional equivalence:** **NOT CLAIMED** (local auth stubs NULL; placeholder roles/memberships). Real JWT/authenticated-user, storage, and helper/SECURITY DEFINER runtime tests required in Supabase-equivalent isolated environment.
- **Updated verdict:** CLI-scoped **public-schema structural + included public-data recovery demonstrated in isolation**; **complete Supabase recovery NOT proven** (Auth runtime/config/data, Storage bytes/managed policies, Vault/secrets, full roles/grants/memberships/config, backups/PITR, runtime behavior). **Reading deployment remains NO-GO** pending migration-history, Auth/JWT, recovery, and approval gates.
