# RLS Security Audit — Phase 1 (Read-Only) — Legacy-Exposed Game Tables

**Date:** 2026-12-02/03 · **Scope:** `public.game_points_forensic_log`, `public.game_level_corrections`
**Environments audited:** staging `houmgtsywbxtgsccrkpi` + production `usqzcsoolkbuxyiiawmx`
**Mode:** READ-ONLY. No RLS, grants, policies, keys, code, or data modified.

## 1. Exact current security configuration (verified live, both environments — IDENTICAL)

### `public.game_points_forensic_log` (manual remediation audit trail)

| Aspect | Staging | Production |
|---|---|---|
| Rows | 3 | 3 |
| Columns | `id bigint PK`, `created_at timestamptz`, `operation text NOT NULL`, `affected_rows int NOT NULL`, `details jsonb` | identical |
| RLS | **disabled** (not forced), **0 policies** | identical |
| FKs / triggers | none | none |

The 3 rows are historical forensic records of one-time operator cleanups (Sep 2026):
`dedup_20260915` (630 duplicate game-points rows removed), `cap_inflated_20260916` (0),
`residual_inflated_points_20260923` (1). No student identifiers.

### `public.game_level_corrections` (manual level-correction log)

| Aspect | Staging | Production |
|---|---|---|
| Rows | 0 | **43** |
| Columns | `id bigint PK`, `student_id bigint NOT NULL` **FK → students(id) ON DELETE CASCADE**, `game_type text NOT NULL`, `old_level`, `old_best`, `new_level`, `new_best`, `diff`, `reason text NOT NULL`, `evidence jsonb`, `created_at` | identical |
| Constraints | PK; **UNIQUE (student_id, game_type)**; FK to students | identical |
| RLS | **disabled** (not forced), **0 policies** | identical |

The 43 production rows are manual level corrections across 9 game types
(picture_quiz 8, speed_challenge 7, grammar_battle 6, vocabulary_quiz 6, hangman 5,
word_builder 4, word_scramble 3, word_match 2, sentence_scramble 2) — every row
references a `student_id`.

### Grants (identical on both tables, both environments)

| Grantee | Privileges |
|---|---|
| `anon` | SELECT, INSERT, UPDATE, DELETE, **TRUNCATE**, REFERENCES, TRIGGER |
| `authenticated` | SELECT, INSERT, UPDATE, DELETE, **TRUNCATE**, REFERENCES, TRIGGER |
| `postgres` | full CRUD + TRUNCATE |
| `service_role` | full CRUD + TRUNCATE |

With RLS disabled and these grants, **any caller holding any project key (including the
public publishable key) can read, insert, update, delete and truncate both tables** —
verified empirically (anonymous SELECT probe returned rows on both environments).
`PUBLIC` has no direct grant; `anon` is the effective anonymous identity.

## 2. Application dependency map (verified exhaustively)

| Surface | References either table? | Evidence |
|---|---|---|
| Application source (`src/`, 1,579+ files) | **NONE** | recursive grep, zero matches |
| Edge Functions (`supabase/functions/`, 11) | **NONE** (incl. the one deployed function `admin-create-user`) | recursive grep |
| Database functions (any schema, staging + prod) | **NONE** | `pg_proc.prosrc` search across all schemas |
| Triggers (26 user triggers) | **NONE** reference or write these tables | `pg_trigger` + trigger-function source search |
| Views | **NONE** reference them | `information_schema.views` search |
| Event triggers (6) | DDL-level only, unrelated | catalog |
| **Creators/writers** | The two Sept-2026 remediation migrations (`20260918000001`, `20260918000004`) — one-time operator SQL | migrations verified |
| Repo scripts/tests | Only this audit's tooling | recursive grep |

**Conclusion:** both tables are pure **manual operator audit trails** — written once by
remediation SQL (as `postgres` via the SQL editor/Management API), never read or written
by any application code path, RPC, Edge Function, trigger, view, or scheduled job
(pg_cron/pg_net absent, zero webhooks — verified in the API-key migration phase).

## 3. Which operations require which role (design answer)

