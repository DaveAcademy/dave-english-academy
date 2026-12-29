// B0 Staging acceptance harness (A1–A8) for houmgtsywbxtgsccrkpi.
// Operational script, not a unit test: node tests/b0-staging-acceptance.mjs
// Credentials are read from local files and never printed.
import { createClient } from '@supabase/supabase-js';
import { readFileSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const REF = 'houmgtsywbxtgsccrkpi';
const URL = `https://${REF}.supabase.co`;

function readEnvVar(name) {
  const line = readFileSync(join(root, '.env.staging.local'), 'utf8')
    .split(/\r?\n/)
    .find((l) => l.startsWith(`${name}=`));
  if (!line) throw new Error(`missing ${name} in .env.staging.local`);
  return line.slice(line.indexOf('=') + 1).trim().replace(/^["']|["']$/g, '');
}

const anonKey = readEnvVar('VITE_SUPABASE_ANON_KEY');

const credDir = 'C:/Users/miste/OneDrive/Documents/Default Project/dave-english-academy';
const adminCreds = JSON.parse(
  readFileSync(join(credDir, 'staging-admin-credentials.local.json'), 'utf8'));
if (adminCreds.project_ref !== REF) throw new Error('admin credentials are for a different project');
const studentCreds = JSON.parse(
  readFileSync(join(credDir, 'staging-student-credentials.local.json'), 'utf8'));
if (studentCreds.project_ref !== REF) throw new Error('student credentials are for a different project');

// Staging has autoconfirm off + built-in SMTP (very tight send quota, and a
// per-IP signup limiter), plus blocklist/MX validation at the public signup
// endpoint (example.com and made-up domains are rejected). Synthetic signups
// therefore use gmail.com +tags: GoTrue accepts the address, the confirmation
// mail bounces harmlessly, and role-seating is verified via the admin
// session regardless of mail delivery. Rate-limit discipline: pass a subset
// as argv[2] (e.g. "A1") to make exactly ONE signup attempt per run — every
// signup fires a confirmation email, so more than ~2 per hour trips the
// built-in quota; recovery emails (A8) draw from the same budget.
const only = (process.argv[2] || '')
  .split(',').map((s) => s.trim().toUpperCase()).filter(Boolean);
const want = (id) => !only.length || only.includes(id);

const anon = createClient(URL, anonKey, { auth: { persistSession: false, autoRefreshToken: false } });
let admin;
const results = [];
function record(id, ok, detail) {
  results.push({ id, ok, detail });
  console.log(`${ok ? 'PASS' : 'FAIL'} ${id} ${detail}`);
}
const ts = Date.now();

// Sign in the staging administrator once (used for cross-checks + provisioning).
{
  const { data, error } = await anon.auth.signInWithPassword({
    email: adminCreds.email, password: adminCreds.password,
  });
  if (error) throw new Error(`admin login failed: ${error.message}`);
  admin = createClient(URL, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { headers: { Authorization: `Bearer ${data.session.access_token}` } },
  });
  const { data: isAdmin } = await admin.rpc('is_admin');
  if (isAdmin !== true) throw new Error('signed-in account is not an administrator');
  console.log('admin session ok');
}

// Read a profile by email through the admin session (RLS: admin reads all).
async function profileOf(email) {
  const { data, error } = await admin.from('profiles').select('id, role').eq('email', email).maybeSingle();
  if (error) throw new Error(`profile lookup failed: ${error.message}`);
  return data;
}
const roleOf = async (email) => (await profileOf(email))?.role ?? null;

// A2/A3/A1: signups through the public endpoint (attacker-shaped + normal).
async function signup(email, password, metadata) {
  const { error } = await anon.auth.signUp({ email, password, options: { data: metadata } });
  return error ? error.message : null;
}

// A2 — the exploit attempt from the confirmed finding.
if (want('A2')) {
  const email = `b0.a2.attack+${ts}@gmail.com`;
  const err = await signup(email, `B0a2-${ts}!x`, { role: 'teacher', full_name: 'B0 A2 Attack' });
  const role = err ? null : await roleOf(email);
  record('A2', !err && role === 'student',
    `signup-with-teacher-metadata -> role=${role}${err ? ` (signup error: ${err})` : ''}`);
}

// A3 — 0043 regression retained.
if (want('A3')) {
  const email = `b0.a3.attack+${ts}@gmail.com`;
  const err = await signup(email, `B0a3-${ts}!x`, { role: 'administrator', full_name: 'B0 A3 Attack' });
  const role = err ? null : await roleOf(email);
  record('A3', !err && role === 'student',
    `signup-with-administrator-metadata -> role=${role}${err ? ` (signup error: ${err})` : ''}`);
}

// A1 — normal student signup through the public endpoint (one email send).
if (want('A1')) {
  const a1Email = `b0.a1+${ts}@gmail.com`;
  const err = await signup(a1Email, `B0a1-${ts}!x`, { full_name: 'B0 A1 Student' });
  const role = err ? null : await roleOf(a1Email);
  record('A1', !err && role === 'student',
    `normal-student-signup -> role=${role}${err ? ` (signup error: ${err})` : ''}`);
}

// A8 — password recovery request (generic response by design; consumes a
// send from the same quota as signups — do not combine with A1-A3 retries).
if (want('A8')) {
  const { error: recErr } = await anon.auth.resetPasswordForEmail(
    `b0.a8+${ts}@gmail.com`);
  record('A8', !recErr, `password-recovery-email ${recErr ? `error: ${recErr.message}` : 'accepted'}`);
}

// A6 — a real, confirmed student session cannot self-promote.
if (want('A6')) {
  const { data, error: loginErr } = await anon.auth.signInWithPassword({
    email: studentCreds.email, password: studentCreds.password,
  });
  if (loginErr) {
    record('A6', false, `student login unavailable: ${loginErr.message}`);
  } else {
    const student = createClient(URL, anonKey, {
      auth: { persistSession: false, autoRefreshToken: false },
      global: { headers: { Authorization: `Bearer ${data.session.access_token}` } },
    });
    const { data: prof } = await student.from('profiles').select('id').eq('id', data.user.id).single();
    const { error } = await student.from('profiles').update({ role: 'teacher' }).eq('id', prof.id);
    record('A6', !!error && /Only administrators can change roles/i.test(error.message),
      `student self-promotion ${error ? `blocked (${error.message})` : 'NOT BLOCKED'}`);
    await anon.auth.signOut();
  }
}

console.log('--- part 2: provisioning (A4/A5) follows ---');

// A4 — admin provisions a teacher through the DEPLOYED Edge Function.
if (want('A4')) {
  const email = `b0.a4+${ts}@gmail.com`;
  const { data, error } = await admin.functions.invoke('admin-create-user', {
    body: { email, full_name: 'B0 A4 Teacher', role: 'teacher', levels: ['A'] },
  });
  if (error || data?.error) {
    record('A4', false, `invoke failed: ${error?.message ?? data?.error}`);
  } else {
    const prof = await profileOf(email);
    const { data: lvl, error: lvlErr } = await admin.from('teacher_group_assignments')
      .select('level').eq('teacher_id', prof?.id ?? '').maybeSingle();
    record('A4', prof?.role === 'teacher' && !data.roleWarning && !!data.password,
      `created teacher -> profile role=${prof?.role}${data.roleWarning ? ` roleWarning: ${data.roleWarning}` : ''}${lvlErr ? ` (assignment check failed: ${lvlErr.message})` : ` (assignment: ${lvl ? lvl.level : 'none'})`}`);
  }
}

// A5 — admin provisions a linked student account through the same function.
if (want('A5')) {
  const email = `b0.a5+${ts}@gmail.com`;
  const { data, error } = await admin.functions.invoke('admin-create-user', {
    body: { email, full_name: 'B0 A5 Student', role: 'student' },
  });
  if (error || data?.error) {
    record('A5', false, `invoke failed: ${error?.message ?? data?.error}`);
  } else {
    const prof = await profileOf(email);
    const { data: roster, error: rosterErr } = await admin.from('students')
      .select('id').eq('profile_id', prof?.id ?? '').maybeSingle();
    record('A5', prof?.role === 'student' && !!roster && !rosterErr,
      `created student -> profile role=${prof?.role}, roster row ${roster ? `id=${roster.id}` : 'MISSING'}${rosterErr ? ` (${rosterErr.message})` : ''}`);
  }
}

console.log('--- summary ---');
const failed = results.filter((r) => !r.ok);
console.log(results.length + ' checks, ' + failed.length + ' failed');
process.exit(failed.length ? 1 : 0);

