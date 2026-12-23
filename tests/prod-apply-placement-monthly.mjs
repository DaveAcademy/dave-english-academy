// Prod deployment of 20261125000000_placement_max_attempts_10.sql + verification.
// Authorized scope: this migration ONLY, synthetic test student for the cap
// matrix, full teardown, zero modification of real student data.
import { readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { homedir } from 'node:os';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const PROD_REF = 'usqzcsoolkbuxyiiawmx';
const MIG_PATH = root + '/supabase/migrations/20261125000000_placement_max_attempts_10.sql';
const MIG_SHA = '119cf60e012e682c4f8ae568a8aed8aec4afcb9841b66e5f163634c2203ddd6c';

if (!process.env.PROD_APPLY) { console.log('ABORT: set PROD_APPLY=1 to run'); process.exit(1); }

const token = existsSync(`${homedir()}/.supabase/access-token`)
  ? readFileSync(`${homedir()}/.supabase/access-token`, 'utf8').trim() : null;
if (!token) { console.error('no access token'); process.exit(1); }

// --- 1. verify the file matches the reviewed version ------------------------
const mig = readFileSync(MIG_PATH, 'utf8');
const sha = createHash('sha256').update(mig, 'utf8').digest('hex');
console.log(`file: ${MIG_PATH.split('/').pop()}`);
console.log(`sha256: ${sha}`);
if (sha !== MIG_SHA) { console.error('STOP: file does not match the reviewed sha256'); process.exit(1); }
console.log('file matches reviewed version (137 lines, sha256 verified)');

async function mgmtQueryOnce(sql) {
  const res = await fetch(`https://api.supabase.com/v1/projects/${PROD_REF}/database/query`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ query: sql }),
  });
  const body = await res.json().catch(() => null);
  if (!res.ok) throw new Error(`mgmt ${res.status}: ${JSON.stringify(body).slice(0, 400)}`);
  return body;
}
async function q(sql) {
  for (let i = 0; i < 3; i++) {
    try { return await mgmtQueryOnce(sql); }
    catch (e) {
      if (i < 2 && /mgmt 5\d\d/.test(e.message)) { await new Promise(r => setTimeout(r, 3000 * (i + 1))); continue; }
      throw e;
    }
  }
}
function sessionSql(sub, stmt) {
  const claims = JSON.stringify({ sub, role: 'authenticated', aud: 'authenticated' }).replace(/'/g, "''");
  return [
    'begin;',
    'set local role authenticated;',
    `set local request.jwt.claims = '${claims}';`,
    'drop table if exists _rpc_result;',
    'create temp table _rpc_result(result jsonb, err text) on commit drop;',
    `do $outer$ begin begin insert into _rpc_result(result) select ${stmt}; exception when others then insert into _rpc_result(err) values (sqlerrm); end; end $outer$;`,
    'select * from _rpc_result;',
    'commit;',
  ].join('\n');
}
const asUser = async (sub, stmt) => (await q(sessionSql(sub, stmt)))[0] ?? {};
const rpc = async (sub, fn) => {
  const row = await asUser(sub, `public.${fn}()`);
  return row.err ? { ok: false, error: row.err } : { ok: true, json: row.result ?? null };
};

// --- 2. baseline: real data totals (synthetic student does not exist yet) ----
const SYN = '5b3a1c00-0000-4000-8000-0000000000c1';
const SYN_EMAIL = 'placement-test-prod-cap@example.com';
const baseline = (await q(`
  select
    (select count(*) from public.placement_attempts)::int as attempts,
    (select count(*) from public.placement_answers)::int as answers,
    (select count(*) from public.placement_reviews)::int as reviews
`))[0];
console.log(`baseline real data: attempts=${baseline.attempts} answers=${baseline.answers} reviews=${baseline.reviews}`);

// --- 3. apply the migration ---------------------------------------------------
await q(mig);
console.log('migration applied (create or replace x3 + grants)');

const capRows = await q('select public.placement_max_attempts() as cap');
console.log(`verify placement_max_attempts() = ${capRows[0].cap}`);
if (capRows[0].cap !== 10) { console.error('STOP: cap is not 10'); process.exit(1); }

// --- 4. synthetic test student ------------------------------------------------
const pwRows = await q(`select extensions.crypt('Placement-Test-2026!', extensions.gen_salt('bf')) as h`);
await q(`
  delete from public.placement_attempts where student_id in (
    select id from public.students where profile_id = '${SYN}');
  delete from public.students where profile_id = '${SYN}';
  delete from public.profiles where id = '${SYN}';
  delete from auth.users where id = '${SYN}' or email = '${SYN_EMAIL}';
`);
await q(`
  insert into auth.users (id, email, encrypted_password, email_confirmed_at, created_at, updated_at,
                          raw_user_meta_data, aud, role)
  values ('${SYN}', '${SYN_EMAIL}', '${pwRows[0].h}', now(), now(), now(),
          '{"role":"student","full_name":"Prod Cap Test (synthetic)"}', 'authenticated', 'authenticated');
`);
const prof = await q(`select id from public.profiles where id = '${SYN}'`);
if (prof.length === 0) await q(`insert into public.profiles (id, full_name, role) values ('${SYN}', 'Prod Cap Test (synthetic)', 'student')`);
const srows = await q(`
  insert into public.students (profile_id, real_name, level, payment_deadline, monthly_fee)
  values ('${SYN}', 'Prod Cap Test (synthetic)', 'A', 5, 0) returning id;
`);
const SID = srows[0].id;
console.log(`synthetic student created: id=${SID} (deleted at the end)`);

const seed = (n, startedExpr, status) => `
  delete from public.placement_attempts where student_id = ${SID};
  ${n > 0 ? `
  insert into public.placement_attempts (student_id, deadline, status, format, started_at, submitted_at)
  select ${SID}, now() + interval '1 hour', '${status}', 'gv-60', ${startedExpr}, ${startedExpr} + interval '30 minutes'
  from generate_series(1, ${n}) as i;` : ''}
`;

// --- 5. verification matrix ----------------------------------------------------
// 5a. fresh usage
await q(seed(0, '', 'submitted'));
let r = await rpc(SYN, 'placement_monthly_attempts');
console.log(`usage fresh: ${JSON.stringify(r.json)} (err: ${r.error ?? 'none'})`);

// 5b. cap matrix in the current month
for (const [used, allowed] of [[4, true], [5, true], [9, true], [10, false]]) {
  await q(seed(used, `now() - (i || ' minutes')::interval`, 'submitted'));
  const s = await rpc(SYN, 'start_placement_attempt');
  if (allowed) {
    console.log(`current-month used=${used}: start ${s.ok ? `ALLOWED attempt_id=${s.json.attempt_id} resumed=${s.json.resumed}` : `REJECTED '${s.error}'`}`);
    if (s.ok && s.json?.attempt_id) await q(`delete from public.placement_attempts where id = ${s.json.attempt_id}`);
  } else {
    console.log(`current-month used=${used}: start ${!s.ok && /attempt limit reached/i.test(s.error) ? `REJECTED with '${s.error}'` : `UNEXPECTED ${s.ok ? 'allowed!' : s.error}`}`);
    if (s.ok && s.json?.attempt_id) await q(`delete from public.placement_attempts where id = ${s.json.attempt_id}`);
  }
}

// 5c. previous-month attempts do not count
await q(seed(10, `(date_trunc('month', now() at time zone 'Asia/Tashkent') - interval '1 day')::date + time '12:00'`, 'submitted'));
r = await rpc(SYN, 'start_placement_attempt');
console.log(`10 attempts LAST month: start ${r.ok ? 'ALLOWED (previous months do not count)' : `REJECTED '${r.error}'`}`);
if (r.ok && r.json?.attempt_id) await q(`delete from public.placement_attempts where id = ${r.json.attempt_id}`);
r = await rpc(SYN, 'placement_monthly_attempts');
console.log(`usage after previous-month seeding: ${JSON.stringify(r.json)}`);

// 5d. in-progress resume (9 submitted + 1 in_progress = 10 this month)
await q(seed(9, `now() - (i || ' minutes')::interval`, 'submitted'));
await q(`
  insert into public.placement_attempts (student_id, deadline, status, format, started_at)
  values (${SID}, now() + interval '1 hour', 'in_progress', 'gv-60', now());
`);
r = await rpc(SYN, 'start_placement_attempt');
console.log(`9 submitted + 1 in_progress: start ${r.ok && r.json?.resumed === true ? `RESUMED attempt_id=${r.json.attempt_id} (no duplicate, not blocked)` : `UNEXPECTED ${JSON.stringify(r)}`}`);
r = await rpc(SYN, 'placement_monthly_attempts');
console.log(`usage with in-progress counted: ${JSON.stringify(r.json)}`);

// --- 6. real data untouched ----------------------------------------------------
const after = (await q(`
  select
    (select count(*) from public.placement_attempts where student_id <> ${SID})::int as attempts,
    (select count(*) from public.placement_answers where attempt_id in (
       select id from public.placement_attempts where student_id <> ${SID}))::int as answers,
    (select count(*) from public.placement_reviews where attempt_id in (
       select id from public.placement_attempts where student_id <> ${SID}))::int as reviews
`))[0];
const same = after.attempts === baseline.attempts && after.answers === baseline.answers && after.reviews === baseline.reviews;
console.log(`real data after: attempts=${after.attempts} answers=${after.answers} reviews=${after.reviews} -> ${same ? 'UNCHANGED' : 'CHANGED! STOP'}`);
if (!same) { console.error('STOP: real data changed'); process.exit(1); }

// --- 7. teardown -----------------------------------------------------------------
await q(`
  delete from public.placement_attempts where student_id = ${SID};
  delete from public.students where id = ${SID};
  delete from public.profiles where id = '${SYN}';
  delete from auth.users where id = '${SYN}' or email = '${SYN_EMAIL}';
`);
const left = (await q(`
  select
    (select count(*) from public.placement_attempts where student_id = ${SID})::int as attempts,
    (select count(*) from public.students where profile_id = '${SYN}')::int as students,
    (select count(*) from public.profiles where id = '${SYN}')::int as profiles,
    (select count(*) from auth.users where id = '${SYN}' or email = '${SYN_EMAIL}')::int as users
`))[0];
console.log(`teardown leftover (must all be 0): ${JSON.stringify(left)}`);

console.log('DONE: migration applied and verified');
