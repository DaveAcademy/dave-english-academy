// B0 auth hardening regression suite.
//
// Spins up a throwaway local PostgreSQL cluster (no Docker, no Supabase
// stack) with minimal auth-schema stubs, applies the real migrations that
// define the auth trigger surface (0001, 0002, 0003, 0013, 0043 and the B0
// migration 20261216000000), then runs the full escalation scenario matrix
// as SQL assertions:
//   - normal student signup
//   - signup with teacher / administrator / garbage metadata
//   - first administrator bootstrap (claim_first_admin)
//   - unauthorized role changes (blocked)
//   - legitimate provisioning (administrator session + trusted service-role)
// Skips cleanly when PostgreSQL binaries are not installed.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomInt } from 'node:crypto';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const migrationsDir = join(root, 'supabase', 'migrations');

const MIGRATIONS = [
  '0001_schema.sql',
  '0002_setup_bootstrap.sql',
  '0003_auth_rls.sql',
  '0013_harden_first_admin_bootstrap.sql',
  '0043_block_administrator_role_at_signup.sql',
  '20261216000000_block_privileged_roles_at_signup.sql',
];

for (const m of MIGRATIONS) {
  assert.ok(existsSync(join(migrationsDir, m)), `missing migration file: ${m}`);
}

// Minimal stand-ins for the parts of the Supabase auth schema the
// migrations touch: auth.users (FK target + trigger source) and the GUC
// helpers auth.uid()/auth.role(), using the same nullif/coalesce shape as
// the platform's own definitions so empty-string GUC values behave
// identically.
const AUTH_STUBS = `
create schema if not exists auth;
grant usage on schema auth to public;

create table if not exists auth.users (
  id uuid primary key,
  email text,
  raw_user_meta_data jsonb not null default '{}'::jsonb,
  raw_app_meta_data jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create or replace function auth.uid() returns uuid
language sql stable as $$
  select (coalesce(nullif(current_setting('request.jwt.claims', true), ''), 'null')::json->>'sub')::uuid
$$;

create or replace function auth.role() returns text
language sql stable as $$
  select coalesce(nullif(current_setting('request.jwt.claims', true), ''), 'null')::json->>'role'
$$;

-- Match the platform: service_role exists and bypasses RLS. Superuser
-- (the migration/test owner) can SET ROLE to it, like PostgREST does.
do $$ begin
  if not exists (select 1 from pg_roles where rolname = 'service_role') then
    create role service_role nologin bypassrls;
  end if;
end $$;
`;

// Assertion/SQL helpers used by the scenario matrix.
const SCENARIO_HELPERS = `
create or replace function tests_assert(cond boolean, label text) returns void
language plpgsql as $fn$
begin
  if not cond then
    raise exception 'FAIL: %', label;
  end if;
  raise notice 'ok - %', label;
end;
$fn$;

create or replace function tests_signup(p_email text, p_meta jsonb default '{}'::jsonb) returns uuid
language sql as $fn$
  insert into auth.users (id, email, raw_user_meta_data)
  values (gen_random_uuid(), p_email, p_meta)
  returning id;
$fn$;

create or replace function tests_profile_role(p_id uuid) returns text
language sql as $fn$
  select role::text from public.profiles where id = p_id;
$fn$;

create or replace function tests_set_claims(p_claims text) returns void
language sql as $fn$
  select set_config('request.jwt.claims', p_claims, false);
$fn$;

-- Mirror the platform's provisioning (the Supabase stack grants these
-- outside the repo's migrations; the scratch DB must match or the
-- service_role effective-role scenario is not representative).
grant usage on schema public to service_role;
grant all on all tables in schema public to service_role;
grant all on all sequences in schema public to service_role;

create or replace function tests_expect_error(p_sql text, p_match text, p_label text) returns void
language plpgsql as $fn$
begin
  execute p_sql;
  raise exception 'FAIL: % (no error raised)', p_label;
exception
  when others then
    if p_match is null or sqlerrm ilike '%' || p_match || '%' then
      raise notice 'ok - %', p_label;
    else
      raise exception 'FAIL: % (wrong error: %)', p_label, sqlerrm;
    end if;
end;
$fn$;
`;

// Labels the harness asserts all appear as "ok - <label>" in the output.
const SCENARIO_LABELS = [
  'normal student signup seats role student',
  'normal student signup preserves full_name',
  'signup with teacher metadata is downgraded to student',
  'signup with administrator metadata is downgraded to student',
  'signup with garbage metadata role is downgraded to student',
  'signup with empty-string metadata role defaults to student',
  'signup with no metadata at all defaults to student',
  'first-admin bootstrap promotes via claim_first_admin',
  'bootstrap marks first_admin_created',
  'second bootstrap claim is rejected',
  'student self-promotion to teacher is blocked',
  'student self-promotion to administrator is blocked',
  'student cannot change another profile role',
  'bootstrap marker cannot bypass after setup complete',
  'existing administrator can assign teacher role',
  'teacher-metadata signup stays student until trusted provisioning',
  'trusted service-role provisioning assigns teacher role',
  'service-role can correct roles back to student',
  'service_role effective DB role is also trusted',
  'handle_new_user is not publicly callable',
  'prevent_role_escalation is not publicly callable',
];

