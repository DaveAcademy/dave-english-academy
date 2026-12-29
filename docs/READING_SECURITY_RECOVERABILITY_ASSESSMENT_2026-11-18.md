# Supabase Security & Recoverability Assessment (Read-Only) — 2026-11-18

**Production:** `usqzcsoolkbuxyiiawmx` (Dave English Academy, `ap-south-1`, `ACTIVE_HEALTHY`, PostgreSQL `17.6.1.141`, linked). **Read-only assessment only.**  
**Compatibility restore evidence:** `C:\Users\miste\.local\dave-academy-recovery-2026-11-18\restore-verify-20261118-compat-20261118-195948\` and this assessment `C:\Users\miste\.local\dave-academy-recovery-2026-11-18\security-assessment-20261118-204500\` (`evidence/`, `sql/`, `logs/`). Prior plain restore preserved at `restore-verify-20261118-185230\`. **No existing exports/logs/databases/evidence overwritten.**

## Safety/compliance (observed)
- **No** production writes, migrations, SQL changes, `supabase db push`, or tracking changes.
- **No** changes to second project `houmgtsywbxtgsccrkpi`.
- **No** Vercel changes/deployments, **no** purchases/plan upgrades.
- **No** secret values retrieved/displayed/stored (role `rolconfig` presence recorded only as boolean where queried; secret/config values not exported).
- Local placeholder roles/functions are **not** assumed to reproduce production security or runtime behavior.

## Evidence sources (read-only)
| Source | What it provides |
|---|---|
| Prod `supabase db query --linked -o json` (2026-11-18) | `evidence/prod_policies.json`, `prod_rls.json`, `prod_core.json` (schemas/roles/memberships/extensions/publications/default privileges), `prod_table_grants.json`, `prod_routine_grants.json`, `prod_schema_grants.json`, `prod_func_security.json`, `prod_owners.json` |
| CLI exports (verified, existing) | `exports-secure/prod_usqzcsoolkbuxyiiawmx_schema_retry_20261118-182500.sql`, `..._data_20261118-180015.sql`, limited `..._roles_retry_20261118-181215.sql`, checksums/zip |
| Isolated compat restore catalog (fresh disposable PG17.12 cluster, stopped) | `evidence/compat_snapshot.json` (+ raw snapshots), restore logs/counts in assessment and compat-restore dirs |
| Parsed/diff artifacts | `evidence/security_recoverability_assessment.json`, `assessment_key_facts.json`, `dump_grants.json`, `dump_security_definer.json` |

## 1. Production vs compatibility-restore: public RLS policies (246)

**Compared fields:** `schemaname`, `tablename`, `policyname`, `permissive`, `roles` (normalized), `cmd` (normalized), `qual` (USING), `with_check`.  
**Result (public schema, catalog comparison):** **246/246 MATCH**, **0** only-in-prod, **0** only-in-compat, **0** field differences.

| Metric | Prod | Compat restore catalog |
|---|---:|---:|
| Policies (all schemas) | 250 | 246 |
| Policies (`public`) | 246 | 246 |
| Policies (`storage`, managed) | 4 | 0 |
| Public field diffs | — | 0 |

**Storage policies present in prod but excluded from CLI schema dump / compat restore:** `storage.objects` — `attachments_delete_admin` (DELETE), `attachments_insert` (INSERT), `attachments_read` (SELECT), `attachments_update` (UPDATE). These are **not** recovered by the public-schema compat restore.

**Caveat:** Catalog/definition equality does **not** imply functional equivalence. Compat restore used placeholder roles and NULL-returning auth stubs; runtime evaluation against real JWTs/identities was not tested.

## 2. RLS enablement and FORCE RLS (public tables)

**Result:** **91/91 public tables match** on `relrowsecurity` and `relforcerowsecurity`; **0 differences**.

| Metric | Prod | Compat |
|---|---:|---:|
| Public `pg_class` RLS rows compared | 91 | 91 |
| Differences (enablement or force) | — | 0 |

## 3. Grants, default privileges, role memberships, ownership, SECURITY DEFINER

### 3.1 Production inventory (read-only)
| Area | Evidence (prod) |
|---|---|
| Schemas | 127 entries incl. managed/app schemas (`auth`,`extensions`,`graphql`,`graphql_public`,`public`,`realtime`,`storage`,`supabase_migrations`,`vault`,`pgbouncer`, `pg_*`, many `pg_temp_*`/`pg_toast_temp_*`) |
| Roles | 31 (`anon`,`authenticated`,`authenticator`,`service_role`,`postgres`,`supabase_admin`, `supabase_auth_admin`,`supabase_storage_admin`,`supabase_realtime_admin`, `supabase_etl_admin`,`supabase_read_only_user`,`supabase_replication_admin`, `cli_login_postgres`,`dashboard_user`,`pgbouncer`, `supabase_privileged_role`, and `pg_*` system roles) — attributes/`has_rolconfig` recorded, **no values** |
| Role memberships | 22 (e.g. `authenticator`→`anon/authenticated/service_role`, managed admin/storage relationships, `pg_monitor`/`pg_read_all_*` chains, `cli_login_postgres`→`postgres`, etc.) |
| Extensions | 6: `pg_stat_statements 1.11 (extensions)`, `pg_trgm 1.6 (public)`, `pgcrypto 1.3 (extensions)`, `plpgsql 1.0 (pg_catalog)`, `supabase_vault 0.3.1 (vault)`, `uuid-ossp 1.1 (extensions)` |
| Publications | `supabase_realtime` (3 public tables: `message_attachments,message_reads,messages`); `supabase_realtime_messages_publication` (realtime partition tables, owner `supabase_admin`) |
| Default privileges | 24 entries across managed schemas (`auth`, `extensions`, `graphql`, `graphql_public`, etc.) |
| Table grants | 12,433 total; public 2,631 (`anon` 657, `authenticated` 658, `postgres` 658, `service_role` 658 by grantee counts) |
| Routine grants | 4,011 total; public 2,211 |
| Schema grants (usage privileges view) | 1,687 total; public 17 |
| Function security (non-system schemas) | 537 entries; **SECURITY DEFINER 197 total** (192 `public`, 3 `storage`, 2 `vault`) |
| Object owners | 89,895 catalog objects across schemas |

### 3.2 Compatibility restore inventory (local stubs)
| Area | Evidence (compat) |
|---|---|
| Schemas | Snapshot omitted explicit `schemas` field; environment used `public` + local stubs (`auth`,`storage`,`extensions`,`vault`) per restore procedure (not equivalent to prod managed schema set) |
| Roles | 21 (default `postgres`/`pg_*` + placeholder `anon,authenticated,service_role,authenticator,supabase_admin` NOLOGIN; no prod-equivalent secrets/attributes/memberships) |
| Role memberships | 3 (`pg_monitor` system chain only) |
| Extensions | 5 available/installed (`pg_stat_statements,pg_trgm,pgcrypto,plpgsql,uuid-ossp`); **`supabase_vault` absent** |
| Publications | 1 stub (`supabase_realtime`, 3 public tables) |
| Default privileges | 3 (`public` schema, owner `postgres`) |
| Table grants | 4,331 total; public 2,631 (`anon` 657, `authenticated` 658, `postgres` 658, `service_role` 658) — reflects restored dump GRANTs/stub defaults, **not proof of full managed-schema grant fidelity** |
| Routine grants | 7,830 total; public 1,111 (`postgres` 278, `service_role` 278, `authenticated` 260, `anon` 191, `PUBLIC` 104) — count differs from prod public (1,080); managed/runtime parity not proven |
| Schema grants (usage privileges view) | 1,137 total; public 268 (`anon/authenticated/postgres/service_role` 67 each) |
| Function security | 332 entries; **SECURITY DEFINER 192 (all `public`)** — `storage`/`vault` SECURITY DEFINER functions not restored |
| Object owners | 390 (public 384, auth 2, extensions 2, storage 2 stubs) |

### 3.3 What CLI exports do and do not preserve (evidence-backed)

| Artifact | Preserves (observed) | Does not preserve / not proven |
|---|---|---|
| Schema dump (`...schema_retry_20261118-182500.sql`, 768,647 B) | 246 `CREATE POLICY`, 89 RLS statements, 1262 `GRANT`, 174 `REVOKE`, 346 `OWNER TO`, 12 `ALTER DEFAULT PRIVILEGES`, included function/view/table/trigger/index/constraint/extension DDL in CLI scope, 192 SECURITY DEFINER function definitions in included scope | Managed schemas/data (`auth,storage,realtime,vault,supabase_migrations,graphql*` etc.) and their objects/policies; complete role inventory; passwords/secrets; full `rolconfig` values; Storage/Auth runtime objects outside included scope; unavailable extensions on target; project/runtime config |
| Roles dump (`...roles_retry_20261118-181215.sql`, 358 B) | 4 `ALTER ROLE ... SET statement_timeout` statements only (`anon,authenticated,authenticator,supabase_admin`) | `CREATE ROLE`, memberships/admin options, login/superuser/bypassrls/passwords/secrets, full attributes/`rolconfig`, other managed roles |
| Data dump (`...data_20261118-180015.sql`, 17,937,124 B) | 77 public table INSERT batches applied in restores (row presence for included public data) | Managed auth/storage data, sequences/setvals for managed targets, Storage object bytes, any excluded schema data |
| Backups/CLI metadata | `walg_enabled: true`, `pitr_enabled: false`, no listed backups/restore points (`backups: null`) | PITR, downloadable managed backup/restore points, retention/plan certainty (dashboard/billing unknown) |

## 4. Policy dependencies (public, 246 policies)

Scanned on prod policy expressions (crosschecked with compat/dump definitions):

| Dependency | Policies referencing | Notes |
|---|---:|---|
| `auth.uid()` | 63 | Identity-bound predicates; compat stub returns `NULL` |
| `auth.role()` | 4 | Role-claim predicates; compat stub returns `NULL` |
| `auth.jwt()` | 0 | — |
| `request.jwt` / `current_setting(...jwt claims...)` | 0 | — |
| `auth.users` table/ref | 0 | No direct policy refs; schema-level dependency exists via `profiles_id_fkey -> auth.users.id` |
| `storage.objects` / `storage.buckets` / `storage.foldername()` | 0 | No public policy refs; managed storage policies (4) excluded; view `homework_storage_orphan_candidates` depends on storage objects/functions (schema-level, stubbed in compat) |
| Any dependency | 67 | 179 policies have no direct `auth.*`/JWT/storage refs in expressions (may still rely on helper functions/roles/grants/context) |

## 5. Functional RLS equivalence — NOT claimed (required additional tests)

Local `auth.uid()/auth.role()/auth.jwt()/auth.email()` are **NULL-returning stubs**, auth/storage are minimal placeholder schemas/tables, and roles/memberships/grants/runtime are not Supabase-equivalent. **No functional RLS equivalence is claimed.**

Minimum additional tests required to validate real authenticated-user behavior (in an isolated, non-production, properly provisioned environment with real Supabase Auth/JWT semantics — not performed):
1. **Identity-positive/negative:** for each `auth.uid()`-dependent policy (63), verify allowed vs denied access for owning user, different authenticated user, `anon`, and `service_role` contexts as intended.
2. **Role-claim behavior:** for each `auth.role()`-dependent policy (4), verify behavior under correct/incorrect/missing JWT role claims.
3. **Auth function semantics:** validate `auth.uid()/role()/jwt()/email()` behavior with real session JWTs (not NULL stubs), including expired/invalid/missing tokens.
4. **Helper functions & SECURITY DEFINER:** test policies/functions that call app helpers (e.g. role/admin checks) under real identities; confirm 192 public SECURITY DEFINER functions behave correctly with restored grants/owners/search_path assumptions.
5. **Cross-object access:** verify FK- and join-dependent authorization paths (e.g. `profiles`↔`auth.users` linkage, student/teacher/admin relationships) with real `auth.users` data and constraints.
6. **Storage-linked behavior:** restore/validate 4 managed `storage.objects` policies, `storage.buckets/objects` data model, and Storage API semantics; test signed/public access paths as applicable.
7. **Grants/runtime parity:** test effective privileges for `anon/authenticated/service_role`/admin paths including memberships, default privileges, and bypass-RLS/service contexts in a Supabase-equivalent runtime.
8. **Regression/security negatives:** confirm cross-tenant reads/writes, privilege escalation, and unauthenticated access are denied where expected; compare against production-intended behavior with approved test fixtures.

## 6. Recovery-scope matrix (evidence-based)

| Component | Prod evidence | Export/preservation status | Isolated restore status (compat) | Recoverability / gap | Verdict |
|---|---|---|---|---|---|
| **Public schema** (tables/views/functions/triggers/indexes/constraints/policies/RLS) | 91 tables, 246 policies, 278 funcs, 21 triggers, 223 indexes, 131 FKs, RLS/FORCE known | Schema dump captures included public DDL/defs | **Structurally restored/matched** (246 policies, 91 RLS rows, 131 FKs, core objects) | Depends on managed stubs for some defs; runtime not equivalent | **Recoverable (structural, isolated) / runtime unproven** |
| **Public data** | 77 public insert targets in dump scope; prod counts drifted post-export on 8 tables | Data dump 77 public batches applied | **77/77 inserted, counts match dump/first-restore** | 8 prod-vs-snapshot deltas due to post-export live writes; managed data excluded | **Recoverable for included dump rows (isolated) / point-in-time delta noted** |
| **Auth** (users/identities/sessions/tokens/config/providers/secrets/JWT runtime) | 57 users/57 identities/76 sessions/1288 refresh tokens metadata counts (prior); managed schema excluded from DB dumps | Not preserved as restorable managed set by CLI DB dumps | **Not restored** (stubs only) | No auth config/secrets/runtime, no real identities/JWT behavior | **Not recoverable/proven from current artifacts** |
| **Storage** (buckets/policies/objects/bytes) | 3 buckets, ~254 objects, 4 managed storage policies (metadata evidence) | Object bytes/managed storage schema-policies not in DB dumps | **Not restored** (minimal stubs; 0 storage policies) | Bytes and managed policies/runtime missing | **Not recoverable/proven from current artifacts** |
| **Vault** | `supabase_vault 0.3.1`, `vault` schema, SECURITY DEFINER vault funcs in prod | Extension present in dump intent but unavailable locally; secrets not exportable | **Not restored** (`supabase_vault` unavailable) | Secrets/keys and extension unavailable | **Not recoverable/proven** |
| **Roles** | 31 roles with attributes/memberships/config presence | Roles dump limited (4 timeout ALTERs) | Placeholder NOLOGIN roles + defaults only | Missing roles/attrs/memberships/passwords/secrets/`rolconfig` | **Not recoverable/proven** |
| **Grants** | 12,433 table / 4,011 routine / 1,687 schema grants (all schemas) | GRANT/REVOKE statements in schema dump (included scope) | Public grant counts largely aligned in compat but managed-schema/runtime parity unproven | Managed schemas/memberships/ownership context differ | **Partially preserved (definitions) / full parity unproven** |
| **Secrets** | 23 secret names present (values not handled) | Not preserved | Not restored | Values/config handling out of scope and unavailable | **Not recoverable/proven** |
| **Realtime** | 2 publications (incl. admin/partition publication) | Partial publication refs in dump | Stub `supabase_realtime` (3 public tables) only | Managed realtime internals/partition publication not restored | **Partially structural / not proven** |
| **Extensions** | 6 incl. `supabase_vault` | 5 present in dump; target availability varies | 5 restored, **`supabase_vault` missing** | Vault extension unavailable | **Mostly recoverable except `supabase_vault`** |
| **Backups / PITR** | `walg_enabled: true`, `pitr_enabled: false`, `backups: null` | No listed managed restore points; CLI DB dumps only | N/A | No managed PITR/backup restore path evidenced | **Not available/proven** |
| **Runtime behavior** (AuthN/AuthZ, JWT, Storage API, Edge integrations, app behavior) | Live prod only (not testable here) | Not captured by DB dumps | Not reproducible with NULL stubs/placeholders | Requires Supabase-equivalent environment + real identities/config | **Not recoverable/proven** |

## 7. Minimum additional evidence needed for a complete Supabase recovery procedure

1. **Managed backup/PITR or approved substitute:** dashboard-confirmed plan/retention and any restorable backup/PITR point; or an explicitly approved full-project recovery path (no purchases/unauthorized changes). Current evidence: PITR off, no listed backups.
2. **Auth recovery evidence (R2):** complete, authorized export/restore plan for `auth.users` and related auth data, provider/config, JWT/session/MFA/email settings, and required secrets — with verification that logins/identities/tokens behave correctly (sensitive; handle outside chat/repo).
3. **Storage recovery evidence (R3):** all bucket definitions/policies and **object bytes** with integrity manifests, plus restore verification in a Supabase-compatible Storage runtime.
4. **Roles/secrets/config (R5, no values in docs):** authoritative inventory of roles/memberships/privileges, required secret names/bindings, project settings/API/Edge Function config, and Vercel env parity — verified in isolated restore target.
5. **Realtime/vault/platform internals:** restore/verification for realtime publications/admin-managed objects as needed and `supabase_vault`/vault secrets (or documented, approved exclusion).
6. **Functional validation:** execute the RLS/Auth/Storage/SECURITY DEFINER test plan above in an isolated Supabase-equivalent environment with real (non-stub) auth behavior and pass/fail evidence.
7. **Migration/deploy gates (pre-existing, still required):** reconcile migration-history parity (`homework_grade_null_safety` unrecovered; `20261106000000_exam_starts_at` non-canonical), obtain prod-equivalent Auth/JWT validation, and explicit privileged access/window/rollback approval before any deploy. `supabase db push --linked` remains unsafe while parity unresolved.

## 8. Verdict

- **Public RLS policy definitions (246, public schema):** **MATCH** between production catalog and compatibility restore catalog (name/table/command/roles/USING/WITH CHECK).
- **Public RLS enablement/FORCE RLS:** **MATCH** for 91 public tables.
- **Public-schema structural/data recovery (CLI-scoped):** **Demonstrated in isolated PG17 with documented local-only stubs** (per prior compat restore evidence).
- **Functional RLS/security equivalence:** **NOT ESTABLISHED** (NULL-returning auth stubs, placeholder roles/memberships, missing managed auth/storage/runtime/secrets/config).
- **Complete Supabase recovery:** **NOT PROVEN / NOT ACHIEVABLE from current DB-only CLI artifacts** due to managed Auth/Storage/Vault/roles-secrets-config/runtime gaps and no evidenced managed backup/PITR restore path.
- **Reading deployment:** **NO-GO** until all existing migration-history, Auth/JWT, recovery, and approval gates are resolved.
