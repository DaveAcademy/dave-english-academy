-- ROLLBACK (PRODUCTION) — exact reverse of rls-harden-game-forensic-PRODUCTION.sql.
-- restores the pre-hardening access state (RLS disabled; anon/authenticated full CRUD
-- incl. TRUNCATE). MANUAL execution only — never auto-applied.
-- WARNING: this restores the anonymous read/write/TRUNCATE exposure documented in
-- docs/production-release/RLS-SECURITY-AUDIT-PHASE1.md. Use only to revert a failure.

begin;

alter table public.game_points_forensic_log no force row level security;
alter table public.game_points_forensic_log disable row level security;

alter table public.game_level_corrections no force row level security;
alter table public.game_level_corrections disable row level security;

grant select, insert, update, delete, truncate, references, trigger
  on public.game_points_forensic_log to anon;
grant select, insert, update, delete, truncate, references, trigger
  on public.game_level_corrections to anon;

grant select, insert, update, delete, truncate, references, trigger
  on public.game_points_forensic_log to authenticated;
grant select, insert, update, delete, truncate, references, trigger
  on public.game_level_corrections to authenticated;

commit;
