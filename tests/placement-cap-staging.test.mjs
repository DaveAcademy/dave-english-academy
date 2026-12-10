// placement-cap-staging.test.mjs — live verification of the 10-attempts-per-
// calendar-month cap against the ISOLATED staging project
// (dave-english-academy-homework-test). Reuses the session-emulation pattern
// from placement-staging-lifecycle.test.mjs. Opt-in only:
//   PLACEMENT_STAGING=1 node tests/placement-cap-staging.test.mjs
import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url';

if (!process.env.PLACEMENT_STAGING) {
  console.log('SKIP placement-cap-staging (PLACEMENT_STAGING not set)');
  process.exit(0);
}

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
let failures = 0;
function check(cond, msg) {
  if (!cond) { console.error(`FAIL ${msg}`); failures++; }
  else console.log(`ok ${msg}`);
}

const ACCESS_TOKEN = existsSync(`${homedir()}/.supabase/access-token`)
  ? readFileSync(`${homedir()}/.supabase/access-token`, 'utf8').trim()
  : null;
const STAGING_REF = 'houmgtsywbxtgsccrkpi';
if (!ACCESS_TOKEN) { console.error('SKIP placement-cap-staging (no access token)'); process.exit(0); }

async function mgmtQueryOnce(sql) {
  const res = await fetch(`https://api.supabase.com/v1/projects/${STAGING_REF}/database/query`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${ACCESS_TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ query: sql }),
  });
  const body = await res.json().catch(() => null);
  if (!res.ok) throw new Error(`mgmt ${res.status}: ${JSON.stringify(body).slice(0, 300)}`);
  return body;
}
async function mgmtQuery(sql) {
  for (let attempt = 0; attempt < 3; attempt++) {
    try { return await mgmtQueryOnce(sql); }
    catch (e) {
      if (attempt < 2 && /mgmt 5\d\d/.test(e.message)) { await new Promise(r => setTimeout(r, 3000 * (attempt + 1))); continue; }
      throw e;
    }
  }
}

const MIGRATION = readFileSync(
  root + '/supabase/migrations/20261125000000_placement_max_attempts_10.sql', 'utf8');

