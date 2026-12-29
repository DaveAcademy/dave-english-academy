// fix-level-credentials.cjs — STAGING ONLY.
// 1. Fix create-level-test-students.cjs so future re-runs preserve recorded passwords.
// 2. Reset the three lost-password test accounts via the admin API (sb_secret) and
//    restore level-test-credentials.local.json with real passwords for all four.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { createClient } = require('@supabase/supabase-js');

const REF = 'houmgtsywbxtgsccrkpi';
const ROOT = 'C:/Users/miste/dave-english-academy-github';

// ---- 1. fix the script bug (preserve previously recorded passwords on re-run) ----
const scriptPath = path.join(ROOT, 'lesson-library', 'create-level-test-students.cjs');
let script = fs.readFileSync(scriptPath, 'utf8');
if (!script.includes('previousPasswords')) {
  script = script.replace(
    `  const out = [];`,
    `  // Preserve previously recorded passwords so re-runs never clobber the credentials file.
  const credFile = path.join(ROOT, 'level-test-credentials.local.json');
  const previousPasswords = fs.existsSync(credFile)
    ? (JSON.parse(fs.readFileSync(credFile, 'utf8').replace(/^\\uFEFF/, '')).users || [])
    : [];
  const out = [];`
  );
  script = script.replace(
    `      if (/already/i.test(eC.message)) { console.log(\`[skip] \${spec.email} already exists\`); out.push({ ...spec, exists: true }); continue; }`,
    `      if (/already/i.test(eC.message)) {
        const prev = previousPasswords.find(x => x.email === spec.email);
        console.log(\`[skip] \${spec.email} already exists\`);
        out.push({ ...spec, exists: true, ...(prev ? { password: prev.password } : {}) });
        continue;
      }`
  );
  fs.writeFileSync(scriptPath, script, 'utf8');
  console.log('[ok] create-level-test-students.cjs patched (password preservation on re-run)');
} else console.log('[skip] script already patched');

// ---- 2. reset the three lost-password accounts via the admin API ----
const keyFile = path.join(ROOT, 'lesson-library', 'staging-api-keys.local.json');
const parsed = JSON.parse(fs.readFileSync(keyFile, 'utf8').replace(/^\uFEFF/, ''));
const sb = createClient(`https://${REF}.supabase.co`, parsed.secretKey, { auth: { persistSession: false, autoRefreshToken: false } });

const credPath = path.join(ROOT, 'level-test-credentials.local.json');
const cred = JSON.parse(fs.readFileSync(credPath, 'utf8').replace(/^\uFEFF/, ''));

(async () => {
  const { data: list } = await sb.auth.admin.listUsers({ page: 1, perPage: 200 });
  for (const entry of cred.users) {
    if (entry.password && !entry.password.startsWith('undefined') && !entry.password.startsWith('PASTE')) continue;
    const user = list.users.find(u => u.email === entry.email);
    if (!user) { console.log('[warn] no auth user for', entry.email); continue; }
    const newPw = 'Stg-' + crypto.randomBytes(12).toString('base64url') + '!7';
    const { error: eR } = await sb.auth.admin.updateUserById(user.id, { password: newPw });
    if (eR) { console.error('[fatal] reset', entry.email, ':', eR.message); process.exit(1); }
    entry.password = newPw;
    console.log('[ok] password reset:', entry.email);
  }
  fs.writeFileSync(credPath, JSON.stringify(cred, null, 2), 'utf8');
  console.log('[ok] level-test-credentials.local.json updated (all four accounts have working passwords)');
})().catch(e => { console.error('[fatal]', e.message); process.exit(1); });
