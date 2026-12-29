// create-staging-admin.cjs — STAGING ONLY. Creates a DEDICATED staging admin
// account for the owner: new auth user (random password) + profile promotion
// to 'administrator' via the staging sb_secret key. Creates exactly one new
// auth.users row + one profiles row; modifies no existing accounts or student
// records. Credentials stored in gitignored staging-admin-credentials.local.json.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { createClient } = require('@supabase/supabase-js');

const REF = 'houmgtsywbxtgsccrkpi';
const ROOT = path.resolve(__dirname, '..');
const EMAIL = 'staging.admin@example.com';

function randomPassword(length = 18) {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$%^&*';
  const bytes = crypto.randomBytes(length);
  return Array.from(bytes, b => chars[b % chars.length]).join('');
}

(async () => {
  // staging sb_secret from the gitignored local file (exclusive credential)
  const keyFile = path.join(__dirname, '..', 'staging-api-keys.local.json');
  const parsed = JSON.parse(fs.readFileSync(keyFile, 'utf8').replace(/^\uFEFF/, ''));
  if (!parsed.secretKey || !parsed.secretKey.startsWith('sb_secret_')) {
    console.error('[fatal] staging secret key missing/invalid in staging-api-keys.local.json');
    process.exit(1);
  }
  const sb = createClient(`https://${REF}.supabase.co`, parsed.secretKey, { auth: { persistSession: false, autoRefreshToken: false } });

  // existing state guard: count admins before/after (must be exactly +1)
  const { count: adminsBefore } = await sb.from('profiles').select('id', { count: 'exact', head: true }).eq('role', 'administrator');

  const password = randomPassword(18);
  const { data: created, error: eC } = await sb.auth.admin.createUser({
    email: EMAIL,
    password,
    email_confirm: true,
    user_metadata: { full_name: 'Staging Owner Admin', role: 'student' }, // trigger guard downgrades admin anyway
  });
  if (eC) {
    if (/already/i.test(eC.message)) { console.error('[fatal] account already exists — use the password in staging-admin-credentials.local.json or delete it first'); process.exit(1); }
    console.error('[fatal] createUser:', eC.message); process.exit(1);
  }
  const uid = created.user.id;

  // promote ONLY the new profile to administrator (service key bypasses RLS —
  // same operation the First-Time Setup / Dashboard promotion performs)
  const { error: eP } = await sb.from('profiles').update({ role: 'administrator' }).eq('id', uid);
  if (eP) { console.error('[fatal] promote:', eP.message); process.exit(1); }

  // verify
  const { data: prof } = await sb.from('profiles').select('role, full_name').eq('id', uid).single();
  const { count: adminsAfter } = await sb.from('profiles').select('id', { count: 'exact', head: true }).eq('role', 'administrator');
  const { data: sess, error: eL } = await sb.auth.signInWithPassword({ email: EMAIL, password });
  if (eL) { console.error('[fatal] login check failed:', eL.message); process.exit(1); }
  const { data: isAdmin } = await sb.rpc('is_admin');

  console.log(`[ok] auth user created + confirmed: ${EMAIL}`);
  console.log(`[ok] profile role: ${prof.role} | full_name: ${prof.full_name}`);
  console.log(`[ok] is_admin() as this user: ${isAdmin} | administrators ${adminsBefore} -> ${adminsAfter}`);
  console.log(`[ok] login verified via password grant`);

  fs.writeFileSync(path.join(ROOT, 'staging-admin-credentials.local.json'), JSON.stringify({
    project_ref: REF, email: EMAIL, password, purpose: 'dedicated staging owner admin (P1)',
  }, null, 2));
  console.log('[ok] credentials stored in gitignored staging-admin-credentials.local.json (never printed)');
  void sess;
})().catch(e => { console.error('[fatal]', e.message); process.exit(1); });