| Operation | Requires |
|---|---|
| Anonymous (publishable-key callers) | **Nothing.** No legitimate anonymous operation exists against these tables. |
| Authenticated student | **Nothing.** Students must never read correction history (it references other students' levels — a privacy boundary) and must never write forensic logs. |
| Administrator (dashboard) | Read access is *optional* (no admin UI references these tables today). If a future admin page needs visibility, grant SELECT under an RLS policy restricted to `is_admin()` — not required now. |
| Service role / operator SQL (`postgres` via Management API or `sb_secret_`) | Full access — operators run remediation SQL directly; `postgres` owns the tables and `service_role` bypasses RLS. |

## 4. Does existing functionality depend on the excessive permissions?

**No — verified.** Zero application, RPC, Edge Function, trigger, or view consumers exist
in either environment (section 2). The only statements that ever touched these tables are
the two remediation migrations (executed as `postgres`, which bypasses RLS as table
owner regardless of grants). Deactivating anonymous/authenticated access **cannot break
anything**.

## 5. Proposed least-privilege policies (staging first, production after verification)

```sql
-- ============================================================
-- STEP 1 — game_points_forensic_log (audit trail: operator-write, no app access)
-- ============================================================
alter table public.game_points_forensic_log enable row level security;
alter table public.game_points_forensic_log force row level security;

-- No policies created: with RLS enabled and zero policies, direct anon/authenticated
-- access is DENIED by default. service_role bypasses RLS (BYPASSRLS); postgres owns
-- the table. Operators retain full access via the SQL editor.

revoke all on public.game_points_forensic_log from anon;
revoke all on public.game_points_forensic_log from authenticated;

-- ============================================================
-- STEP 2 — game_level_corrections (per-student correction log)
-- ============================================================
alter table public.game_level_corrections enable row level security;
alter table public.game_level_corrections force row level security;

revoke all on public.game_level_corrections from anon;
revoke all on public.game_level_corrections from authenticated;

-- No policies for anon/authenticated (deny-all direct access).
-- service_role (BYPASSRLS) and postgres (owner) retain full access for
-- admin tooling and remediation SQL.
```

Design notes:
- **No SELECT policy for students or admins** — the correction history references
  students' level corrections; nothing in the app displays it, so the least-privilege
  default is deny-all direct access. If a future admin page needs it, add
  `create policy admin_read on ... for select using (is_admin());` as a separate,
  explicitly-approved change.
- **`force row level security`** ensures even the table owner (postgres) goes through
  policies for normal queries — the Management API SQL editor still bypasses because it
  runs as the superuser-like `postgres` role... (verify in staging: if the operator SQL
  editor is affected, drop the FORCE clause; see staging test plan).
- Anonymous/anon-role access disappears both via RLS (deny) and via the explicit REVOKE
  (defense in depth).

## 6. Potential breaking changes

| Consumer | Impact | Risk |
|---|---|---|
| Application code, games, RPCs, Edge Functions | **None** — zero references (verified both environments) | none |
| Admin dashboard | **None** — no admin UI reads these tables | none |
| Future operator SQL | Management API/SQL editor runs as `postgres`: table **owner** bypasses RLS; with FORCE RLS the owner is subject to policies **unless** BYPASSRLS — verify in staging (test plan step 3) and drop FORCE if operator SQL is affected | low |
| Future features needing these tables | Must add explicit policies (documented) | none |

## 7. Recommended implementation order

1. **Staging first** (`houmgtsywbxtgsccrkpi`): apply STEP 1 + STEP 2 (single SQL script).
2. **Verification** (staging): anon SELECT probe → expect 401/policy violation; admin
   game flow regression (one game round + Rankings page) → unaffected; row counts unchanged.
3. **Production** (separate owner authorization): identical script against
   `usqzcsoolkbuxyiiawmx` — 43 existing rows are untouched (no data modification; only
   access rules).
4. **Documentation**: record in this plan + the security report.

## 8. Staging test plan

| # | Test | Expected after change |
|---|---|---|
| T1 | Anonymous SELECT probe (publishable key) on both tables | **401 / 0 rows** (RLS deny) |
| T2 | Authenticated student SELECT probe on both tables | **0 rows / error** (RLS deny) |
| T3 | `service_role` SELECT on both tables | **rows returned** (bypasses RLS) |
| T4 | Operator SQL (Management API, `postgres`): `select count(*)` | works (owner/BYPASSRLS) |
| T5 | One game round via the deployed frontend | **unaffected** (games write `game_sessions`/`point_transactions`, not these tables) |
| T6 | Rankings page | **unaffected** (`vocabulary_rankings`/game ranking RPCs do not read these tables) |
| T7 | Row counts before vs after | **identical** (no data modification) |
| T8 | grep: no new references to these tables appear in `src/` or functions | confirms zero app impact |

## 9. Rollback plan (staging, fully reversible)

```sql
begin;
revoke all on public.game_points_forensic_log from anon;
revoke all on public.game_points_forensic_log from authenticated;
-- (re-grant the ORIGINAL excessive grants only if a rollback to the exact prior
--  state is required:)
grant select, insert, update, delete, truncate, references, trigger
  on public.game_points_forensic_log to anon;
grant select, insert, update, delete, truncate, references, trigger
  on public.game_level_corrections to anon;
grant select, insert, update, delete, truncate, references, trigger
  on public.game_points_forensic_log to authenticated;
grant select, insert, update, delete, truncate, references, trigger
  on public.game_level_corrections to authenticated;
alter table public.game_points_forensic_log no force row level security;
alter table public.game_points_forensic_log disable row level security;
alter table public.game_level_corrections no force row level security;
alter table public.game_level_corrections disable row level security;
commit;
```

No data is touched by either direction — the change is purely access-rule state, so the
rollback is complete by definition.

## 10. Student-data protection summary

- **Anonymous write surface eliminated**: today anyone with the publishable key can
  TRUNCATE/DELETE/UPDATE the production correction log (43 student-referencing rows).
  After the change: denied.
- **Anonymous read surface eliminated**: student-referencing correction rows are no
  longer readable by anonymous callers.
- **Student sessions**: students gain nothing and lose nothing — they never had a
  legitimate reason to query these tables, and no student-facing feature reads them.
- **Forensic integrity preserved**: the audit trail's purpose is *immutability under
  operator control*; removing anonymous TRUNCATE directly serves that purpose.
