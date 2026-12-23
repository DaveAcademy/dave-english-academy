# Supabase Production Recovery — Owner Actions (Status 2026-11-18)
**Production:** `usqzcsoolkbuxyiiawmx`. **Autonomous read-only investigation completed where possible; no production/2nd/Vercel/Auth/Storage/settings changes.** `houmgtsywbxtgsccrkpi` untouched.

## 1. Current outcome
- **Verified:** CLI access; **backups:** prod & 2nd show `pitr_enabled: false`, `backups: null`, `walg_enabled: true` (no listed restore points). **DB inventory:** PG 17.6, 339 migrations (latest `20261121000200`), schemas/tables/extensions/functions/roles/triggers/FKs/RLS, auth counts (57 users/57 identities/76 sessions/1288 refresh tokens), storage (3 buckets, ~254 objects, metadata/sizes). **Presence:** 8 edge functions, 23 secret names, API key records (no values). Local PG17 tooling available; Docker/local stack absent.
- **Attempted, not verified:** logical DB export(s) and isolated local PG17 restore — no confirmed checksummed dumps or restored artifacts (execution/tooling-path issues in-session; `supabase db dump` required Docker).
- **Verdict:** **RECOVERY POSSIBLE BUT NOT TESTED.** No R1–R5 restoration verified. DB-only success, if later achieved, ≠ full Supabase recovery.

## 2. Blockers / unavailable permissions
| Blocker | Impact |
|---|---|
| No verifiable dump+restore execution path completed (pooler-direct/WSL orchestration unverified this session; `db dump` needs Docker) | Cannot verify R1/R4 |
| Dashboard/plan/retention/managed-restore details unavailable via CLI | Plan/retention **UNKNOWN** (PITR off, no backups listed verified) |
| No privacy-reviewed Auth/Storage sensitive exports; no secret/config values | R2/R3/R5 **NOT TESTED** |
| No Docker/`supabase/config.toml` or approved integrated target | Integrated rehearsal infeasible now |

## 3. Specific owner decisions needed (one at a time; no secrets in chat)
1. **Permission/environment for verified DB-only rehearsal:** authorize running a read-only full logical DB export of `usqzcsoolkbuxyiiawmx` (schema+data) to secure local storage (outside repo) with SHA-256 manifest and restoring into a **fresh disposable local PostgreSQL 17** DB for R1/R4 verification — *in an environment where dump/restore can complete verifiably* (e.g. machine with working `pg_dump` connectivity and/or Docker if required). *Why:* only path to verified DB recovery. *Risk:* read-only source load/time; sensitive local dump. *Free alternative:* metadata-only (done), not a proof.
2. **Dashboard confirmation (no secrets):** plan tier, backup retention, and any restore/download options (CLI: no backups, PITR off).
3. **If R2/R3/R5 proof required:** authorize privacy-reviewed Auth linkage/config inventory and Storage object manifests+bytes, plus secure handling for settings/secret locations (values never in chat/repo).
4. **If integrated rehearsal required:** approve local container runtime/Supabase stack or another isolated target; **exclude `houmgtsywbxtgsccrkpi`**.

## 4. Unblocks
- (1) → verified R1/R4 (DB-only) or concrete failure evidence. (2) → managed recovery clarity. (3) → R2/R3/R5 progress. (4) → closer environment rehearsal (not prod).

**No further autonomous export/restore verification possible until (1) is feasible in a working execution environment; routine inspection already performed where access allowed.**
