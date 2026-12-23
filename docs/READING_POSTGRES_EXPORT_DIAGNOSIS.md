# PostgreSQL Export Diagnosis — Dave English Academy
**Date:** 2026-11-18  
**Scope:** read-only production PostgreSQL export investigation and non-destructive local restoration testing only. **No production/2nd-project/Vercel/Auth/Storage/migration-history/settings changes. No purchases. No credentials, connection strings, passwords, keys, or personal/student data recorded.**

**Production project:** `usqzcsoolkbuxyiiawmx` (Dave English Academy, `ap-south-1`, `ACTIVE_HEALTHY`, repo-linked). **Server:** PostgreSQL `17.6.1.141` on `aarch64` (verified via prior read-only CLI queries, 2026-11-18). **Second project `houmgtsywbxtgsccrkpi`: untouched.**

## 1. Objective and outcome
- **Objective:** obtain verified, checksummed production PostgreSQL exports (schema, data-only, roles) from `usqzcsoolkbuxyiiawmx` using the official Supabase CLI (Docker-backed), stored securely outside the repo, with per-file validation evidence. (Local restoration not executed in this step.)
- **Outcome (2026-11-18, post-Docker):** **PARTIALLY ACHIEVED (valid schema + data exports produced and verified; roles export produced but limited).** Docker Engine became operational and CLI dump execution completed for data and (on retry) schema and roles. **Two non-empty, structurally valid SQL dumps (schema-only and data-only) exist with recorded sizes/SHA256 and format checks;** the roles-only output is a small, CLI-filtered SQL fragment (not a complete custom-roles dump). Initial schema/roles attempts failed with container auth errors and left 0-byte files (not overwritten). **Not a complete Supabase project backup** (managed schemas/Auth/Storage/config excluded per Supabase CLI). Production and both Supabase projects remained unchanged (read-only exports). No local restoration performed yet.

