# PostgreSQL Restore Verification — Dave English Academy
**Date:** 2026-11-18  
**Scope:** isolated local PostgreSQL 17 restoration verification (non-destructive). **No production/2nd-project/Vercel/Auth/Storage/migration-history/settings changes. No purchases. No credentials or personal/student data recorded.**

**Target (production source):** `usqzcsoolkbuxyiiawmx` (PostgreSQL 17.6.1.141). **Local environment:** WSL Ubuntu-24.04, PostgreSQL 17.12 (`/usr/lib/postgresql/17/bin/*`).

## 1. Definition of Done - status
| # | Requirement | Status | Notes |
|---|---|---|---|
| 1 | Valid production database dump exists | **PARTIALLY MET** | Valid, checksummed schema-only and data-only plain-SQL exports (CLI-included, non-managed scope) exist and were restored twice in isolation. Roles artifact limited; initial 0-byte schema/roles files invalid. **Not a complete Supabase project backup.** |
| 2 | Checksum verified | **MET (for produced artifacts)** | SHA256s in `exports-secure` matched recorded manifests; ZIP integrity/extraction verified (see diagnosis §11–§12). |
| 3 | PostgreSQL archive validation passes | **N/A (plain SQL) / PARTIAL** | Plain `.sql` dumps (`pg_restore --list` N/A). Structure/content validated; logical restore executed with documented errors/gaps. |
| 4 | Isolated local PostgreSQL 17 restoration succeeds | **PARTIALLY MET** | Plain restore: 1345 schema / 9 data errors but 77 public INSERTs applied and core public objects present. Compatibility-adjusted restore: **1 schema error** (`supabase_vault` unavailable) / **9 data errors** (managed auth/storage targets only), all 77 public INSERTs applied, public dump objects fully present. |
| 5 | Important source and restored database objects compared | **MET (included public scope, with managed gaps)** | Compared schemas/tables/views/functions/triggers/indexes/constraints/FKs/RLS/policies/extensions/roles and row counts for 77 exported public tables across plain and compat restores vs read-only prod evidence. Compat restore matches public dump/prod-public object counts; managed auth/storage/runtime components excluded/unproven. |
| 6 | Restoration evidence documented | **MET** | `restore-verify-20261118-185230` (plain) and `restore-verify-20261118-compat-20261118-195948` (compat) logs/evidence preserved; docs updated. |
| 7 | Production remains unchanged | **MET** | Read-only inventory/comparison evidence only; isolated local restores only; no prod/2nd-project/Vercel/Auth/Storage/migration-history/settings changes. |

**Overall:** **FULL RECOVERY SUCCESS NOT CLAIMED.** Included CLI-scoped public-schema data/objects are restorable to structural/object/row parity in isolated PG17 with documented local compatibility stubs. **Full Supabase project recovery is not proven** (managed auth/storage/vault/secrets/config/bytes/PITR excluded or unavailable). Reading remains **NO-GO**.

