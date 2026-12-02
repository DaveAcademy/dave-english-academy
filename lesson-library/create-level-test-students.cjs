// create-level-test-students.cjs â€” Phase 4 helper (STAGING ONLY).
// Creates four additive test students (one per academy level A1/A/B/C) via the
// Supabase admin API, so every level's access can be verified end-to-end.
// Additive only: never modifies existing users/rows. Writes credentials to
// lesson-library/level-test-credentials.local.json (gitignored pattern .local.json).
const fs = require('fs');
const path = require('path');
const https = require('https');
const { createClient } = require('@supabase/supabase-js');

const REF = 'houmgtsywbxtgsccrkpi';
const ROOT = path.resolve(__dirname, '..');
const envText = fs.readFileSync(path.join(ROOT, '.env.phase4.local'), 'utf8').replace(/^\uFEFF/, '');
const env = {};
for (const line of envText.split(/\r?\n/)) {
  const m = line.match(/^([A-Z_]+)=(.*)$/);
  if (m) env[m[1]] = m[2].replace(/^"|"$/g, '');
}

function apiGet(p) {
  return new Promise((res, rej) => {
    https.get(`https://api.supabase.com/v1${p}`, { headers: { Authorization: `Bearer ${fs.readFileSync(path.join(require('os').homedir(), '.supabase', 'access-token'), 'utf8').trim()}` } }, r => {
      let s = ''; r.on('data', d => s += d); r.on('end', () => { try { res(JSON.parse(s)); } catch (e) { rej(new Error(s.slice(0, 200))); } });
    }).on('error', rej);
  });
}

const LEVELS = [
  { level: 'A', email: 'exp200.level-a@example.com', name: 'Exp200 LevelA Test' },
  { level: 'A1', email: 'exp200.level-a1@example.com', name: 'Exp200 LevelA1 Test' },
  { level: 'B', email: 'exp200.level-b@example.com', name: 'Exp200 LevelB Test' },
  { level: 'C', email: 'exp200.level-c@example.com', name: 'Exp200 LevelC Test' },
];

(async () => {
  const token = fs.readFileSync(path.join(require('os').homedir(), '.supabase', 'access-token'), 'utf8').trim();
  let keys = null;
  for (let i = 0; i < 4 && !Array.isArray(keys); i++) {
    keys = await apiGet(`/projects/${REF}/api-keys`).catch(e => { console.log('[retry] api-keys fetch error:', e.message); return null; });
    if (!Array.isArray(keys)) { console.log('[retry] unexpected payload:', JSON.stringify(keys).slice(0, 120)); await new Promise(r => setTimeout(r, 1500 * (i + 1))); }
  }
  if (!Array.isArray(keys)) { console.error('[fatal] api-keys fetch failed after retries'); process.exit(1); }
  const sr = (keys.find(k => k.name === 'service_role') || keys.find(k => k.type === 'secret')).api_key;
  const admin = createClient(`https://${REF}.supabase.co`, sr, { auth: { persistSession: false, autoRefreshToken: false } });

  const out = [];
  for (const spec of LEVELS) {
    const password = 'Exp200-' + Math.random().toString(36).slice(2, 10) + '!A';
    const { data: created, error: eC } = await admin.auth.admin.createUser({
      email: spec.email, password, email_confirm: true,
      user_metadata: { real_name: spec.name },
    });
    if (eC) {
      if (/already/i.test(eC.message)) { console.log(`[skip] ${spec.email} already exists`); out.push({ ...spec, exists: true }); continue; }
      console.error(`[fatal] create ${spec.email}: ${eC.message}`); process.exit(1);
    }
    // link a students row (additive; mirrors the columns staging requires)
    const { error: eS } = await admin.from('students').insert({
      profile_id: created.user.id,
      real_name: spec.name,
      level: spec.level,
      payment_deadline: 10,
      monthly_fee: 0,
      status: 'Active',
      points: 0,
    });
    if (eS) { console.error(`[fatal] students row ${spec.email}: ${eS.message}`); process.exit(1); }
    console.log(`[ok] ${spec.email} created (level ${spec.level})`);
    out.push({ ...spec, password });
  }
  fs.writeFileSync(path.join(ROOT, 'level-test-credentials.local.json'), JSON.stringify({ project_ref: REF, users: out }, null, 2));
  console.log('[ok] wrote level-test-credentials.local.json');
})().catch(e => { console.error('[fatal]', e); process.exit(1); });
