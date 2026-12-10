# Reading Practice — Second Project Safety Assessment
**Date:** 2026-11-18 (read-only). **Subject:** suitability of `houmgtsywbxtgsccrkpi` as isolated restoration/validation environment for Reading release. **No Supabase project modified, no Vercel modified, no migrations applied.**

## 1) Executive summary
`houmgtsywbxtgsccrkpi` **cannot be demonstrated safe** for restoration/validation use. Live state, usage/integrations, preservation completeness, and restore feasibility are **unverified** with current access. Restoring/validating “in place” would modify the project and risks impacting unknown consumers. **Recommendation: NO-GO** pending owner-verified non-use/isolation, verified preservation, and explicit approval (separate from this audit).

## 2) Verified facts versus assumptions
| Verified (this audit) | Assumptions / unverified |
|---|---|
| Vercel project `dave-english-academy` / `prj_FLDdh0LHWW2J1YRfhNFOPtLDOeaY` (`.vercel/project.json`) | Which Supabase refs are bound to Vercel prod/preview/dev environments |
| Repo linked to prod `usqzcsoolkbuxyiiawmx` (`supabase/.temp/*`) | Second project identity/state beyond provided ref and prior unverified summary |
| No repo workflow/config found targeting second project; local env/cred-named files exist but contents not inspected | Whether second project is unused by any app, script, integration, or person |
| No live read-only inspection of second project performed (no access used) | Schemas/tables/rows, 366-migration history, no `reading_*`, PG17.11, Auth/Storage contents, functions/policies/extensions, activity |
| No exports/backups performed | Preservation/restoration feasibility on this plan/project |

(Details: `docs/READING_SECOND_PROJECT_READ_ONLY_AUDIT.md`.)

## 3) Suitability assessment

### A. Full-project restoration rehearsal (DB + Auth + Storage + config)
- **Suitability:** **Not established / unsafe now.** Requires overwrite/modify of target and coordinated restore of all components; feasibility plan/support-dependent and unverified. No verified preservation baseline.
- **Blockers:** unknown in-use status, no target access evidence, no preservation, no proven restore path.

### B. Supabase Auth and JWT validation
- **Suitability:** **Potential only in principle** (managed Supabase project could provide real Auth/JWT unlike local PG17), but **not safe/feasible to claim**: cannot confirm project state/config, cannot validate without test activity/changes in context of “isolated” use, and any meaningful validation likely requires controlled setup — which conflicts with no-modification rule and unknown usage.

### C. Storage restoration and access validation
- **Suitability:** **Not established.** Bucket/object inventory unknown; restoration/validation would modify state and requires credentials/access not verified.

### D. PostgreSQL 17 migration testing (Reading set)
- **Suitability (DB logic):** Prior summary suggested PG17.11 and no `reading_*` (**unverified**). Even if true, applying Reading migrations mutates the project (forbidden now) and could conflict with unknown existing state/consumers. **Local PG17.12** has already provided strong, repeatable DB-only evidence (`docs/READING_PG17_VALIDATION_EVIDENCE_2026-11-17.md`).

### E. Reading migrations and RLS testing
- **DB/RLS logic:** adequately covered in isolated local PG17 with synthetic roles (known limitation: not prod Auth/JWT). 
- **Prod-equivalent RLS with real Supabase Auth:** **not safely achievable** on second project under current constraints.

### F. Recovery testing without affecting production
- **Production isolation:** using a different project ref avoids direct prod writes **only if** truly isolated and correctly targeted; misconfiguration/unknown shared consumers risk indirect impact. **Cannot guarantee** without verified environment mapping and non-use.

## 4) Preservation feasibility (summary)
- **DB:** export conceptually possible with access; full fidelity/managed components uncertain — **unverified**.
- **Auth:** partial export possible via admin capabilities; full restorable fidelity uncertain — **unverified**.
- **Storage:** object export possible with access; completeness/ACL parity uncertain — **unverified**.
- **Config/roles/secrets:** inventory partly manual; secret values not safely capturable here — **unverified**.
- **Overall:** **No verified preservable snapshot**; performing preservation is a separate, authorized operation (not done).

## 5) Comparison of alternatives
| Option | Strength of evidence | Risks/limitations | Recovery requirements satisfied? |
|---|---|---|---|
| **A. Use second project after verified preservation + explicit owner approval** | **Potentially strongest for prod-equivalent** DB/Auth/Storage/managed behavior *if* truly isolated, preserved, and restorable — but **currently hypothetical** | Unknown in-use, preservation/restore unverified, any use modifies project, possible plan/support limits, miswiring risk | **No** (none of: verified non-use/isolation, preservation, restore rehearsal, approvals) |
| **B. Local PostgreSQL for DB-only testing** | **Strong for schema/RPC/RLS logic, concurrency/idempotency, grading behavior** (completed, reproducible, fresh DBs) | No real Supabase Auth/JWT/Storage/managed config/PITR; synthetic `auth.uid()` model | **Partially** (DB validation) but **not** full-project recovery or prod Auth/JWT |
| **C. Another existing authorized isolated environment (no purchases)** | Unknown | None identified in evidence; would need same verification (identity, unused, preservable, access) | **No** (not available/identified) |

**Strongest evidence available today:** Option **B** for DB-only correctness. **Strongest potential for full-project/prod-equivalent validation:** Option **A**, but **not presently safe or evidenced**.

## 6) Security and operational risks
- Unintended impact to unknown consumers or data in `houmgtsywbxtgsccrkpi`.
- Irrecoverable loss if used without verified preservation.
- Credential/secret exposure or config drift during future handling (not occurred in this audit).
- False assurance of “isolated” environment; confusion with prod/preview/dev bindings.
- Migration-history mismatch leading to invalid test conclusions.

## 7) Recommended next steps
1. Maintain **NO-GO** on using second project. Do not restore/apply/seed/link-modify.
2. Owner verifies in dashboards/support: project usage/integrations, env bindings, plan/backup/PITR, and feasibility of preservation/restore (no secrets shared).
3. If Option A is ever considered: require written owner approval, demonstrated non-use or safe isolation, completed verified preservation, and a runbook — then reassess.
4. Continue to rely on local PG17 evidence for DB scope; address full recovery and migration-history blockers per `docs/READING_RECOVERY_STRATEGY.md` and `docs/READING_MIGRATION_HISTORY_STRATEGY.md`.

## 8) Explicit GO / NO-GO recommendation
**NO-GO — do not use `houmgtsywbxtgsccrkpi`** as an isolated restoration/validation environment at this time. Evidence is insufficient to prove it is unused, preservable, restorable, or safe; any restoration/validation activity would require modifications and explicit owner-approved controls not yet in place.