// --- session emulation (same as lifecycle test) ---
function sessionSql(sub, stmt) {
  const claims = sub
    ? JSON.stringify({ sub, role: 'authenticated', aud: 'authenticated' }).replace(/'/g, "''")
    : '';
  return [
    'begin;',
    sub ? 'set local role authenticated;' : 'set local role anon;',
    `set local request.jwt.claims = '${claims}';`,
    'drop table if exists _rpc_result;',
    'create temp table _rpc_result(result jsonb, err text) on commit drop;',
    `do $outer$ begin begin insert into _rpc_result(result) select ${stmt}; exception when others then insert into _rpc_result(err) values (sqlerrm); end; end $outer$;`,
    'select * from _rpc_result;',
    'commit;',
  ].join('\n');
}
async function asUser(sub, stmt) {
  const rows = await mgmtQuery(sessionSql(sub, stmt));
  const row = rows[0] || {};
  if (row.err) return { ok: false, error: row.err };
  return { ok: true, json: row.result ?? null };
}
const rpc = (sub, fn) => asUser(sub, `public.${fn}()`);
const ERR = (r) => (r.ok ? 'NO-ERROR' : (r.error || '').slice(0, 140));

// --- 1. Apply the migration (idempotent) to staging -------------------------
await mgmtQuery(MIGRATION);
const cap = await mgmtQuery('select public.placement_max_attempts() as cap');
check(cap[0].cap === 10, `staging placement_max_attempts() = ${cap[0].cap}`);

// --- 2. Synthetic student (fixed id, idempotent teardown) -------------------
const S = '5b3a1c00-0000-4000-8000-0000000000c1';
const EMAIL = 'placement-test-cap@example.com';
const PW = 'Placement-Test-2026!';
const hashRows = await mgmtQuery(`select extensions.crypt('${PW}', extensions.gen_salt('bf')) as h`);
await mgmtQuery(`
  delete from public.placement_attempts where student_id in (
    select id from public.students where profile_id = '${S}');
  delete from public.students where profile_id = '${S}';
  delete from public.profiles where id = '${S}';
  delete from auth.users where id = '${S}' or email = '${EMAIL}';
  insert into auth.users (id, email, encrypted_password, email_confirmed_at, created_at, updated_at,
                          raw_user_meta_data, aud, role)
  values ('${S}', '${EMAIL}', '${hashRows[0].h}', now(), now(), now(),
          '{"role":"student","full_name":"Cap Test Student"}', 'authenticated', 'authenticated');
`);
const srows = await mgmtQuery(`
  insert into public.students (profile_id, real_name, level, payment_deadline, monthly_fee)
  values ('${S}', 'Cap Test Student', 'A', 5, 0) returning id;
`);
const S_ID = srows[0].id;
check(S_ID > 0, `synthetic student created (id=${S_ID})`);

// Helper: reset to N attempts started at the given timestamptz expression.
const seedAttempts = (n, startedExpr, status) => `
  delete from public.placement_attempts where student_id = ${S_ID};
  ${n > 0 ? `
  insert into public.placement_attempts (student_id, deadline, status, format, started_at, submitted_at)
  select ${S_ID}, now() + interval '1 hour', '${status}', 'gv-60', ${startedExpr}, ${startedExpr} + interval '30 minutes'
  from generate_series(1, ${n}) as i;` : ''}
`;

// --- 3. Monthly cap matrix (attempts in the CURRENT month) -------------------
const scenarios = [[0, true], [4, true], [5, true], [9, true], [10, false]];
for (const [used, allowed] of scenarios) {
  await mgmtQuery(seedAttempts(used, `now() - (i || ' minutes')::interval`, 'submitted'));
  const r = await rpc(S, 'start_placement_attempt');
  if (allowed) {
    check(r.ok, `current-month used=${used}: start allowed (${ERR(r)})`);
    if (r.ok && r.json && r.json.attempt_id) {
      await mgmtQuery(`delete from public.placement_attempts where id = ${r.json.attempt_id}`);
    }
  } else {
    check(!r.ok && /attempt limit reached/i.test(r.error),
      `current-month used=${used}: 11th attempt rejected with 'attempt limit reached' (${ERR(r)})`);
  }
}

// --- 4. Previous months never block the current month ------------------------
// 10 submitted attempts started LAST month -> start allowed, and the usage
// RPC must report used=0 for the current month.
await mgmtQuery(seedAttempts(10, `(date_trunc('month', now() at time zone 'Asia/Tashkent') - interval '1 day')::date + time '12:00'`, 'submitted'));
const rPrev = await rpc(S, 'start_placement_attempt');
check(rPrev.ok, `10 attempts last month: start allowed in the new month (${ERR(rPrev)})`);
const usagePrev = await rpc(S, 'placement_monthly_attempts');
check(usagePrev.ok && usagePrev.json.used === 0 && usagePrev.json.remaining === 10,
  `usage RPC ignores previous months (used=${usagePrev.ok ? usagePrev.json.used : '?'})`);
if (rPrev.ok && rPrev.json && rPrev.json.attempt_id) {
  await mgmtQuery(`delete from public.placement_attempts where id = ${rPrev.json.attempt_id}`);
}

// --- 5. Month-boundary bucketing (Tashkent local time) -----------------------
// 10 attempts on the LAST day of the previous month (Tashkent) -> allowed.
await mgmtQuery(seedAttempts(10,
  `(date_trunc('month', now() at time zone 'Asia/Tashkent'))::date - interval '24 hours'`, 'submitted'));
const rLastMonth = await rpc(S, 'start_placement_attempt');
check(rLastMonth.ok, `10 attempts on last day of previous month: start allowed (${ERR(rLastMonth)})`);
if (rLastMonth.ok && rLastMonth.json && rLastMonth.json.attempt_id) {
  await mgmtQuery(`delete from public.placement_attempts where id = ${rLastMonth.json.attempt_id}`);
}
// 10 attempts TODAY (current month) -> rejected.
await mgmtQuery(seedAttempts(10, `now() - (i || ' minutes')::interval`, 'submitted'));
const rToday = await rpc(S, 'start_placement_attempt');
check(!rToday.ok && /attempt limit reached/i.test(rToday.error),
  `10 attempts today: start rejected (${ERR(rToday)})`);

// --- 6. In-progress attempt resumes, never duplicates or gets blocked --------
await mgmtQuery(seedAttempts(9, `now() - (i || ' minutes')::interval`, 'submitted'));
await mgmtQuery(`
  insert into public.placement_attempts (student_id, deadline, status, format, started_at)
  values (${S_ID}, now() + interval '1 hour', 'in_progress', 'gv-60', now());
`);
const rResume = await rpc(S, 'start_placement_attempt');
check(rResume.ok && rResume.json.resumed === true,
  `9 submitted + 1 in_progress (=10 this month): start RESUMES the active attempt (${ERR(rResume)})`);
const usageResume = await rpc(S, 'placement_monthly_attempts');
check(usageResume.ok && usageResume.json.used === 10 && usageResume.json.remaining === 0,
  `usage RPC counts the in-progress attempt (used=10, remaining=0)`);

// --- 7. Expired attempts count toward the month -------------------------------
await mgmtQuery(seedAttempts(10, `now() - (i || ' minutes')::interval`, 'expired'));
const rExp = await rpc(S, 'start_placement_attempt');
check(!rExp.ok && /attempt limit reached/i.test(rExp.error),
  `10 expired attempts this month: new start rejected (${ERR(rExp)})`);

// --- 8. History preservation: re-applying the migration touches nothing ------
await mgmtQuery(seedAttempts(1, `now() - interval '2 hours'`, 'submitted'));
const beforeHist = await mgmtQuery(`select count(*)::int as n, coalesce(sum((result is not null)::int), 0)::int as with_result from public.placement_attempts where student_id = ${S_ID}`);
await mgmtQuery(MIGRATION);
const afterHist = await mgmtQuery(`select count(*)::int as n, coalesce(sum((result is not null)::int), 0)::int as with_result from public.placement_attempts where student_id = ${S_ID}`);
check(beforeHist[0].n === afterHist[0].n && beforeHist[0].with_result === afterHist[0].with_result,
  're-applying the migration does not touch attempt history or results');

// --- teardown ----------------------------------------------------------------
await mgmtQuery(`
  delete from public.placement_attempts where student_id = ${S_ID};
  delete from public.students where id = ${S_ID};
  delete from public.profiles where id = '${S}';
  delete from auth.users where id = '${S}' or email = '${EMAIL}';
`);
console.log(failures === 0 ? 'PLACEMENT-CAP-STAGING ALL CHECKS PASS' : `${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