const SCENARIOS = `
begin;

-- ============ 1. signup matrix (attacker-controlled metadata) ==========
select tests_set_claims('null');

do $$
declare
  sid uuid; tid uuid; aid uuid; gid uuid; eid uuid; nid uuid; bid uuid; pid uuid;
begin
  -- Normal student signup: exactly what src/lib/auth.js sends.
  sid := tests_signup('student-normal@test.local', '{"full_name":"Normal Student"}');
  perform tests_assert(tests_profile_role(sid) = 'student', 'normal student signup seats role student');
  perform tests_assert((select full_name from public.profiles where id = sid) = 'Normal Student',
    'normal student signup preserves full_name');

  -- THE B0 REGRESSION: teacher role requested through public signup.
  tid := tests_signup('evil-teacher@test.local', '{"role":"teacher","full_name":"Evil Teacher"}');
  perform tests_assert(tests_profile_role(tid) = 'student', 'signup with teacher metadata is downgraded to student');

  -- 0043 regression retained.
  aid := tests_signup('evil-admin@test.local', '{"role":"administrator","full_name":"Evil Admin"}');
  perform tests_assert(tests_profile_role(aid) = 'student', 'signup with administrator metadata is downgraded to student');

  -- Not a member of the enum: must still land safely on student.
  gid := tests_signup('garbage@test.local', '{"role":"superadmin"}');
  perform tests_assert(tests_profile_role(gid) = 'student', 'signup with garbage metadata role is downgraded to student');

  eid := tests_signup('empty-role@test.local', '{"role":""}');
  perform tests_assert(tests_profile_role(eid) = 'student', 'signup with empty-string metadata role defaults to student');

  nid := tests_signup('no-metadata@test.local');
  perform tests_assert(tests_profile_role(nid) = 'student', 'signup with no metadata at all defaults to student');

  -- ============ 2. first administrator bootstrap ==========================
  bid := tests_signup('bootstrap@test.local', '{"full_name":"Bootstrap Admin"}');
  perform tests_set_claims(format('{"sub":"%s","role":"authenticated"}', bid));
  perform public.claim_first_admin();
  perform tests_assert(tests_profile_role(bid) = 'administrator', 'first-admin bootstrap promotes via claim_first_admin');
  perform tests_assert((select first_admin_created from public.app_setup_status where id = true),
    'bootstrap marks first_admin_created');
  -- Clear the transaction-local marker the RPC set, like a fresh request.
  perform set_config('app.claiming_first_admin', '', false);

  perform tests_expect_error('select public.claim_first_admin()', 'already been completed',
    'second bootstrap claim is rejected');

  -- ============ 3. unauthorized role changes ==============================
  perform tests_set_claims(format('{"sub":"%s","role":"authenticated"}', sid));
  perform tests_expect_error(format('update public.profiles set role = %L where id = %L', 'teacher', sid),
    'Only administrators can change roles', 'student self-promotion to teacher is blocked');
  perform tests_expect_error(format('update public.profiles set role = %L where id = %L', 'administrator', sid),
    'Only administrators can change roles', 'student self-promotion to administrator is blocked');
  perform tests_expect_error(format('update public.profiles set role = %L where id = %L', 'teacher', tid),
    'Only administrators can change roles', 'student cannot change another profile role');

  -- A client cannot legitimately set app.claiming_first_admin, but prove
  -- the marker alone is worthless once setup is complete anyway.
  perform set_config('app.claiming_first_admin', 'true', false);
  perform tests_expect_error(format('update public.profiles set role = %L where id = %L', 'administrator', sid),
    'Only administrators can change roles', 'bootstrap marker cannot bypass after setup complete');
  perform set_config('app.claiming_first_admin', '', false);

  -- ============ 4. legitimate privileged provisioning =====================
  -- 4a. An existing administrator changing roles through the UI (this is
  -- how prevent_role_escalation always allowed role management).
  perform tests_set_claims(format('{"sub":"%s","role":"authenticated"}', bid));
  update public.profiles set role = 'teacher' where id = tid;
  perform tests_assert(tests_profile_role(tid) = 'teacher', 'existing administrator can assign teacher role');

  -- 4b. End-to-end simulation of the hardened admin-create-user flow:
  -- createUser (teacher metadata present, lands student) then the trusted
  -- service-role profiles update.
  perform tests_set_claims('null');
  pid := tests_signup('provisioned-teacher@test.local', '{"role":"teacher","full_name":"Provisioned Teacher"}');
  perform tests_assert(tests_profile_role(pid) = 'student',
    'teacher-metadata signup stays student until trusted provisioning');
  perform tests_set_claims('{"role":"service_role"}');
  update public.profiles set role = 'teacher' where id = pid;
  perform tests_assert(tests_profile_role(pid) = 'teacher', 'trusted service-role provisioning assigns teacher role');
  update public.profiles set role = 'student' where id = pid;
  perform tests_assert(tests_profile_role(pid) = 'student', 'service-role can correct roles back to student');

  -- 4c. Direct trusted session (psql runbook / SET ROLE service_role, no
  -- JWT context at all - exercises the effective-role fallback).
  perform set_config('request.jwt.claims', '', false);
  set local role service_role;
  update public.profiles set role = 'teacher' where id = pid;
  reset role;
  perform tests_assert(tests_profile_role(pid) = 'teacher', 'service_role effective DB role is also trusted');
end $$;

-- ============ 5. trigger functions stay non-callable =====================
select tests_assert(not has_function_privilege('public', 'public.handle_new_user()', 'EXECUTE'),
  'handle_new_user is not publicly callable');
select tests_assert(not has_function_privilege('public', 'public.prevent_role_escalation()', 'EXECUTE'),
  'prevent_role_escalation is not publicly callable');

commit;
`;