## 2. Previous failure diagnosis (evidence: `%TEMP%\opencode\recovery-2026-11-18\`, prior session docs/logs)
Inspected prior artifacts: `prod-evidence\*` (read-only catalog/ledger/backup/object summaries), export/restore scripts (`do_export.sh`, `recovery_export.sh`, `run_pgdump_schema.sh`, `recovery_restore.sh`, `mk_cluster*.sh`, etc.), and placeholder/empty export files under `exports\`.

| Prior attempt | Observed failure | Root cause (as evidenced) |
|---|---|---|
| `supabase db dump --linked/--db-url ... -f <path>` (schema/data) | `failed to run docker. Docker Desktop is a prerequisite for local development...` (or dump not materialized to expected Windows path) | CLI 2.109.1 dump execution path in this environment requires Docker; **Docker unavailable**. Dry-run shows intended `pg_dump` script but execution is container-mediated. |
| Direct `pg_dump`/`psql` via pooler connection (WSL scripts) | No confirmed output files/checksums or verified restored artifacts; sessions ran long/terminated without verifiable dumps | Commands initiated against Supabase pooler but did not yield confirmed, completed dump files in expected locations; combined with connectivity behavior below, exports were **unverifiable/incomplete**. |
| Isolated local PG17 init/restore orchestration (WSL) | Cluster/init scripts showed quoting/path issues in early runs; later runs not evidenced as a persisted, verified restored dataset | Script portability/quoting issues and lack of a completed source dump prevented verified restore. |
| `supabase db query --linked` / backups/functions/secrets inventory | **Succeeded** | Management/CLI API path works with existing auth; distinct from direct Postgres client dump path. |

## 3. Environment and tool versions (verified 2026-11-18)
| Component | Version / status |
|---|---|
| Supabase CLI | `2.109.1` (Windows, scoop shim), project linked to `usqzcsoolkbuxyiiawmx` |
| OS / runtimes | Windows host; WSL `Ubuntu-24.04`; Node `v24.18.0`, npm `11.16.0` |
| WSL PostgreSQL client/server tools | `psql` 17.12, `pg_dump` 17.12, `pg_restore` 17.12, `pg_isready` 17.12; `/usr/lib/postgresql/17/bin/initdb` 17.12, `/usr/lib/postgresql/17/bin/pg_ctl` 17.12 (Ubuntu 17.12-1.pgdg24.04+1). `initdb/pg_ctl` not on default PATH but available by full path. |
| Windows-native PostgreSQL utilities | **Not installed** in prior checks; later discovered Scoop `psql/pg_dump/pg_restore` 18.7 (not used for final export; pooler libpq sessions non-completing in this env). |
| Docker | **Operational (post-setup):** Docker Desktop 29.9.3, Server 29.9.3, context `desktop-linux`, WSL 2 backend (kernel 6.18.58.1-microsoft-standard-WSL2), `docker-desktop` distro running. `hello-world` succeeded. (Earlier in this investigation Docker was unavailable.) |
| Dump container image (pulled by CLI) | `public.ecr.aws/supabase/postgres:17.6.1.141` (matches prod PG 17.6.1.141) |
| Local disposable restore target (verified, smoke only) | Isolated cluster `/tmp/recovery-iso-pg17-55434` (port `55434`, local socket, separate from existing local DBs), DB `recovery_verify_iso`, created/queried/stopped cleanly. Evidence: `C:\Users\miste\.local\dave-academy-recovery-2026-11-18\local-restore-verify\`. **No production data restored yet.** |
| Secure export directory | `C:\Users\miste\.local\dave-academy-recovery-2026-11-18\exports-secure\` (outside repo; exports present as documented in §11) |

## 4. Methods investigated and tested (A–F)

| Method | Test performed | Result | Notes |
|---|---|---|---|
| **A. `pg_dump` via Supabase connection pooler** (session pooler host, port 5432, project-ref user; `sslmode=require` tested) | TCP reachability (Windows/WSL) and `pg_isready -d <pooler-url>` succeeded (“accepting connections”). `psql` `select 1` and `pg_dump --schema-only --schema=public` (WSL 17.12, with timeouts/background probes) **hung with no stdout/stderr until timeout/kill** (exit 124 / manual timeout). | **Failed (non-completing).** | Pooler is reachable at TCP/auth-negotiation probe level but libpq query/dump sessions did not complete in this environment/network path within reasonable bounds; no partial dump file produced. |
| **B. Direct database connection** (`db.<project-ref>.supabase.co:5432`) | DNS/TCP/network checks (Windows name resolution failure for direct host; WSL IPv6 unreachable / no usable IPv4 route observed). `psql` attempt failed to connect. | **Not usable / unreachable** from this environment. | Direct host not exposed/reachable here; no authorized alternate direct endpoint available. |
| **C. Supabase CLI dump without Docker** | `supabase db dump --linked/--db-url ...` (and `--dry-run`), `--data-only/--schema` variants. | **Failed (Docker required for execution).** | CLI works for `db query`/metadata but dump execution path requires Docker in this setup. |
| **D. Windows-native PostgreSQL 17 utilities** | Searched PATH/common install locations for `pg_dump/psql/pg_restore`. | **Unavailable.** | Not installed on this host. |
| **E. WSL PostgreSQL 17 utilities** | Verified versions; used for connectivity probes and for isolated local cluster (`initdb/pg_ctl/psql/pg_restore` available). | **Available; export still blocked** by upstream connectivity/method (see A/B/C). Local restore tooling is functional. |
| **F. Other legitimate PostgreSQL-compatible methods** | Transaction pooler port 6543 probed (rejected: invalid user/db format for this use). `supabase db query` (Mgmt/CLI) confirmed read access but is **not** a pg_dump-equivalent full export mechanism. No other authorized DB endpoints/credentials (e.g. alternate pooler modes, read replica, SSH tunnel) available. | **No viable alternative identified.** | None produced a dump-capable, authenticated, completable path. |

**Compatibility/connection findings:** server PG 17.6 vs client tools 17.12 (compatible major). Pooler requires TLS-capable libpq usage (`sslmode=require` used in tests); reachability confirmed, but dump/query completion did not occur. Direct IPv4/IPv6 reachability to `db.<ref>` unavailable here. Privileges could not be fully exercised for dump because no dump session completed; catalog visibility was previously confirmed read-only via CLI `db query`.

## 5. Export artifact status (export objective, 2026-11-18)
| Item | Status | Evidence |
|---|---|---|
| Valid production database export(s) exist | **PARTIAL** | Non-empty, CLI-completed, structurally valid **schema-only** and **data-only** SQL dumps exist (exit 0, pg_dump headers/markers). **Roles-only** output exists but is a limited CLI-filtered fragment (not a full custom-roles dump). Initial 0-byte schema/roles files retained as failed artifacts. See §11. |
| SHA256 recorded/verified for generated files | **YES** (for files present) | SHA256 recorded in `SHA256SUMS_20261118-180015.txt` and `SHA256SUMS_verified_20261118-182500.txt`; per-file hashes in §11. |
| Archive/checksum package | **YES** | `prod_usqzcsoolkbuxyiiawmx_verified_exports_20261118-182500.zip` (verified schema+data+roles-retry + checksum file). |
| PostgreSQL archive validation (`pg_restore --list`) | **N/A (plain SQL)** | Exports are plain-text `.sql` (not custom/tar), so `pg_restore --list` not applicable; format/content validated via headers/markers/object counts/structure (see §11). |
| Local restoration/source comparison | **NOT PERFORMED** | Explicitly deferred (no restoration from production dumps executed). |

**Secure storage:** all exports under `C:\Users\miste\.local\dave-academy-recovery-2026-11-18\exports-secure\` (outside repo). No public uploads. No credentials/secrets/PII recorded in docs.

## 6. Source evidence available (for future comparison; read-only, 2026-11-18)
From prior verified CLI inventory (`%TEMP%\opencode\recovery-2026-11-18\prod-evidence\`): migrations **339** (latest `20261121000200`); schemas/tables incl. `auth 27, public 91, storage 10, realtime 10, vault 1, supabase_migrations 1`; extensions 6 (`pg_stat_statements 1.11, pg_trgm 1.6, pgcrypto 1.3, plpgsql 1.0, supabase_vault 0.3.1, uuid-ossp 1.1`); functions incl. public **278**; RLS policies public **246**, storage **4**; roles present (managed set); triggers/FKs inventoried; auth counts 57/57/76/1288; storage 3 buckets/~254 objects (metadata only). **PITR disabled, no listed backups** (verified). This is inventory evidence, not a restorable dump.

## 7. Limitations and exclusions
- **Historical (pre-Docker, §2–§4, §10.1):** dump sessions did not complete over available direct/pooler libpq paths and CLI dump required Docker; no export artifacts were produced in that phase.
- **Current export scope (§10.2, §11):** valid schema/data exports exist for CLI-included, non-managed content only. Supabase CLI `db dump` excludes managed/internal/platform schemas and certain objects (e.g. `auth`, `storage`, `realtime`, `vault`, `supabase_migrations`/internal migration tables, `graphql*`, `pg_*` internals and other CLI-managed exclusions per dry-run behavior). Roles retry output is limited (4 `ALTER ROLE` timeout settings only; no `CREATE ROLE`/`GRANT`).
- **Not a complete Supabase project backup / not proven:** Auth runtime/provider config & secrets (R2), Storage object bytes (R3), project settings/secrets/integrations/Vercel env (R5) and managed-schema data are not proven by these DB dumps. No local restoration or source-vs-restored comparison performed.

## 8. Security and safety compliance
- Production accessed **read-only** for inventory probes and Supabase CLI dump export; **no INSERT/UPDATE/DELETE, no schema/migration/history/Auth/Storage/settings/Vercel/2nd-project changes, no purchases, no destructive local operations on existing DBs.** No unnecessary Auth logins. No secrets/connection strings/passwords/keys or PII included in documentation or repo. CLI output reviewed/sanitized for logging (no credentials recorded). Exports stored locally outside repo only (no public upload).

## 9. Current status and remaining blockers
**Resolved blocker (dump execution):** Docker Desktop became operational and `supabase db dump --linked` completed successfully for at least schema and data exports against `usqzcsoolkbuxyiiawmx` (see §11). Prior pooler libpq hang/direct-DB reachability/CLI-no-Docker blockers are no longer the active constraint for these CLI dump paths.

**Remaining blockers/limitations (precise):**
1. **Not a complete Supabase project backup (by design of CLI dump):** Supabase CLI `db dump` excludes managed/internal/platform schemas and certain objects (e.g. `auth`, `storage`, `realtime`, `vault`, `supabase_migrations`/internal migration tables, `graphql*`, `pg_*`-style internals and other CLI-managed exclusions observed in prior dry-runs). **R2 Auth runtime/provider config & secrets, R3 Storage object bytes, R5 project settings/secrets/integrations are not proven by these DB dumps.**
2. **Roles export is limited:** `--role-only` output produced only `ALTER ROLE ... SET statement_timeout` statements for a subset of managed roles (4 statements) and **no `CREATE ROLE`/`GRANT`/membership definitions**; this is not a complete restorable custom-roles dump. Treat roles artifact as partial/informational.
3. **Initial failed attempts created 0-byte files:** schema/roles first-pass attempts exited with `failed to connect as temp role` in containerized flow but wrote 0-byte target files (exit 0/1 behavior observed across attempts); these were **not overwritten** and are retained as evidence. Subsequent retries to new timestamped files succeeded for roles (limited) and schema.
4. **Local restoration not yet performed:** no `psql`/restore into an isolated local DB from these production dumps and no source-vs-restored comparison executed yet (only prior PG17 smoke cluster verification). `pg_restore --list` not applicable (plain SQL).

**Minimum owner/access/environment needed for "complete verifiable dump + restore comparison":**
- If a fuller DB-level set is required: run/obtain (via authorized environment) any additional dumps needed for objects intentionally excluded by Supabase CLI (or a Supabase-supported full backup/PITR restore path) and place checksummed artifacts in `C:\Users\miste\.local\dave-academy-recovery-2026-11-18\exports-secure\` (no secrets in chat). **CLI exports alone cannot satisfy "complete Supabase project backup".**
- For restore comparison: use the verified schema+data SQL files here to restore into a fresh isolated local PG17 database (separate port/socket/path), capture logs, and compare object/count/integrity evidence against the source inventory in §6 (accounting for expected managed-schema exclusions).

## 10. Continuation attempts (2026-11-18)

### 10.1 Pre-Docker libpq/Scoop attempt (historical, superseded)
Windows-native PostgreSQL client tools (Scoop 18.7) were tested; pooler TCP/`pg_isready` reachable but libpq `psql/pg_dump` sessions did not complete, direct DB host unreachable, and `supabase db dump` required Docker. **No exports produced in that attempt.**

### 10.2 Docker-backed Supabase CLI export (executed, read-only)
- **Project:** `usqzcsoolkbuxyiiawmx` (linked). **CLI:** Supabase CLI `2.109.1` (Windows). **Docker:** Desktop 29.9.3 / Engine 29.9.3, WSL2 backend, image `public.ecr.aws/supabase/postgres:17.6.1.141`.
- **Export directory (secure, outside repo):** `C:\Users\miste\.local\dave-academy-recovery-2026-11-18\exports-secure\` (no overwrites of existing files).
- **Dry-run behavior (recorded from prior/CLI runs, redacted):** schema dump uses `--schema-only --quote-all-identifier --role "postgres"` with exclusions for managed/internal schemas/tables (incl. `auth`, `storage`, `supabase_migrations`, `realtime`, `vault`, `graphql*`, `pg_*`, etc.) and sed transforms; data dump uses `--data-only --column-inserts --rows-per-insert 100000 --schema "*"` with managed schema/table exclusions (e.g. `auth.schema_migrations`, `storage.migrations`, `supabase_functions.migrations`); roles dump uses `--role-only --no-role-passwords` with role exclusions. Exact Supabase-managed exclusion list is CLI-defined and not fully enumerated here.

**Commands executed (redacted):**
- `supabase db dump --linked -f <secure>\prod_usqzcsoolkbuxyiiawmx_schema_20261118-180015.sql` → exit 0 reported, **0 bytes** (failed-in-effect; initial attempt).
- `supabase db dump --linked --data-only -f <secure>\prod_usqzcsoolkbuxyiiawmx_data_20261118-180015.sql` → **exit 0, 17,937,124 bytes**.
- `supabase db dump --linked --role-only -f <secure>\prod_usqzcsoolkbuxyiiawmx_roles_20261118-180015.sql` → exit 0 reported, **0 bytes** (failed-in-effect; initial attempt).
- Retry `--role-only -f ..._roles_retry_20261118-181215.sql` → **exit 0, 358 bytes** (limited content).
- Retry schema `-f ..._schema_retry_20261118-181215.sql` → **exit 1**, `failed to connect as temp role` (redacted); no new file written (target not created in that attempt).
- Retry schema `-f ..._schema_retry_20261118-182500.sql` → **exit 0, 768,647 bytes** (valid schema dump).

## 11. Final export evidence (2026-11-18)

| Artifact (secure path basename) | Bytes | Lines | SHA256 | Result / validation notes |
|---|---:|---:|---|---|
| `prod_usqzcsoolkbuxyiiawmx_schema_20261118-180015.sql` | 0 | 0 | `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855` | **Failed/empty (not valid).** Initial schema attempt; 0-byte file left in place. |
| `prod_usqzcsoolkbuxyiiawmx_data_20261118-180015.sql` | 17,937,124 | 75,812 | `87bae167ca8e886f073ef64da6cbc99b4a157a79cee2b022c30d0ca7b1874c8b` | **Valid (plain SQL, data-only).** `-- Dumped from database version 17.6` / `-- Dumped by pg_dump version 17.6`; `SET session_replication_role = replica;` / `RESET ALL;`; restrict/unrestrict markers present. **85 `INSERT INTO` statements, 0 `COPY`** (column-inserts). Insert targets include **77 `public.*` tables** + managed `auth.*`/`storage.*` rows and `auth.refresh_tokens_id_seq` setval (see §12). Ends with newline; no truncation markers observed. |
| `prod_usqzcsoolkbuxyiiawmx_roles_20261118-180015.sql` | 0 | 0 | `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855` | **Failed/empty (not valid).** Initial roles attempt; 0-byte file left in place. |
| `prod_usqzcsoolkbuxyiiawmx_roles_retry_20261118-181215.sql` | 358 | 8 | `4350a72b5ec109888e740c17f3eb4da2fcd95ab73af26499538ed0bf615db543` | **Limited (not a complete roles dump).** Session SETs + **4 `ALTER ROLE ... SET statement_timeout`** only (anon/authenticated/authenticator/supabase_admin); **0 `CREATE ROLE`, 0 `GRANT`**. `RESET ALL;` present. |
| `prod_usqzcsoolkbuxyiiawmx_schema_retry_20261118-182500.sql` | 768,647 | 14,118 | `077daf9416b581bcdfc8b72a45a78b14aeb987470edf9cf48e51262da682d351` | **Valid (plain SQL, schema-only).** Session SETs, `COMMENT ON SCHEMA "public"`, 5 `CREATE EXTENSION` statements (pg_stat_statements→extensions, pg_trgm→public, pgcrypto→extensions, supabase_vault→vault, uuid-ossp→extensions), **91 `CREATE TABLE`, 247 functions, 246 policies, 18 triggers, 92 indexes, 510 `ALTER TABLE`, 3 views** (`game_points_effective`, `homework_storage_orphan_candidates`, `students_view`), 89 `ALTER TABLE ... ENABLE ROW LEVEL SECURITY`, 1262 `GRANT`, 174 `REVOKE`, 346 `OWNER TO` (postgres). Ends with newline; no truncation markers observed. Managed schemas excluded per CLI. |
| `SHA256SUMS_20261118-180015.txt` | 357 | 3 | `02c8f292ee0df337a2e082f8561e359ed9e0c15d2e04ed90bcb70bd0577fe382` | Initial 180015 checksum record (includes two 0-byte artifacts + data). |
| `SHA256SUMS_verified_20261118-182500.txt` | 369 | 3 | `602e89be9069c317f590c5fe1e620882ee8d6939a0d381a44c14788ffd311c67` | **Verified set:** schema_retry_182500 + data_180015 + roles_retry_181215. |
| `prod_usqzcsoolkbuxyiiawmx_verified_exports_20261118-182500.zip` | 2,981,746 | - | `79b7fa74d4c8e859dcbb4b9e7ad1f7e5c2fa33a2302c4c80ffc963fe6e6d8eb9` | Verified package (schema+data+limited roles + checksum file). ZIP opened/extracted successfully for verification; extracted member hashes match manifest where present. |
| `export_set_20261118-180015.txt` | 388 | 3 | `9ec6d80e05065155d553f90c5b72fa8d17e1541a34c586f520e2849400337c74` | Initial export set path manifest. |

## 12. Export validation and isolated restore evidence (2026-11-18, continuation)
**Validation (Phase 1, local/read-only):** independently recalculated SHA256 for all files in `C:\Users\miste\.local\dave-academy-recovery-2026-11-18\exports-secure\` matched recorded manifests; ZIP integrity verified (open + extract to `zip-verify-20261118-184900`, extracted hashes matched manifest entries). SQL inspection: schema/data are plain pg_dump-style outputs with expected session settings, non-empty content, complete tails (`RESET ALL;` in data), newline-terminated, no obvious truncation markers. **Not pg_restore-archive format** (`pg_restore --list` N/A).

**Restore order/dependencies identified:** (1) roles artifact is limited/informational (not required for DDL/data load); (2) restore **schema SQL** then **data SQL**; (3) Supabase-managed schemas/roles/extensions/auth-storage objects excluded from CLI scope must be expected missing in a plain local PG17 target (causes dependency errors/grants/policies/views/managed-data failures).

**Isolated restoration (Phase 2, plain):** new disposable PG17 cluster in WSL (`Ubuntu-24.04`, PG 17.12): `/tmp/recovery-prod-restore-20261118-185230-55460`, port **55460** (separate from host PG on 5432), unix socket only, db `recovery_prod_restore`, `initdb`/`pg_ctl start`/`createdb`/restore/`pg_ctl -m fast stop` completed; cluster **stopped cleanly**. No existing local databases overwritten. Evidence: `C:\Users\miste\.local\dave-academy-recovery-2026-11-18\restore-verify-20261118-185230\{logs,evidence}\*`.
- Schema restore (`psql -v ON_ERROR_STOP=0`): **1345 errors, 0 warnings**. Dominant categories: missing roles `authenticated`(477)/`service_role`(442)/`anon`(355), missing schema `auth`(58)/`extensions`(3), missing relation `public.homework_storage_orphan_candidates`(4)/`storage.objects`(1), extension `supabase_vault` unavailable(1), publication `supabase_realtime` missing(4).
- Data restore (`psql -v ON_ERROR_STOP=0`): **9 errors, 0 warnings**. Failed (managed/excluded): `auth.users`, `auth.identities`, `auth.sessions`, `auth.mfa_amr_claims`, `auth.one_time_tokens`, `auth.refresh_tokens`, `storage.buckets`, `storage.objects`, and `setval` for `auth.refresh_tokens_id_seq`. **77 `INSERT INTO public.*` batches succeeded**.

**Verification / comparison (Phase 3, read-only prod queries vs plain restore):**
- **Prod (read-only, 2026-11-18):** public tables **91**, views **3** (`game_points_effective`,`homework_storage_orphan_candidates`,`students_view`), functions **278**, triggers **21**, indexes **223**, policies **246**, FK **131**, PK **91**, unique **40**, CHECK **686** (info_schema), extensions **6** (`pg_stat_statements 1.11/extensions`, `pg_trgm 1.6/public`, `pgcrypto 1.3/extensions`, `plpgsql 1.0`, `supabase_vault 0.3.1/vault`, `uuid-ossp 1.1/extensions`), managed schemas present.
- **Restored (plain):** public tables **91**, views **2** (`homework_storage_orphan_candidates` missing), functions **278**, triggers **21**, indexes **223**, policies **151** (95 fewer), FK **130** (`profiles_id_fkey` missing), PK **91**, unique **40**, CHECK **686** (info_schema), extensions **2** (`pg_trgm`,`plpgsql`), RLS-enabled tables **89**, schemas `information_schema`,`public` only, default roles only.
- **Row counts (77 exported `public` tables):** **69 matched** restored/dump expectations vs prod-at-comparison; **8 differed** with prod higher by 1–10 at comparison time (`game_rounds` 12348/12347, `game_sessions` 9926/9925, `game_word_history` 9164/9154, `pet_checkins` 243/242, `student_learning_days` 260/259, `student_learning_events` 3071/3070, `student_pet_parts` 243/242, `student_xp_transactions` 3071/3070). Consistent with **post-export live prod writes** (read-only prod query after dump), not restore truncation.

**Classification (evidence-backed):**
- **Successfully restored (included scope):** 91 public tables, 77 public data-table INSERT batches, 278 functions / 21 triggers / 223 indexes / 91 PK / 40 unique / 686 checks, 130 FKs, 89 RLS-enabled tables, 2 views.
- **Missing/incomplete in plain restore:** managed schemas/data/objects (`auth`,`storage`,`realtime`,`vault`,`supabase_migrations`, graphql internals), `pg_stat_statements`/`pgcrypto`/`supabase_vault`/`uuid-ossp` placement-unavailable, view `homework_storage_orphan_candidates`, Supabase roles/grants/memberships, 95 policies, `profiles_id_fkey`, publication `supabase_realtime`, and 8 auth/storage data statements + 1 auth sequence setval.
- **95 missing RLS policies (classified from dump/log evidence):** of 246 dump policies, 38 specify `TO authenticated` and 208 have no explicit `TO`. All 95 missing in plain restore required Supabase-managed auth role/context and/or `auth.*` availability: **38** `TO authenticated` (28 role-only in clause, 10 also containing `auth.*` refs) and **57** with no explicit `TO` but containing `auth.*` refs (e.g. `auth.uid()` checks). 0 missing policies were independent of missing Supabase roles/auth dependencies; restored policies (151) were those without `TO`/`auth.*` refs. `profiles_id_fkey` (`profiles.id -> auth.users.id`) and `homework_storage_orphan_candidates` (`storage.objects`, `storage.foldername`) are managed-dependency failures, not public-schema-only DDL defects.

## 13. Compatibility-adjusted isolated restore (recoverability investigation, 2026-11-18)
**Goal:** classify recoverable public-schema failures vs Supabase-managed exclusions and, if recoverable, perform a second isolated restore with documented local-only compatibility adjustments. **No production access/changes, no exports re-run, no prior local DBs/evidence overwritten.**

**Evidence:** `C:\Users\miste\.local\dave-academy-recovery-2026-11-18\restore-verify-20261118-compat-20261118-195948\{logs,evidence}\*` (includes `compat_restore_summary.json`, `missing_policy_classification_95.txt`, `policy_classification_summary.json`, `object_comparison_summary.json`, rowcount comparisons).

**Cluster (new, disposable):** `/tmp/recovery-prod-compat-55462`, port **55462**, unix socket only, PG17.12, db `recovery_prod_compat`, init/start/stub/restore/evidence/stop completed (cluster stopped cleanly). No overwrite of `restore-verify-20261118-185230` or prior artifacts.

**Local-only compatibility adjustments (DDL-only, NOT Supabase recovery):** `CREATE ROLE anon,authenticated,service_role,authenticator,supabase_admin NOLOGIN`; `CREATE SCHEMA IF NOT EXISTS extensions,vault,auth,storage`; stub functions `auth.uid()/auth.role()/auth.jwt()/auth.email()` returning NULL (not JWT/runtime-equivalent); empty `auth.users(id)` table to satisfy `profiles_id_fkey`; minimal `storage.objects` stub + `storage.foldername(text)` stub for view dependency; `CREATE PUBLICATION supabase_realtime`; pre-created available extensions `pg_stat_statements 1.11`/`pgcrypto 1.3`/`uuid-ossp 1.1` in `extensions` and `pg_trgm 1.6` in `public`. **`supabase_vault` intentionally not installed (unavailable in local PG17).** No production auth/storage data, secrets, grants/memberships/passwords, or managed runtime config loaded.

**Results:** schema **1 error / 0 warnings** — only `extension "supabase_vault" is not available` (`CREATE EXTENSION IF NOT EXISTS "supabase_vault" WITH SCHEMA "vault"` at schema line 41). Data **9 errors / 0 warnings** — managed targets remain unrestorable as real managed data with minimal stubs: `auth.users` (stub missing column `instance_id`), `auth.identities`, `auth.sessions`, `auth.mfa_amr_claims`, `auth.one_time_tokens`, `auth.refresh_tokens`, `storage.buckets`, `storage.objects` (stub missing column `owner_id`), `auth.refresh_tokens_id_seq` setval. **77/77 `INSERT INTO public.*` batches succeeded.**

**Recovered vs first plain restore:** schema errors **1345→1**; policies **151→246** (+95, all dump policies present); views **2→3** (`homework_storage_orphan_candidates` recovered); FKs **130→131** (`profiles_id_fkey` recovered). Public objects now match included dump/prod-public scope: tables **91**, views **3**, functions **278**, triggers **21**, indexes **223**, policies **246**, FK **131**, PK **91**, unique **40**, CHECK **686**, RLS-enabled **89**. Extensions present: `pg_stat_statements 1.11 (extensions)`, `pg_trgm 1.6 (public)`, `pgcrypto 1.3 (extensions)`, `plpgsql 1.0`, `uuid-ossp 1.1 (extensions)`; `supabase_vault` absent.

**Data comparison:** 77/77 exported public insert targets matched first-restore/dump-expected counts (no truncation evidence). Earlier read-only prod snapshot showed 8/77 prod-higher by +1..+10 at comparison time (post-export live writes); compat restore did not alter exported public row data.

**Separation of failures:**
- **Recoverable in isolated PG17 for included public-schema scope (with documented stubs):** role-dependent `GRANT/ALTER/OWNER`/policy DDL, auth-function-referencing RLS policies, `profiles_id_fkey`, `homework_storage_orphan_candidates`, `supabase_realtime` publication reference, and available extensions/schema placement.
- **Not recoverable/proven (Supabase-managed or unavailable):** `supabase_vault`; real `auth.*`/`storage.*` schemas-data-sequences-semantics; Supabase role grants/memberships/passwords/secrets; Auth runtime/provider config & secrets (R2); Storage object bytes/buckets (R3); project settings/secrets/integrations/Vercel env (R5); PITR/backups/listed restore points (not available per prior evidence). Auth/storage stubs are structural/DDL-only and do **not** validate RLS runtime behavior, authentication, or application correctness.

**Conclusion:** CLI-scoped public-schema export is **recoverable to structural/object/row parity for included public data** in an isolated PG17 environment with documented local compatibility adjustments. **Full Supabase project recovery is NOT proven** from these DB-only exports; managed components remain excluded/unverified. Production and second project unchanged. Reading release remains **NO-GO**.