## 2. Isolated restoration targets (non-production)
- **Smoke target (prior):** `/tmp/recovery-iso-pg17-55434`, port 55434, db `recovery_verify_iso`, PG17.12, unix socket only, created/stopped cleanly. Evidence: `C:\Users\miste\.local\dave-academy-recovery-2026-11-18\local-restore-verify\`.
- **Plain restore:** `/tmp/recovery-prod-restore-20261118-185230-55460`, port **55460**, db `recovery_prod_restore`, PG17.12 (`initdb`→configure→start→createdb→restore→stop fast). No existing DBs overwritten. Evidence: `C:\Users\miste\.local\dave-academy-recovery-2026-11-18\restore-verify-20261118-185230\{logs,evidence}\*`.
- **Compatibility-adjusted restore (new, preserved separately):** `/tmp/recovery-prod-compat-55462`, port **55462**, db `recovery_prod_compat`, PG17.12. Evidence: `C:\Users\miste\.local\dave-academy-recovery-2026-11-18\restore-verify-20261118-compat-20261118-195948\{logs,evidence}\*`. Cluster stopped cleanly after evidence capture.

## 3. Restoration execution and results

### 3.1 Plain restore (`restore-verify-20261118-185230`)
- **Commands:** `psql -v ON_ERROR_STOP=0 -f schema_retry_20261118-182500.sql` then `-f data_20261118-180015.sql` into isolated db.
- **Schema:** **1345 errors, 0 warnings**. Dominant causes: missing roles `authenticated`(477)/`service_role`(442)/`anon`(355), missing `auth`(58)/`extensions`(3) schemas, missing `storage.objects`/view dependency, unavailable `supabase_vault`(1), missing `supabase_realtime` publication(4).
- **Data:** **9 errors, 0 warnings** — failed managed targets `auth.users, auth.identities, auth.sessions, auth.mfa_amr_claims, auth.one_time_tokens, auth.refresh_tokens, storage.buckets, storage.objects` and `auth.refresh_tokens_id_seq` setval. **77/77 `INSERT INTO public.*` batches succeeded.**
- **Restored public objects:** tables 91, views 2 (`homework_storage_orphan_candidates` missing), functions 278, triggers 21, indexes 223, policies 151, FK 130 (`profiles_id_fkey` missing), PK 91, unique 40, CHECK 686, RLS-enabled 89, extensions `pg_trgm, plpgsql`.

### 3.2 Failure classification (evidence-based, no new prod export)
- **95 missing policies (246 dump → 151 plain):** 38 `TO authenticated` (28 role-only in clause, 10 with `auth.*` refs) + 57 no explicit `TO` but with `auth.*` refs (`auth.uid()`/`auth.role()` etc.). All 95 depended on Supabase-managed roles/auth context or `auth.*` availability; 0 were independent public-schema-only failures. Restored policies in plain run had no `TO`/`auth.*` refs.
- **Missing FK:** `public.profiles_id_fkey` (`profiles.id -> auth.users.id ON DELETE CASCADE`) — managed `auth.users` dependency.
- **Missing view:** `public.homework_storage_orphan_candidates` — managed `storage.objects` / `storage.foldername` dependency.
- **Extensions:** locally available `pg_stat_statements, pg_trgm, pgcrypto, plpgsql, uuid-ossp`; **`supabase_vault` unavailable**.
- **Data:** all 9 failures are managed/excluded auth/storage targets or sequence; all exported public table inserts succeeded.

### 3.3 Compatibility-adjusted restore (`restore-verify-20261118-compat-20261118-195948`)
- **Local-only adjustments (documented, DDL-only):** roles `anon,authenticated,service_role,authenticator,supabase_admin` (NOLOGIN); schemas `extensions,vault,auth,storage`; stub `auth.uid()/role()/jwt()/email()` returning NULL (not JWT/runtime-equivalent); empty `auth.users(id)` for FK; minimal `storage.objects` + `storage.foldername(text)` stub; `CREATE PUBLICATION supabase_realtime`; pre-created available extensions `pg_stat_statements 1.11`/`pgcrypto 1.3`/`uuid-ossp 1.1` (extensions) and `pg_trgm 1.6` (public). **No `supabase_vault` (unavailable). No prod auth/storage data, secrets, grants/memberships/passwords, or managed config loaded.**
- **Schema:** **1 error, 0 warnings** — only `supabase_vault` extension unavailable.
- **Data:** **9 errors, 0 warnings** (managed targets still unrestorable as real managed data): `auth.users` column mismatch (`instance_id` vs stub), `auth.identities/sessions/mfa_amr_claims/one_time_tokens/refresh_tokens` missing in stub, `storage.buckets` missing, `storage.objects` column mismatch (`owner_id`), `auth.refresh_tokens_id_seq` missing. **77/77 public INSERT batches succeeded.**
- **Recovered vs plain:** schema errors **1345→1**; policies **151→246** (+95); views **2→3** (`homework_storage_orphan_candidates`); FK **130→131** (`profiles_id_fkey`); extensions present `pg_stat_statements, pg_trgm, pgcrypto, plpgsql, uuid-ossp` (vault absent).

## 4. Source vs restored comparison (included public scope)

| Object class | Prod (read-only inventory, 2026-11-18) | Dump/included scope | Plain restore | Compat restore | Notes |
|---|---:|---:|---:|---:|---|
| Public tables | 91 | 91 | 91 | 91 | Match |
| Public views | 3 | 3 | 2 | 3 | `homework_storage_orphan_candidates` recovered with storage stub |
| Public functions | 278 | 247 CREATE (dump) / 278 routines observed | 278 | 278 | Match |
| Public triggers | 21 | present in dump | 21 | 21 | Match |
| Public indexes | 223 | 92 CREATE INDEX + constraint indexes | 223 | 223 | Match |
| RLS policies (public) | 246 | 246 | 151 | 246 | 95 recovered with role/auth stubs |
| FKs (public) | 131 | 131 | 130 | 131 | `profiles_id_fkey` recovered with `auth.users` stub |
| PK / Unique / CHECK | 91 / 40 / 686 | present | 91 / 40 / 686 | 91 / 40 / 686 | Match |
| RLS-enabled tables | 89 | present | 89 | 89 | Match |
| Extensions | 6 incl. `supabase_vault` | 5 in dump | 2 | 5 (`supabase_vault` unavailable) | `supabase_vault` not recoverable locally |
| Roles | Supabase-managed set | roles dump limited (4 ALTER ROLE) | defaults only | placeholder NOLOGIN roles added | Not equivalent to managed roles/secrets/grants |
| Managed schemas/data | auth/storage/realtime/vault/supabase_migrations/graphql* | excluded/partial | absent | auth/storage/vault schemas stubbed, no real managed data | Not recovered/proven |

**Row counts (77 exported public insert-target tables):** 77/77 matched first-restore/dump-expected counts in compat restore (no truncation evidence). Earlier read-only prod comparison (post-dump) showed **69 exact / 8 prod-higher by +1..+10** (`game_rounds`, `game_sessions`, `game_word_history`, `pet_checkins`, `student_learning_days`, `student_learning_events`, `student_pet_parts`, `student_xp_transactions`) consistent with post-export live writes, not insert failures.

## 5. Remaining discrepancies and non-recoverable/unproven items
- **Unavailable locally:** `supabase_vault` extension.
- **Managed/excluded (DB-only export limitation):** real `auth.*` and `storage.*` schemas-data-sequences-keys-semantics, Supabase role grants/memberships/passwords/secrets, Auth runtime/provider config & secrets (R2), Storage object bytes/buckets (R3), project settings/secrets/integrations/Vercel env (R5), realtime internals beyond publication stub, `supabase_migrations`/platform internals, PITR/listed backups (unavailable per prior evidence).
- **Stub limitations:** auth functions return NULL and auth/storage structures are minimal DDL stubs only — **not valid for RLS runtime, authentication, storage access, or application-behavior verification**.
- **Conclusion:** included public-schema DDL and exported public row data are recoverable/verified in isolation with documented stubs; **full Supabase project recovery is not proven**.

## 6. Available export and restore artifacts (secure/local, outside repo)
- Exports: `C:\Users\miste\.local\dave-academy-recovery-2026-11-18\exports-secure\` (verified schema/data + limited roles, checksums, zip, failed 0-byte artifacts retained).
- Plain restore: `C:\Users\miste\.local\dave-academy-recovery-2026-11-18\restore-verify-20261118-185230\{logs,evidence}\*`.
- Compat restore: `C:\Users\miste\.local\dave-academy-recovery-2026-11-18\restore-verify-20261118-compat-20261118-195948\{logs,evidence}\*` (includes `compat_restore_summary.json`, `missing_policy_classification_95.txt`, `policy_classification_summary.json`, `object_comparison_summary.json`, rowcount comparisons, stop/status notes).
- Prior smoke/zip checks: `local-restore-verify\`, `exports-secure\zip-verify-20261118-184900\`.

## 7. Safe restoration procedure (evidence-backed)
1. Use checksummed verified exports from `exports-secure` (re-verify SHA256).
2. Create a **new** isolated PG17 cluster/db (unique port/socket/path). Do not touch existing DBs.
3. For public-schema structural/row recovery, apply documented local-only stubs before restore (roles, extensions/vault/auth/storage schemas, minimal auth/storage stubs, publication stub, available extensions) and record all adjustments; expect `supabase_vault` unavailable and managed auth/storage data not restorable as real managed state.
4. Restore schema then data with full logs (`ON_ERROR_STOP=0`), capture error/warning counts, compare object/row evidence against dump and read-only prod inventory, and classify managed vs public-scope gaps.
5. **Do not claim** full Supabase/Auth/Storage/runtime recovery from DB-only dumps. Stop/remove disposable cluster when done.

## 8. Production safety statement
Production `usqzcsoolkbuxyiiawmx` and second project `houmgtsywbxtgsccrkpi` were **not modified**. No existing local databases/evidence were overwritten. No secrets or PII documented. Reading deployment remains **NO-GO**.

