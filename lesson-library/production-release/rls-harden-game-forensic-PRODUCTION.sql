-- RLS security hardening — game forensic/correction tables (PRODUCTION).
-- Project: usqzcsoolkbuxyiiawmx ("DaveAcademy's Project") — Production.
-- Plan: docs/production-release/RLS-PRODUCTION-PREFLIGHT.md (Phase 3 preflight, owner-authorized).
-- Identical changes were applied and verified on STAGING (houmgtsywbxtgsccrkpi)
-- on 2026-12-03 (migration 20261203000000, Phase 2 — all tests green).
--
-- Targets:
--   public.game_points_forensic_log   (3 rows — manual remediation audit trail; 0 app consumers)
--   public.game_level_corrections     (43 rows — per-student correction log with student_id FK; 0 app consumers)
--
-- Changes (exactly the approved set — nothing else):
--   1. enable row level security on both tables
--   2. force row level security on both tables
--   3. create NO policies  -> direct anon/authenticated access defaults to DENY
--   4. revoke ALL table privileges from anon and authenticated
--   service_role and postgres retain operator access (both carry BYPASSRLS;
--   postgres is the table owner).
--
-- Preflight (Phase 3, verified live on Production 2026-12-02/03):
--   * RLS disabled, FORCE false, 0 policies, owner postgres (same as staging pre-state)
--   * grants identical to staging pre-state (full CRUD+TRUNCATE to 4 roles)
--   * constraints/indexes identical to staging (PK; FK student_id CASCADE; UNIQUE (student_id, game_type))
--   * no triggers; no DB functions/views reference these tables; no cron/net/webhooks
--   * rows: 3 (forensic), 43 (corrections) — data is NOT touched by this migration
--
-- Idempotency: re-running succeeds. No data is read or modified.
--
-- Rollback: lesson-library/production-release/rollback-rls-harden-game-forensic-PRODUCTION.sql
-- (restores the pre-hardening access state exactly).

begin;

alter table public.game_points_forensic_log enable row level security;
alter table public.game_points_forensic_log force row level security;

alter table public.game_level_corrections enable row level security;
alter table public.game_level_corrections force row level security;

revoke all privileges on table public.game_points_forensic_log from anon;
revoke all privileges on table public.game_points_forensic_log from authenticated;

revoke all privileges on table public.game_level_corrections from anon;
revoke all privileges on table public.game_level_corrections from authenticated;

commit;

-- POST-MIGRATION VERIFICATION QUERIES (run separately):
-- select relname, relrowsecurity, relforcerowsecurity from pg_class
--   where oid in ('public.game_points_forensic_log'::regclass,'public.game_level_corrections'::regclass);
--   -> both true/true
-- select count(*) from public.curriculum_lessons;  -> 200 (unchanged)
-- select count(*) from public.game_level_corrections;  -> 43 (unchanged)
-- anon probe: select * from public.game_points_forensic_log limit 1;  -> permission denied
