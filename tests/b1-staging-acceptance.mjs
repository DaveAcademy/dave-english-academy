// B1 Staging acceptance harness (P1–P10) for houmgtsywbxtgsccrkpi.
// Operational script, not a unit test: node tests/b1-staging-acceptance.mjs
// Credentials are read from local files and never printed.
// P10 re-checks the B0 signup hole under B1 (both protections coexist).
import { createClient } from '@supabase/supabase-js';
import { readFileSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const REF = 'houmgtsywbxtgsccrkpi';
const URL = `https://${REF}.supabase.co`;
const ts = Date.now();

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
const studentCreds = JSON.parse(
  readFileSync(join(credDir, 'staging-student-credentials.local.json'), 'utf8'));
if (adminCreds.project_ref !== REF || studentCreds.project_ref !== REF) {
  throw new Error('local credentials are for a different project');
}

const anon = createClient(URL, anonKey, { auth: { persistSession: false, autoRefreshToken: false } });
// Never signs in: P5 must prove a TRUE anonymous caller is denied. The shared
// `anon` client below signs in as admin/student for setup, which replaces its
// in-memory session and would misrepresent anonymous access.
const anonOnly = createClient(URL, anonKey, { auth: { persistSession: false, autoRefreshToken: false } });
const results = [];
function record(id, ok, detail) {
  results.push({ id, ok, detail });
  console.log(`${ok ? 'PASS' : 'FAIL'} ${id} ${detail}`);
}
function sessionClient(session) {
  return createClient(URL, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { headers: { Authorization: `Bearer ${session.access_token}` } },
  });
}
async function signIn(who, email, password) {
  const { data, error } = await anon.auth.signInWithPassword({ email, password });
  if (error) throw new Error(`${who} login failed: ${error.message}`);
  return { client: sessionClient(data.session), userId: data.user.id };
}

let admin, student, teacher;
{
  const a = await signIn('admin', adminCreds.email, adminCreds.password);
  admin = a.client;
  const { data: isAdmin } = await admin.rpc('is_admin');
  if (isAdmin !== true) throw new Error('signed-in account is not an administrator');
  const s = await signIn('student', studentCreds.email, studentCreds.password);
  student = s.client;
  console.log('admin + student sessions ok');
}

// P1 — teacher provisions through the deployed function, then reads the view.
let teacherEmail;
{
  teacherEmail = `b1.p1.teacher+${ts}@gmail.com`;
  const { data, error } = await admin.functions.invoke('admin-create-user', {
    body: { email: teacherEmail, full_name: 'B1 P1 Teacher', role: 'teacher', levels: ['A'] },
  });
  if (error || data?.error) {
    record('P1', false, `provisioning failed: ${error?.message ?? data?.error}`);
  } else if (data.roleWarning) {
    record('P1', false, `roleWarning: ${data.roleWarning}`);
  } else {
    const t = await signIn('teacher', teacherEmail, data.password);
    teacher = t.client;
    const { data: rows, error: viewErr } = await teacher
      .from('students_view').select('*').limit(50);
    const feeMasked = (rows ?? []).every((r) => r.monthly_fee === null);
    const phoneVisible = (rows ?? []).some((r) => r.phone !== undefined);
    const paidThrough = (rows ?? []).some((r) => 'paid_through_date' in r);
    record('P1', !viewErr && (rows?.length ?? 0) > 0 && feeMasked && phoneVisible && paidThrough,
      `teacher view: ${rows?.length ?? 0} rows, monthly_fee masked=${feeMasked}, phone visible=${phoneVisible}, paid_through_date present=${paidThrough}${viewErr ? ` (${viewErr.message})` : ''}`);
  }
}

// P2 — teacher direct base-table financial read is denied.
if (teacher) {
  const { error } = await teacher.from('students').select('monthly_fee').limit(1);
  record('P2', !!error && /permission denied/i.test(error.message),
    `teacher direct monthly_fee: ${error ? `denied (${error.message})` : 'NOT BLOCKED'}`);
}

// P3 — student sees own row only, masked.
{
  const { data: rows, error } = await student.from('students_view').select('id, monthly_fee');
  record('P3', !error && (rows?.length ?? 0) === 1 && rows[0].monthly_fee === null,
    `student view: ${rows?.length ?? 0} row(s), monthly_fee=${JSON.stringify(rows?.[0]?.monthly_fee ?? null)}${error ? ` (${error.message})` : ''}`);
}

