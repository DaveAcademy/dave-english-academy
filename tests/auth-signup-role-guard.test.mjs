// B0 static guard: keeps the signup role-escalation fix from silently
// regressing. Scans the migration chain and asserts the FINAL definition
// of each auth trigger function keeps the security properties, and that
// the trusted provisioning path in admin-create-user stays server-side.
// Complements tests/auth-role-escalation.test.mjs (which runs the same
// rules against a real PostgreSQL when binaries are available).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

// All SQL migration files in definition order (numeric prefixes then
// date-based timestamps both sort lexicographically as applied order).
function migrationBodies() {
  const dir = join(root, 'supabase', 'migrations');
  return readdirSync(dir)
    .filter((f) => f.endsWith('.sql'))
    .sort()
    .map((f) => ({ file: f, body: readFileSync(join(dir, f), 'utf8') }));
}

function lastDefinition(bodies, fnName) {
  let found = null;
  for (const { file, body } of bodies) {
    const re = new RegExp(`create or replace function public\\.${fnName}\\(`, 'i');
    if (re.test(body)) found = { file, body };
  }
  assert.ok(found, `no definition of public.${fnName} found in migrations`);
  return found;
}

test('final handle_new_user never seats a privileged role from signup metadata', () => {
  const { file, body } = lastDefinition(migrationBodies(), 'handle_new_user');
  const insertBlock = body.slice(body.indexOf('insert into public.profiles'));
  assert.ok(insertBlock.includes(`'student'::public.user_role`),
    `${file}: profiles insert must hard-code the student role`);
  assert.ok(!/coalesce\s*\(\s*nullif\s*\(\s*new\.raw_user_meta_data->>'role'/i.test(body) &&
    !/requested_role/i.test(body),
    `${file}: signup metadata must not influence the seated role`);
});

test('final prevent_role_escalation only trusts verified service-role requests', () => {
  const { file, body } = lastDefinition(migrationBodies(), 'prevent_role_escalation');
  assert.ok(body.includes(`'service_role'`), `${file}: service-role provisioning path missing`);
  assert.ok(body.includes(`request.jwt.claims`), `${file}: must verify the request claims GUC`);
  assert.ok(body.includes(`app.claiming_first_admin`), `${file}: bootstrap path must be preserved`);
  assert.ok(body.includes(`Only administrators can change roles`), `${file}: admin-only guard must be preserved`);
});

test('admin-create-user provisions roles only via the trusted profiles update', () => {
  const fn = readFileSync(join(root, 'supabase', 'functions', 'admin-create-user', 'index.ts'), 'utf8');
  assert.ok(!fn.includes('user_metadata: { full_name: full_name ?? "", role }'),
    'role must not be passed through forgeable signup metadata');
  assert.ok(/\.from\("profiles"\)\s*\n?\s*\.update\(\{ role \}/.test(fn),
    'must assign the role via the service-role profiles update');
});

test('CreateUserForm surfaces the role-assignment warning', () => {
  const form = readFileSync(
    join(root, 'src', 'features', 'students', 'components', 'CreateUserForm.jsx'), 'utf8');
  assert.ok(form.includes('created.roleWarning'),
    'roleWarning from admin-create-user must be rendered');
});
