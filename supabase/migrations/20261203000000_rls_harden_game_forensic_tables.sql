-- RLS security hardening — game forensic/correction tables (STAGING-first).
-- Plan: docs/production-release/RLS-SECURITY-AUDIT-PHASE1.md (Phase 1 audit) — owner-approved.
--
-- Targets (staging project houmgtsywbxtgsccrkpi ONLY; production application is a
-- separate owner-authorized step):
--   public.game_points_forensic_log   (manual remediation audit trail; 0 app consumers)
--   public.game_level_corrections     (per-student correction log; 0 app consumers;
--                                      contains student_id references)
--
-- Changes (exactly the approved set — nothing else):
--   1. enable row level security on both tables
--   2. force row level security on both tables (also binds the table owner)
--   3. create NO policies  -> direct anon/authenticated access defaults to DENY
--   4. revoke ALL table privileges from anon and authenticated (defense in depth;
--      includes the dangerous TRUNCATE right)
--   service_role and postgres retain operator access (both carry BYPASSRLS;
--   postgres is the table owner).
--
-- Verified before implementation: zero application/RPC/Edge-Function/trigger/view
-- consumers exist in either environment (Phase 1 audit §2) — no functional breakage.
--
-- Idempotency: re-running succeeds (ALTER ... ENABLE/FORCE are no-ops when already
-- set; REVOKE of non-existent grants succeeds silently). No data is read or modified.
--
-- Rollback: lesson-library/production-release/rollback-rls-harden-game-forensic.sql
-- (re-enables legacy access state exactly).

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