// P4 — student direct personal read denied.
{
  const { error } = await student.from('students').select('phone').limit(1);
  record('P4', !!error && /permission denied/i.test(error.message),
    `student direct phone: ${error ? `denied (${error.message})` : 'NOT BLOCKED'}`);
}

// P5 — anonymous gets nothing (dedicated never-signed-in client).
{
  const a = await anonOnly.from('students').select('id').limit(1);
  const b = await anonOnly.from('students_view').select('id').limit(1);
  const denied = (r) => !!r.error && /permission denied|401|JWT/i.test(r.error.message);
  record('P5', denied(a) && denied(b),
    `anon students: ${a.error ? `denied (${a.error.message})` : 'READ!' } | anon view: ${b.error ? `denied (${b.error.message})` : 'READ!'}`);
}

console.log('--- admin paths follow ---');

// P6 — admin CRUD with RETURNING id + real financials via view.
{
  const { data: ins, error: insErr } = await admin.from('students')
    .insert({ real_name: 'B1 P6 Probe', level: 'A', payment_deadline: 15, monthly_fee: 777 })
    .select('id').single();
  if (insErr || !ins) {
    record('P6', false, `insert failed: ${insErr?.message ?? 'no row'}`);
  } else {
    const { data: upd, error: updErr } = await admin.from('students')
      .update({ monthly_fee: 888 }).eq('id', ins.id).select('id').single();
    const { data: viewRow } = await admin.from('students_view')
      .select('monthly_fee').eq('id', ins.id).maybeSingle();
    const { error: delErr } = await admin.from('students')
      .delete().eq('id', ins.id).select('id');
    record('P6', !updErr && upd?.id === ins.id && viewRow?.monthly_fee === 888 && !delErr,
      `insert/update/delete + RETURNING id ok; view fee after update=${viewRow?.monthly_fee}${updErr ? ` (${updErr.message})` : ''}${delErr ? ` (delete: ${delErr.message})` : ''}`);
  }
}

// P7 — admin definer reports.
{
  const { data: coll, error: collErr } = await admin.rpc('get_payment_collection_summary', {
    p_from: '2026-01-01', p_to: '2026-12-31',
  });
  const { data: feed, error: feedErr } = await admin.rpc('get_activity_feed', { p_limit: 10 });
  record('P7', !collErr && Array.isArray(coll) && !feedErr && Array.isArray(feed),
    `collection summary: ${collErr ? `error ${collErr.message}` : `${coll.length} rows`} | activity feed: ${feedErr ? `error ${feedErr.message}` : `${feed.length} rows`}`);
}

// P8 — student definer game-points history.
{
  const { data, error } = await student.rpc('get_my_game_points');
  record('P8', !error && Array.isArray(data),
    `get_my_game_points: ${error ? `error ${error.message}` : `${data.length} game rows`}`);
}

// P9 — recovery + student login smoke. The recovery request targets a
// deliverable address (the staging student account uses a fake TLD that
// GoTrue rejects); recovery consumes one SMTP send.
{
  const { error: recErr } = await anon.auth.resetPasswordForEmail(`b1.p9+${ts}@gmail.com`);
  const login = await anon.auth.signInWithPassword({
    email: studentCreds.email, password: studentCreds.password,
  });
  record('P9', !recErr && !login.error,
    `recovery ${recErr ? `error: ${recErr.message}` : 'accepted'} | student login ${login.error ? `error: ${login.error.message}` : 'ok'}`);
}

// P10 — B0 protection still intact under B1: signup with teacher metadata.
{
  const email = `b1.p10.attack+${ts}@gmail.com`;
  const { error: signUpErr } = await anon.auth.signUp({
    email, password: `B1p10-${ts}!x`, options: { data: { role: 'teacher' } },
  });
  let role = null;
  if (!signUpErr) {
    const { data } = await admin.from('profiles').select('role').eq('email', email).maybeSingle();
    role = data?.role ?? null;
  }
  record('P10', !signUpErr && role === 'student',
    `B0 signup hole re-check: teacher metadata -> role=${role}${signUpErr ? ` (signup error: ${signUpErr.message})` : ''}`);
}

console.log('--- summary ---');
const failed = results.filter((r) => !r.ok);
console.log(results.length + ' checks, ' + failed.length + ' failed');
process.exit(failed.length ? 1 : 0);
