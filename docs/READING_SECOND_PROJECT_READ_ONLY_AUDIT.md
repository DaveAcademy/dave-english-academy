# Reading Practice — Second Project Read-Only Audit
**Date:** 2026-11-18 (read-only). **Scope:** assess whether Supabase project `houmgtsywbxtgsccrkpi` can safely serve as an isolated restoration/validation environment for the Reading release (prod `usqzcsoolkbuxyiiawmx`, Vercel `dave-english-academy` / `prj_FLDdh0LHWW2J1YRfhNFOPtLDOeaY`). **No SQL/data/schema/permission/policy/migration-history/settings changes executed; no restore/seed/deploy; no Supabase/Vercel modifications.**

## 1) Executive summary
- **Identities (verified):** Repo `.vercel/project.json` = `dave-english-academy` (`prj_FLDdh0LHWW2J1YRfhNFOPtLDOeaY`); `supabase/.temp/project-ref` + `linked-project.json` = `usqzcsoolkbuxyiiawmx` (“DaveAcademy's Project”). Second project ref provided as `houmgtsywbxtgsccrkpi` (no live confirmation possible).
- **Second-project live state:** **Not inspectable** with current access (no dashboard/DB/Auth/Storage read credentials or exported snapshots for `houmgtsywbxtgsccrkpi` found). Prior session summary reported `houmgtsywbxtgsccrkpi` ACTIVE_HEALTHY, PG17.11, 366 migrations, no `reading_*`, deps compatible, usage/backup/restore unverified — **unverified in this audit**.
- **In-use determination:** **Unknown / cannot verify.** Repo not linked to second project; no repo workflow evidence of it; local-only env/credential files exist (contents not inspected/reported) so environment bindings cannot be ruled out. Lack of evidence ≠ unused.
- **Preservation/restoration:** Technically dependent on plan/access and target capabilities; **no exports/backups performed**. Full-project preservation (DB+Auth+Storage+config/roles) and restore-into-existing-project feasibility **unverified**.
- **Conclusion:** Cannot demonstrate the second project is safe to use as an isolated restoration/validation target. **No Supabase or Vercel project modified; no migrations applied.**

## 2) Verified facts vs assumptions
| Item | Classification | Evidence / note |
|---|---|---|
| Vercel project identity | **Verified** | `.vercel/project.json` (`projectId prj_FLDdh0LHWW2J1YRfhNFOPtLDOeaY`, `projectName dave-english-academy`) |
| Repo Supabase link = prod ref | **Verified** | `supabase/.temp/project-ref`, `linked-project.json` → `usqzcsoolkbuxyiiawmx` (metadata only; secrets not reported) |
| Production app URL (documented) | **Verified (doc)** | `README.md`, prior docs: `https://dave-english-academy.vercel.app` |
| Prod/preview/dev Vercel env → which Supabase project | **Cannot verify** | Env bindings in Vercel dashboard and/or local `.env*` (values not readable/reportable here) |
| Second project ref `houmgtsywbxtgsccrkpi` exists/is that project | **Assumption (provided)** | Stated in task/prior context; no live project listing inspected |
| Second project health/PG/migration count/no `reading_*` (366, PG17.11, ACTIVE_HEALTHY) | **Previously reported, unverified** | Prior session summary; no direct read-only evidence in this run |
| `supabase_dump.sql` files in repos | **Verified (existence)** | Present in repo roots; origin/project not attributable |
| Local env/credential files reference project ids | **Partial (existence only)** | `.env.phase4.local`, `phase4-test-credentials.local.json` present (local-only, gitignored patterns); contents not inspected/reported |
| Git history mention of `houmgtsywbxtgsccrkpi` | **Verified (commit metadata)** | `git log --all -S houmgtsywbxtgsccrkpi` → `c71d426` (message/name only; no value disclosure) |
| Any live schema/data/auth/storage state of second project | **Cannot verify** | No authorized read-only access path used |

## 3) Evidence and inspection methods (read-only)
- File inspection (no secret values printed): `.vercel/project.json`, `supabase/.temp/*` names/metadata, `vercel.json`, `README.md`, `.gitignore`, file metadata for local `.env*.local`/credential-named files.
- Repo search (path/line presence only) for project refs/keywords in tracked/local workspace areas excluding `node_modules/.git/dist` bulk noise; temp evidence scan under `%TEMP%\opencode\migration-*` and top-level temp files.
- Git (read-only): `git log -S houmgtsywbxtgsccrkpi`, `git show --name-only c71d426`, `git status` for specific local files.
- Reviewed existing artifacts: `docs/READING_RECOVERY_STRATEGY.md`, `docs/READING_MIGRATION_HISTORY_STRATEGY.md`, `docs/READING_PRODUCTION_DEPLOYMENT_RUNBOOK.md`, `%TEMP%\opencode\prod-catalog.json`/`p2-funcs.json` headers (prod-context artifacts), migration-integration assessments.
- **Not performed (by rule/access):** any DB queries, Supabase API/dashboard inspection, Storage/Auth enumeration, CLI commands that link/modify, exports/backups, Vercel API/dashboard inspection.

## 4) Second-project resource inventory (aggregate; no live access)
| Area | Aggregate/status | Notes |
|---|---|---|
| DB schemas/tables | **Unknown** | No live inspection. Previously reported: no `reading_*` (unverified). |
| Relevant row counts | **Unknown** | Not available without read-only DB access. |
| Migration history | **Unknown / previously reported 366** | Prior summary unverified; reconciliation state vs prod unknown. |
| Auth users/config metadata | **Unknown** | No admin/API/dashboard access used. |
| Storage buckets/objects | **Unknown** | No access used. |
| Functions/triggers/RLS/extensions | **Unknown** | No live inspection. |
| Integrations/external consumers | **Unknown** | Cannot enumerate from repo alone. |

**No student names, emails, passwords, tokens, or other personal data collected or reported.**

## 5) Whether external use can be ruled out
- **Confirmed unused:** **No.**
- **Evidence suggests unused:** **Weak/insufficient.** Repo linkage and Vercel project config point to prod ref `usqzcsoolkbuxyiiawmx`; no repo-level workflow/config found explicitly targeting `houmgtsywbxtgsccrkpi`. This is not proof of non-use.
- **Unknown / cannot verify:** **Yes (primary).** Vercel prod/preview/dev env bindings, Supabase dashboard integrations/consumers, recent activity/logs, external apps/scripts, and any use via local envs are **not verifiable** with available read-only evidence. **Empty tables or lack of observed recent activity (neither confirmed) would not prove unused.**

## 6) Preservation feasibility (not performed; access-limited)
| Component | Technically possible (typical, plan/access-dependent) | Required access/conditions | Cannot preserve/verify now |
|---|---|---|---|
| Database | Logical export (schema/data) via authorized dump tools; platform backups/PITR snapshots if available | Sufficient DB creds or dashboard/support; compatible tooling; time/storage | Completeness, managed schemas/roles fidelity, PITR availability/retention, whether export obtained |
| Auth users/config | User/identity export via admin interfaces/APIs where permitted; config inventory | Auth admin/service access; dashboard | Password/hash/session portability, provider/config secrets, full fidelity |
| Storage objects | Bucket/object listing + object download via authorized API/keys; metadata export | Storage credentials/keys, bandwidth/storage | Full byte-level copy, ACL/policy parity, large-object completeness |
| Roles/grants/extensions/settings | Catalog/DDL extraction partial; manual config inventory | DB/dashboard/admin access | Managed/internal roles, secret values, project-level settings parity |
| Full-project “state” | No single dump equals full project | Coordinated multi-component capture + verification | End-to-end restorable snapshot **not established** |

## 7) Restoration feasibility (assessment only)
- **Into `houmgtsywbxtgsccrkpi`:** Would require **modifying/overwriting** that project (schema/data/Auth/Storage/config) — **not permissible under this audit and unsafe without preservation + explicit approval**. Feasibility to perform a full Supabase project restore into an existing project is **plan/support-dependent and unverified**.
- **DB-only subset:** Possible in principle on compatible Postgres but insufficient for full-project/Auth/Storage validation and still modifies target if executed there.
- **Prod-equivalent rehearsal needs:** isolated target, verified recovery of DB+Auth+Storage+roles/config, and evidence — none established for second project.

## 8) Security and operational risks
- Overwriting or contaminating an in-use or valuable environment (usage unknown).
- Incomplete preservation leading to irreversible loss (Auth/Storage/config especially).
- Mistaken identity/env wiring (prod/preview/dev) causing cross-environment impact.
- Data exposure if exports mishandled; secrets/config drift.
- False confidence: DB dump treated as full-project backup.
- Migration/history divergence (second project reported 366 vs prod 339 — **unverified**) complicating restore/testing validity.

## 9) Recommended next steps (read-only / owner actions)
1. **Owner:** confirm in Supabase/Vercel dashboards (without sharing secrets) whether `houmgtsywbxtgsccrkpi` is referenced by any prod/preview/dev env, integration, or active consumer; obtain activity/usage evidence.
2. **Owner:** if considering use, obtain plan/backup/PITR details and confirm feasibility of preserving and (if ever approved) restoring without affecting prod; identify disposable target options (no purchase).
3. **Do not** use second project for restore/testing until: (a) demonstrably unused or safely isolatable, (b) full preservation completed and verified, (c) explicit owner approval and runbook in place.
4. Prefer **local PostgreSQL** for DB-only validation already completed; treat Auth/Storage/full recovery as separate prod-equivalent evidence gaps per `docs/READING_RECOVERY_STRATEGY.md`.

## 10) Explicit recommendation
**NO-GO** for using `houmgtsywbxtgsccrkpi` as an isolated restoration/validation environment at this time. External use cannot be ruled out, live state/preservation/restoration are unverified, and any restoration would modify the project. Requires verified non-use (or safe isolation), verified preservation, and explicit owner approval before any write operation — none satisfied.