function run(cmd, args, opts = {}) {
  const r = spawnSync(cmd, args, { encoding: 'utf8', windowsHide: true, ...opts });
  if (r.error && r.error.code === 'ENOENT') return null;
  return r;
}

function haveBinary(cmd) {
  const r = run(cmd, ['--version']);
  return r !== null && r.status === 0;
}

test('signup metadata can never seat a privileged role (B0)', { timeout: 180_000 }, () => {
  if (!haveBinary('initdb') || !haveBinary('pg_ctl') || !haveBinary('psql')) {
    console.log('skip: PostgreSQL binaries not found (install via: scoop install postgresql)');
    return;
  }

  const workDir = mkdtempSync(join(tmpdir(), 'b0-auth-pg-'));
  const dataDir = join(workDir, 'data');
  const port = randomInt(21000, 39999);
  let started = false;

  const psql = (args) => {
    const r = run('psql', ['-h', '127.0.0.1', '-p', String(port), '-U', 'postgres', '-v', 'ON_ERROR_STOP=1', ...args]);
    assert.ok(r, 'psql did not run');
    return r;
  };

  try {
    // --- boot a scratch cluster -------------------------------------------
    let r = run('initdb', ['-D', dataDir, '-A', 'trust', '-U', 'postgres', '-E', 'UTF8', '--no-locale']);
    assert.equal(r.status, 0, `initdb failed:\n${r.stdout}\n${r.stderr}`);

    // Random port, loopback only - avoids colliding with any local server.
    const conf = join(dataDir, 'postgresql.conf');
    writeFileSync(conf, `\nport = ${port}\nlisten_addresses = '127.0.0.1'\n`, { flag: 'a' });

    // stdio: 'ignore' is essential on Windows - the detached postgres
    // grandchild inherits pg_ctl's pipe handles otherwise, and spawnSync
    // then waits forever for pipe EOF after pg_ctl has exited.
    r = run('pg_ctl', ['-D', dataDir, '-l', join(workDir, 'pg.log'), '-w', 'start'], { stdio: 'ignore' });
    assert.equal(r.status, 0, `pg_ctl start failed:\n${r.stdout}\n${r.stderr}`);
    started = true;

    r = psql(['-d', 'postgres', '-c', 'create database b0regress']);
    assert.equal(r.status, 0, `createdb failed:\n${r.stdout}\n${r.stderr}`);

    // --- Supabase-shaped auth stubs (the real thing lives in GoTrue) ------
    writeFileSync(join(workDir, 'auth-stubs.sql'), AUTH_STUBS);
    r = psql(['-d', 'b0regress', '-f', join(workDir, 'auth-stubs.sql')]);
    assert.equal(r.status, 0, `auth stubs failed:\n${r.stdout}\n${r.stderr}`);

    // --- apply the real migration chain ------------------------------------
    for (const m of MIGRATIONS) {
      r = psql(['-d', 'b0regress', '-f', join(migrationsDir, m)]);
      assert.equal(r.status, 0, `migration ${m} failed:\n${r.stdout}\n${r.stderr}`);
    }

    // --- scenario helpers (reference the migrated schema) -------------------
    writeFileSync(join(workDir, 'helpers.sql'), SCENARIO_HELPERS);
    r = psql(['-d', 'b0regress', '-f', join(workDir, 'helpers.sql')]);
    assert.equal(r.status, 0, `scenario helpers failed:\n${r.stdout}\n${r.stderr}`);

    // --- run the scenario matrix -------------------------------------------
    writeFileSync(join(workDir, 'scenarios.sql'), SCENARIOS);
    r = psql(['-d', 'b0regress', '-f', join(workDir, 'scenarios.sql')]);
    const out = (r.stdout || '') + (r.stderr || '');
    assert.equal(r.status, 0, `scenario SQL failed:\n${out}`);
    for (const line of SCENARIO_LABELS) {
      assert.ok(out.includes(`ok - ${line}`), `scenario did not pass: ${line}\n${out}`);
    }
    assert.ok(!out.includes('FAIL:'), `scenario reported FAIL:\n${out}`);
  } finally {
    if (started) run('pg_ctl', ['-D', dataDir, '-m', 'fast', 'stop'], { stdio: 'ignore' });
    rmSync(workDir, { recursive: true, force: true, maxRetries: 5 });
  }
});
