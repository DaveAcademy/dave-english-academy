// repair-level-a.cjs â€” one-shot: fix my own exp200.level-a test account
// (auth user exists from the failed first run: set a fresh password + add the
// missing students row). STAGING ONLY, touches only this account.
const fs = require('fs');
const path = require('path');
const https = require('https');
const { createClient } = require('@supabase/supabase-js');

const REF = 'houmgtsywbxtgsccrkpi';
const ROOT = path.resolve(__dirname, '..');

function apiGet(p) {
  return new Promise((res, rej) => {
    https.get(`https://api.supabase.com/v1${p}`, { headers: { Authorization: `Bearer ${fs.readFileSync(path.join(require('os').homedir(), '.supabase', 'access-token'), 'utf8').trim()}` } }, r => {
      let s = ''; r.on('data', d => s += d); r.on('end', () => { try { res(JSON.parse(s)); } catch (e) { rej(new Error(s.slice(0, 200))); } });
    }).on('error', rej);
  });
}

(async () => {
  const token = fs.readFileSync(path.join(require('os').homedir(), '.supabase', 'access-token'), 'utf8').trim();
  const keys = await apiGet(`/projects/${REF}/api-keys`);
  const sr = (keys.find(k => k.name === 'service_role') || keys.find(k => k.type === 'secret')).api_key;
  const admin = createClient(`https://${REF}.supabase.co`, sr, { auth: { persistSession: false, autoRefreshToken: false } });

  const email = 'exp200.level-a@example.com';
  const password = 'Exp200-' + Math.random().toString(36).slice(2, 10) + '!A';
  const { data: list } = await admin.auth.admin.listUsers({ page: 1, perPage: 200 });
  const user = list.users.find(u => u.email === email);
  if (!user) { console.error('[fatal] user not found'); process.exit(1); }
  const { error: eU } = await admin.auth.admin.updateUserById(user.id, { password, email_confirm: true });
  if (eU) { console.error('[fatal] password reset:', eU.message); process.exit(1); }

  const { data: stu } = await admin.from('students').select('id, level').eq('profile_id', user.id).maybeSingle();
  if (!stu) {
    const { error: eS } = await admin.from('students').insert({
      profile_id: user.id, real_name: 'Exp200 LevelA Test', level: 'A',
      payment_deadline: 10, monthly_fee: 0, status: 'Active', points: 0,
    });
    if (eS) { console.error('[fatal] students row:', eS.message); process.exit(1); }
  }
  // record credentials for the access verification run
  const credPath = path.join(ROOT, 'level-test-credentials.local.json');
  const cred = JSON.parse(fs.readFileSync(credPath, 'utf8').replace(/^\uFEFF/, ''));
  const entry = cred.users.find(u => u.email === email);
  if (entry) { entry.password = password; entry.exists = false; }
  else cred.users.push({ level: 'A', email, name: 'Exp200 LevelA Test', password });
  fs.writeFileSync(credPath, JSON.stringify(cred, null, 2));
  console.log('[ok] level-a account repaired (password reset + students row ensured)');
})().catch(e => { console.error('[fatal]', e); process.exit(1); });
