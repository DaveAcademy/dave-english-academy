-- B0 (auth hardening): no privileged role can ever be seated from signup
-- metadata, and every privileged role assignment now flows through a
-- request the database can verify.
--
-- 0043 stopped handle_new_user() from ever seating 'administrator' from
-- signup metadata, but deliberately kept honouring metadata role 'teacher',
-- on the assumption that "teacher is only ever set here by the
-- admin-create-user Edge Function, which is already gated on the caller
-- being an administrator". That assumption does not hold at the database
-- level: the on_auth_user_created trigger fires inside GoTrue's own DB
-- session, where a public auth.signUp() call and the Edge Function's
-- service-key auth.admin.createUser() call are completely
-- indistinguishable - GoTrue publishes no JWT-claims context the trigger
-- could inspect. auth.signUp() is a public endpoint and its options.data
-- becomes raw_user_meta_data verbatim, so any anonymous visitor could
-- always create a fully privileged teacher profile via
--   supabase.auth.signUp({ email, password,
--     options: { data: { role: 'teacher' } } })
-- - readable student roster, payments, attendance, exam/homework tooling -
-- with no administrator involvement at any point.
--
-- Fix, two halves:
--
-- 1. INSERT trigger (handle_new_user below): signup metadata is
--    attacker-controlled, so it can only ever seat 'student'. Any other
--    requested role - 'teacher', 'administrator', garbage, or a future
--    enum value - is downgraded to 'student'. Metadata remains trusted
--    for full_name only (cosmetic).
--
-- 2. Privileged provisioning moves to a step the database CAN verify:
--    after the admin-create-user Edge Function creates the auth user, it
--    updates profiles.role over the Data API with the service key. That
--    request runs as service_role, and prevent_role_escalation() below
--    now recognises a genuine service-role request - by its verified
--    request.jwt.claims, or by service_role being the effective DB role -
--    and allows the change. Client keys (anon/authenticated) can never
--    produce either condition, and claim_first_admin()'s bootstrap path
--    (0013) is untouched.
--
-- Preserved behaviour:
--   - Existing student/teacher/administrator accounts and logins: no
--     change (only new-signup INSERTs and role-change UPDATEs are
--     affected; no rows are rewritten).
--   - First-time administrator bootstrap: claim_first_admin() works
--     exactly as before.
--   - Administrator role management in the UI (an existing administrator
--     changing another profile's role): allowed exactly as before.
--   - Password recovery and all authentication flows: untouched.
--   - Student signups (the app never sends a role): byte-identical result.

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = 'public'
as $$
begin
  -- raw_user_meta_data is caller-supplied on the public signup endpoint,
  -- so it can never grant anything but the default role, regardless of
  -- what the caller put in options.data. Privileged roles are assigned
  -- after creation by a verified service-role profiles update.
  insert into public.profiles (id, email, full_name, role)
  values (
    new.id,
    new.email,
    new.raw_user_meta_data->>'full_name',
    'student'::public.user_role
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

create or replace function public.prevent_role_escalation()
returns trigger
language plpgsql
security definer
set search_path = 'public'
as $$
declare
  setup_done boolean;
  caller_role text;
begin
  if new.role <> old.role then
    -- Trusted server-side provisioning path: a genuine service-role
    -- request. Recognised two ways: PostgREST publishes the verified JWT
    -- claims of the service key in request.jwt.claims, and (or) the
    -- request runs with service_role as the effective DB role. Client
    -- keys (anon, authenticated) can never produce either condition, and
    -- users cannot set session GUCs over the API.
    caller_role := coalesce(
      coalesce(nullif(current_setting('request.jwt.claims', true), ''), 'null')::json->>'role',
      current_setting('role', true)
    );
    if caller_role = 'service_role' then
      return new;
    end if;

    select first_admin_created into setup_done from public.app_setup_status where id = true;

    if new.role = 'administrator'
       and not setup_done
       and coalesce(current_setting('app.claiming_first_admin', true), '') = 'true' then
      return new;
    end if;

    if not exists (
      select 1 from public.profiles where id = auth.uid() and role = 'administrator'
    ) then
      raise exception 'Only administrators can change roles';
    end if;
  end if;
  return new;
end;
$$;

-- Both functions are trigger-only; 0003 revoked EXECUTE from PUBLIC and
-- create-or-replace keeps existing privileges, but re-assert the revokes
-- so the guarantee does not depend on replacement semantics.
revoke execute on function public.handle_new_user() from public;
revoke execute on function public.prevent_role_escalation() from public;
