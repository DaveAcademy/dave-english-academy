// rls-post-probes.cjs — post-implementation access probes (read-only SELECTs only).
// anon probe (publishable key) | student probe (session JWT) | service probe (sb_secret).
const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');

const REF = 'houmgtsywbxtgsccrkpi';
const parsed = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'staging-api-keys.local.json'), 'utf8').replace(/^\uFEFF/, ''));
const cred = JSON.parse(fs.readFileSync('C:/Users/miste/dave-english-academy-github/level-test-credentials.local.json', 'utf8').replace(/^\uFEFF/, ''));
const TABLES = ['game_points_forensic_log', 'game_level_corrections'];

(async () => {
  // 1. anonymous probe (publishable key, no session)
  const sbAnon = createClient(`https://${REF}.supabase.co`, parsed.publishableKey, { auth: { persistSession: false, autoRefreshToken: false } });
  for (const t of TABLES) {
    const { data, error } = await sbAnon.from(t).select('*').limit(1);
    console.log(`anon SELECT ${t}: ${error ? 'DENIED (' + (error.message || '').slice(0, 60) + ')' : 'ALLOWED rows=' + (data || []).length}`);
  }

  // 2. authenticated student probe (exp200.level-a session)
  const student = cred.users.find(u => u.email === 'exp200.level-a@example.com');
  const sbStudent = createClient(`https://${REF}.supabase.co`, parsed.publishableKey, { auth: { persistSession: false, autoRefreshToken: false } });
  const { error: eL } = await sbStudent.auth.signInWithPassword({ email: student.email, password: student.password });
  if (eL) { console.error('[fatal] student login:', eL.message); process.exit(1); }
  for (const t of TABLES) {
    const { data, error } = await sbStudent.from(t).select('*').limit(1);
    console.log(`student SELECT ${t}: ${error ? 'DENIED (' + (error.message || '').slice(0, 60) + ')' : 'ALLOWED rows=' + (data || []).length}`);
  }

  // 3. service probe (sb_secret — bypasses RLS)
  const sbService = createClient(`https://${REF}.supabase.co`, parsed.secretKey, { auth: { persistSession: false, autoRefreshToken: false } });
  for (const t of TABLES) {
    const { data, error } = await sbService.from(t).select('*').limit(1);
    console.log(`service SELECT ${t}: ${error ? 'ERROR ' + (error.message || '').slice(0, 60) : 'OK rows=' + (data || []).length}`);
  }

  // 4. postgres probe (Management API = postgres role, bypasses RLS as owner)
  const https = require('https');
  const mToken = fs.readFileSync(path.join(require('os').homedir(), '.supabase', 'access-token'), 'utf8').trim();
  for (const t of TABLES) {
    const r = await new Promise((res) => {
      const data = JSON.stringify({ query: `select count(*)::int as n from public.${t}` });
      const req = https.request({ hostname: 'api.supabase.com', path: `/v1/projects/${REF}/database/query`, method: 'POST', headers: { Authorization: `Bearer ${mToken}`, 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(data) } }, r2 => {
        let s = ''; r2.on('data', d => s += d); r2.on('end', () => res({ status: r2.statusCode, body: s }));
      });
      req.on('error', e => res({ status: 'ERR', body: e.message })); req.write(data); req.end();
    });
    console.log(`postgres SELECT ${t}: ${r.status === 200 ? 'OK (' + JSON.parse(r.body)[0].n + ' rows)' : 'FAIL ' + r.body.slice(0, 50)}`);
  }
  await sbStudent.auth.signOut();
})().catch(e => { console.error('[fatal]', e.message); process.exit(1); });
