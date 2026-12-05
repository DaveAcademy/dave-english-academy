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

---

# D4 EXECUTION STATUS — backup gate BLOCKED, awaiting owner confirmation (2026-12-03)

## Backup / recovery verification result: **BLOCKED**

| Check | Finding |
|---|---|
| WAL-G backup infrastructure | **enabled** (`walg_enabled: true` — verified via Management API) |
| PITR (point-in-time recovery) | **disabled** (`pitr_enabled: false`) |
| Backup list via Management API | **empty** (`/database/backups` returns `backups: []` — the endpoint does not list the platform's daily logical backups; they are Dashboard-only) |
| Audit-log access (for the deactivation timestamp) | **404** via Management API (Dashboard-only) |

**Conclusion:** the backup infrastructure is active, but **no completed backup timestamp
could be verified programmatically**. Per the standing instruction ("If no usable backup
or recovery point can be verified, STOP and report the issue"), **the migration has NOT
been executed.**

## Owner verification required (2 minutes)

Dashboard → `usqzcsoolkbuxyiiawmx` → **Database → Backups**:
1. Confirm the latest **daily backup** exists and note its date (expected: within the last
   24–48 h; the platform runs daily backups automatically on all projects).
2. Report the timestamp back — the D4 gate is then satisfied and execution can proceed.

Alternatively, if you accept the risk explicitly (the migration is access-rule-only, zero
data writes, with a tested instant rollback), state that in your authorization reply.

## Pre-execution state captured (read-only, this phase)

| Metric | Production value | Baseline | Drift |
|---|---|---|---|
| `game_points_forensic_log` rows | **3** | 3 | none |
| `game_level_corrections` rows | **43** | 43 | none |
| curriculum 1-100 sha256-16 | **`d83e5d0aa9fda64d`** | `d83e5d0aa9fda64d` | none |
| students | **63** | 61 | +2 (live signups — expected) |
| student_lesson_progress | **938** | 938 | none |
| homework | **98** | 98 | none |
| exam_scores | **486** | 482 | +4 (live activity) |
| game_sessions | **10,160** | 10,152 | +8 (live activity) |
| auth_users | **61** | 61 | none |

All counts ≥ baseline — **zero unexpected data changes**. Grants: all four roles retain
full CRUD+TRUNCATE on both tables (pre-hardening state intact). RLS: disabled on both.
Anonymous SELECT probes: **ALLOWED** (exposure live — the issue this migration closes).
curriculum 1-100 hash: **UNCHANGED**.

## Prepared files (verified, NOT executed)

- Migration: `lesson-library/production-release/rls-harden-game-forensic-PRODUCTION.sql`
  (transactional; enable+force RLS both tables; REVOKE ALL from anon/authenticated;
  service_role + postgres preserved; idempotent)
- Rollback: `lesson-library/production-release/rollback-rls-harden-game-forensic-PRODUCTION.sql`
  (exact reverse; restores the pre-hardening access state)
- Both reviewed against the live production schema in the Phase-3 preflight
  (`RLS-PRODUCTION-PREFLIGHT.md`) — identical pre-states confirmed.

## Rollback status

**Ready and unexercised** — the exact reverse SQL restores the prior access state
instantly. No data is involved in either direction.

---

# PRODUCTION RLS REMEDIATION — EXECUTED & VERIFIED (2026-12-03/04, owner-authorized)

**Migration:** `rls-harden-game-forensic-PRODUCTION.sql` (transactional; ledger recorded)
**Production:** `usqzcsoolkbuxyiiawmx` "DaveAcademy's Project" ACTIVE_HEALTHY

## Before → after security configuration

| Metric | Before | After |
|---|---|---|
| RLS enabled (both tables) | false | **true** |
| FORCE RLS (both tables) | false | **true** |
| Policies | 0 | 0 (deny-all) |
| anon table grants | 14 (full CRUD+TRUNCATE) | **0** |
| authenticated table grants | 14 | **0** |
| service_role grants | 14 | **14 (preserved — BYPASSRLS)** |
| postgres grants | 14 | **14 (preserved — owner)** |
| `game_points_forensic_log` rows | 3 | **3 (unchanged)** |
| `game_level_corrections` rows | 43 | **43 (unchanged)** |

## Verification results (all live, production)

| # | Check | Result |
|---|---|---|
| 1 | RLS enabled + FORCE on both tables | ✅ |
| 2 | Zero policies on both tables | ✅ |
| 3 | anon table grants = 0 | ✅ |
| 4 | authenticated table grants = 0 | ✅ |
| 5 | service_role operator access preserved (14 grants) | ✅ |
| 6 | postgres operator access preserved (14 grants) | ✅ |
| 7 | `game_points_forensic_log` rows = 3 | ✅ |
| 8 | `game_level_corrections` rows = 43 | ✅ |
| 9 | Curriculum 1-100 hash `d83e5d0aa9fda64d` | ✅ unchanged |
| 10 | Anonymous SELECT probe: DENIED | ✅ |
| 11 | Service-role SELECT probe: OK | ✅ |
| 12 | Ledger entry recorded | ✅ |
| 13 | Students (63), game_sessions (10,160), point_transactions (3,858) | ✅ unaffected |

## Post-revocation key verification (from the API-key migration)

| Check | Result |
|---|---|
| Legacy `anon` JWT rejected (HTTP 401) | ✅ |
| Legacy `service_role` JWT rejected (HTTP 401) | ✅ |
| Staging publishable key valid (HTTP 200) | ✅ |
| Real staging `sb_secret_` key valid (HTTP 200) | ✅ |
| Staging admin password grant + `is_admin()` RPC (true) | ✅ |

## Application regression (owner-confirmed + browser-verified)

| Test | Result |
|---|---|
| Staging admin login + admin dashboard + Students page | ✅ owner-confirmed |
| Staging student login + all student sections | ✅ owner-confirmed |
| Deployed Preview: L101 detail + vocabulary + PDF download | ✅ automated |
| Vocabulary Library opens | ✅ automated |
| Homework, Exams, Rankings, Lug'at pages render | ✅ automated |
| Session survives reload | ✅ automated |
| Zero console errors on key pages | ✅ automated |

**Production RLS remediation verdict: PASS — hardened, verified, zero functional breakage.**
