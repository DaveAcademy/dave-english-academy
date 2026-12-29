// admin-create-user-roundtrip.cjs — end-to-end test of the migrated Edge Function.
// 1. Login as staging admin  2. Invoke admin-create-user (throwaway teacher)
// 3. Assert account created  4. Delete the throwaway via Management API (cleanup)
const fs = require('fs');
const path = require('path');
const https = require('https');
const os = require('os');
const { createClient } = require('@supabase/supabase-js');

const REF = 'houmgtsywbxtgsccrkpi';
const mToken = fs.readFileSync(path.join(require('os').homedir(), '.supabase', 'access-token'), 'utf8').trim();
function prodQuery(ref, sql) {
  return new Promise((resolve, reject) => {
    const data = JSON.stringify({ query: sql });
    const req = https.request({ hostname: 'api.supabase.com', path: `/v1/projects/${ref}/database/query`, method: 'POST', headers: { Authorization: `Bearer ${mToken}`, 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(data) } }, r => {
      let s = ''; r.on('data', d => s += d); r.on('end', () => { try { resolve(JSON.parse(s)); } catch (e) { reject(new Error(s.slice(0, 300))); } });
    });
    req.on('error', reject); req.write(data); req.end();
  });
}

(async () => {
  // current anon key (legacy, still valid — used only as apikey by the client)
  const keys = await new Promise((res) => {
    https.get(`https://api.supabase.com/v1/projects/${REF}/api-keys`, { headers: { Authorization: `Bearer ${mToken}` } }, r => { let s = ''; r.on('data', d => s += d); r.on('end', () => res(JSON.parse(s))); });
  });
  const anon = keys.find(k => k.name === 'anon').api_key;
  const sb = createClient(`https://${REF}.supabase.co`, anon, { auth: { persistSession: false, autoRefreshToken: false } });

  const creds = JSON.parse(fs.readFileSync('C:/Users/miste/dave-english-academy-github/phase4-test-credentials.local.json', 'utf8').replace(/^\uFEFF/, ''));
  const admin = creds.users.find(u => u.role === 'admin');
  const { data: sess, error: eL } = await sb.auth.signInWithPassword({ email: admin.email, password: admin.password });
  if (eL) { console.error('[fatal] admin login:', eL.message); process.exit(1); }
  console.log('[ok] admin authenticated (JWT signed by current signing key)');

  const probeEmail = `exp200-probe-${Date.now()}@example.com`;
  const { data: fnData, error: fnError } = await sb.functions.invoke('admin-create-user', {
    body: { email: probeEmail, full_name: 'Exp200 Migration Probe', role: 'teacher' },
  });
  if (fnError) { console.error('[FAIL] invoke:', fnError.message, JSON.stringify(fnData || {})); process.exit(1); }
  const createdOk = fnData && fnData.email === probeEmail && !!fnData.password;
  console.log(createdOk ? '[ok] admin-create-user created the account via the new key path' : `[FAIL] unexpected response: ${JSON.stringify(fnData).slice(0, 200)}`);
  if (fnData && fnData.levelsWarning) console.log('[note] levelsWarning:', fnData.levelsWarning);

  // confirm the auth user exists, then clean up
  const check = await prodQuery(REF, `select count(*) as n from auth.users where email = '${probeEmail}'`);
  console.log('[check] throwaway user rows in auth.users:', check[0].n);
  const del = await prodQuery(REF, `delete from auth.users where email = '${probeEmail}'`);
  const after = await prodQuery(REF, `select count(*) as n from auth.users where email = '${probeEmail}'`);
  console.log('[cleanup] throwaway deleted, remaining:', after[0].n);

  await sb.auth.signOut();
  console.log(createdOk && check[0].n === 1 && after[0].n === 0 ? 'RESULT: EDGE FUNCTION ROUND-TRIP PASSED' : 'RESULT: FAILURES');
  process.exit(createdOk && check[0].n === 1 && after[0].n === 0 ? 0 : 1);
})().catch(e => { console.error('[fatal]', e.message); process.exit(1); });
