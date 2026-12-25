-- Phase 1 DB security hardening (staging-first). No data changes.
-- Addresses: F-001 anon execute overexposure, F-002 homework_orphan_counts auth,
-- F-003 anon table/sequence privileges, F-004 app_settings public exposure,
-- F-005 setup-status RPC exposure. Narrow scope; preserves auth/bootstrap/public website.

-- 1) Fix homework_orphan_counts: admin-only (defense-in-depth; was anon-callable, no auth check).
create or replace function public.homework_orphan_counts()
returns table(category text, total bigint, orphan bigint)
language plpgsql
stable
security definer
set search_path to 'public', 'storage'
as $fn$
begin
  if not (public.is_admin() or (auth.jwt() ->> 'role') = 'service_role') then
    raise exception 'not authorized';
  end if;
  return query
    select c.category, count(*)::bigint as total, count(*) filter (where c.is_orphan)::bigint as orphan
    from public.homework_storage_orphan_candidates c
    group by c.category;
end;
$fn$;

revoke all on function public.homework_orphan_counts() from public, anon;
grant execute on function public.homework_orphan_counts() to authenticated, service_role;

-- 2) Restrict app_settings public read to explicitly safe keys (website theme/font).
--    Admin write remains authenticated-only. Public website reads only these keys before login.
drop policy if exists app_settings_public_read on public.app_settings;
create policy app_settings_public_read
  on public.app_settings
  for select
  to anon, authenticated
  using (key = any (array['website_theme'::text, 'website_font'::text]));

drop policy if exists app_settings_admin_write on public.app_settings;
create policy app_settings_admin_write
  on public.app_settings
  for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- Ensure table grants match intent: anon may only SELECT safe rows (RLS enforces row filter).
revoke all privileges on table public.app_settings from anon;
grant select on table public.app_settings to anon;
revoke all privileges on table public.app_settings from public;
grant select, insert, update, delete on table public.app_settings to authenticated, service_role;

-- 3) Remove unnecessary anon table privileges across public schema (keep no anon table access by default).
--    RLS remains the primary row gate for authenticated roles.
revoke all privileges on all tables in schema public from anon;
revoke all privileges on all sequences in schema public from anon;
-- Re-grant the only explicitly required anon table read.
grant select on table public.app_settings to anon;

-- 4) Revoke function execute from anon/PUBLIC, then grant least-privilege execute.
--    Non-extension public functions: authenticated + service_role. Only is_setup_complete also anon.
do $$
declare r record;
begin
  for r in
    select n.nspname as schema_name, p.proname as fn_name, pg_get_function_identity_arguments(p.oid) as args
    from pg_proc p
    join pg_namespace n on n.oid = p.pronamespace
    left join pg_depend d on d.objid = p.oid and d.deptype = 'e'
    where n.nspname = 'public' and d.objid is null
  loop
    execute format('revoke all on function %I.%I(%s) from public, anon', r.schema_name, r.fn_name, r.args);
    execute format('grant execute on function %I.%I(%s) to authenticated, service_role', r.schema_name, r.fn_name, r.args);
    if r.fn_name = 'is_setup_complete' then
      execute format('grant execute on function %I.%I(%s) to anon', r.schema_name, r.fn_name, r.args);
    end if;
  end loop;
end $$;

-- 4b) Preserve original non-public execute restrictions (prod-verified): these non-extension
-- functions were NOT executable by authenticated before hardening; keep them internal/service-role.
revoke execute on function public._evaluate_achievements_internal(p_student_id bigint) from authenticated;
revoke execute on function public.bump_student_metric(p_student_id bigint, p_metric_key text, p_delta numeric) from authenticated;
revoke execute on function public.enforce_iq_attempt_limit() from authenticated;
revoke execute on function public.finalize_iq_attempt(p_attempt_id bigint) from authenticated;
revoke execute on function public.finalize_online_test_attempt(p_attempt_id bigint) from authenticated;
revoke execute on function public.finalize_reading_attempt(p_attempt_id bigint) from authenticated;
revoke execute on function public.get_homework_auto_quiz(p_homework_id bigint) from authenticated;
revoke execute on function public.grade_iq_answer(p_qtype text, p_answer jsonb, p_key jsonb) from authenticated;
revoke execute on function public.grade_reading_answer(p_qtype text, p_answer jsonb, p_key jsonb, p_accepted jsonb) from authenticated;
revoke execute on function public.handle_new_user() from authenticated;
revoke execute on function public.iq_attempt_payload(p_attempt_id bigint) from authenticated;
revoke execute on function public.iq_difficulty_factor(p_difficulty smallint) from authenticated;
revoke execute on function public.iq_performance_level(p_percentage numeric) from authenticated;
revoke execute on function public.placement_attempt_progress(p_attempt_id bigint) from authenticated;
revoke execute on function public.placement_grade_answer(p_question_type text, p_answer_key jsonb, p_accepted_answers jsonb, p_answer jsonb, p_skipped boolean) from authenticated;
revoke execute on function public.placement_normalize_answer(p text) from authenticated;
revoke execute on function public.placement_validate_rubric(p_scores jsonb, p_dims text[]) from authenticated;
revoke execute on function public.prevent_role_escalation() from authenticated;
revoke execute on function public.reading_attempt_payload(p_attempt_id bigint) from authenticated;
revoke execute on function public.reading_norm_answer(p_text text) from authenticated;
revoke execute on function public.submit_homework_auto_stage(p_homework_id bigint, p_stage_key text, p_answers jsonb) from authenticated;
revoke execute on function public.vocabulary_knowledge_for(p_student_id bigint) from authenticated;

-- 5) Prevent future privilege drift from default privileges in public schema (best-effort).
do $ddl$
declare stmt text;
begin
  foreach stmt in array array[
    'alter default privileges for role postgres in schema public revoke all on tables from anon, public',
    'alter default privileges for role postgres in schema public revoke all on sequences from anon, public',
    'alter default privileges for role postgres in schema public revoke all on functions from anon, public',
    'alter default privileges for role supabase_admin in schema public revoke all on tables from anon, public',
    'alter default privileges for role supabase_admin in schema public revoke all on sequences from anon, public',
    'alter default privileges for role supabase_admin in schema public revoke all on functions from anon, public',
    'alter default privileges for role postgres in schema public grant select, insert, update, delete on tables to authenticated, service_role',
    'alter default privileges for role postgres in schema public grant usage, select on sequences to authenticated, service_role',
    'alter default privileges for role postgres in schema public grant execute on functions to authenticated, service_role',
    'alter default privileges for role supabase_admin in schema public grant select, insert, update, delete on tables to authenticated, service_role',
    'alter default privileges for role supabase_admin in schema public grant usage, select on sequences to authenticated, service_role',
    'alter default privileges for role supabase_admin in schema public grant execute on functions to authenticated, service_role'
  ] loop
    begin
      execute stmt;
    exception when others then
      raise notice 'default-privilege stmt skipped: % (%)', stmt, sqlerrm;
    end;
  end loop;
end $ddl$;

-- Rollback (manual): re-grant anon/authenticated as before only after owner review; restore app_settings_public_read using(true) to public; restore homework_orphan_counts def without auth guard. Prefer forward-fix migration.
