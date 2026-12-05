# Production RLS Preflight — game forensic/correction tables (Phase 3)

**Date:** 2026-12-03 · **Read-only audit** of Production `usqzcsoolkbuxyiiawmx`
("DaveAcademy's Project", ACTIVE_HEALTHY) against the successfully hardened staging
configuration. **Zero Production writes.**

## 1. Verified Production project reference

`usqzcsoolkbuxyiiawmx` — confirmed via Management API project inspection
(name "DaveAcademy's Project", ACTIVE_HEALTHY). Matches the authorized target exactly.

## 2. Current security configuration (verified live)

| Aspect | `game_points_forensic_log` | `game_level_corrections` |
|---|---|---|
| RLS enabled | **false** | **false** |
| FORCE RLS | **false** | **false** |
| Policies | **0** | **0** |
| Owner | `postgres` | `postgres` |
| Triggers | none | none |

### Grants (both tables, identical)

| Grantee | Privileges |
|---|---|
| `anon` | SELECT, INSERT, UPDATE, DELETE, **TRUNCATE**, REFERENCES, TRIGGER |
| `authenticated` | SELECT, INSERT, UPDATE, DELETE, **TRUNCATE**, REFERENCES, TRIGGER |
| `postgres` | SELECT, INSERT, UPDATE, DELETE, **TRUNCATE**, REFERENCES, TRIGGER |
| `service_role` | SELECT, INSERT, UPDATE, DELETE, **TRUNCATE**, REFERENCES, TRIGGER |

## 3. Exact row counts

| Table | Staging | Production |
|---|---|---|
| `game_points_forensic_log` | 3 | **3** |
| `game_level_corrections` | 0 | **43** |

## 4. Comparison with hardened Staging

| Aspect | Staging (hardened) | Production (current) | Identical pre-state? |
|---|---|---|---|
| RLS + FORCE | true / true | **false / false** | pre-state matches staging pre-state |
| Policies | 0 | 0 | ✅ |
| anon grants | 0 | full CRUD+TRUNCATE | matches staging pre-state |
| authenticated grants | 0 | full CRUD+TRUNCATE | matches staging pre-state |
| service_role grants | 14 | 14 | ✅ |
| postgres grants | 14 | 14 | ✅ |
| Owner | postgres | postgres | ✅ |
| Constraints (PK, FK, UNIQUE) | identical | identical | ✅ |
| Indexes | identical | identical | ✅ |
| Triggers | none | none | ✅ |
| Schema columns | identical | identical | ✅ |

**Conclusion: the staging migration is directly safe for Production** — the pre-states are
identical in every audited dimension, and the migration contains no environment-specific
values.

## 5. Identified risks

1. **`game_level_corrections` has 43 production rows with `student_id` references.** The
   migration does not touch data — only access rules. Post-migration, the rows are
   preserved (verified in the Phase-2 staging run: row counts unchanged).
2. **FORCE RLS + zero policies = deny-all for the table owner too.** The `postgres` role
   has **BYPASSRLS = true** (verified), so operator SQL via the SQL editor/Management API
   is unaffected. `service_role` also has BYPASSRLS.
3. **Anonymous write exposure is live in production NOW** (pre-existing): anyone with the
   publishable key can TRUNCATE/DELETE/UPDATE the correction log. This is the issue the
   remediation closes.
4. **No application consumers exist** (verified: zero references in `src/`, Edge
   Functions, DB functions, views, triggers — production DB grep confirmed).

## 6. Proposed migration (prepared, NOT executed)

`lesson-library/production-release/rls-harden-game-forensic-PRODUCTION.sql`:
- `begin;` … `commit;` (transactional)
- enable + force RLS on both tables
- revoke ALL from `anon` and `authenticated` on both tables
- no policies (deny-all direct access)
- service_role/postgres operator access preserved (BYPASSRLS/owner)

## 7. Production-specific rollback procedure

`lesson-library/production-release/rollback-rls-harden-game-forensic-PRODUCTION.sql`:
- disables RLS on both tables
- re-grants the original full CRUD+TRUNCATE privileges to `anon` and `authenticated`
- transactional; instant effect; no data involved
- Vercel rollback is NOT needed (the migration is DB-only; the frontend is unaffected)

## 8. Recommended implementation sequence

1. Owner authorizes the production migration execution.
2. Capture a fresh pre-rollout baseline (`capture-rollback-baseline.cjs` + the RLS
   before-snapshot from this preflight — row counts + grants).
3. Apply `rls-harden-game-forensic-PRODUCTION.sql` (SQL Editor or Management API).
4. Run the post-migration verification queries (embedded in the SQL file + §3 counts).
5. Manual spot-check: student login → Lesson Hub → one game round → Rankings (all should
   be unaffected — no student-facing feature reads these tables).
6. Record the migration in the ledger (`supabase_migrations.schema_migrations`).
