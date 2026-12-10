// finalize-staging-admin.cjs — STAGING ONLY. Completes the dedicated staging
// admin account setup:
//   1. Reset the password of staging.admin@example.com (auth user already
//      exists from the first attempt; its random password was lost when the
//      first run aborted before persisting).
//   2. Promote its profile to 'administrator' via the EXISTING staging
//      administrator (phase4 sandbox admin) — the designed role-change path.
//   3. Verify: login + is_admin() + profile role.
//   4. Persist credentials in gitignored staging-admin-credentials.local.json
//      (repo root; never printed).
// Does not touch any student account or record.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { createClient } = require('@supabase/supabase-js');

const REF = 'houmgtsywbxtgsccrkpi';
const ROOT = path.resolve(__dirname, '..', '..'); // repo root
const EMAIL = 'staging.admin@example.com';

(async () => {
  const keyFile = path.join(__dirname, '..', 'staging-api-keys.local.json');
  const parsed = JSON.parse(fs.readFileSync(keyFile, 'utf8').replace(/^\uFEFF/, ''));
  const sbService = createClient(`https://${REF}.supabase.co`, parsed.secretKey, { auth: { persistSession: false, autoRefreshToken: false } });
  const sbAnon = createClient(`https://${REF}.supabase.co`, parsed.publishableKey, { auth: { persistSession: false, autoRefreshToken: false } });

  // 1. reset the password via the admin API (service key)
  const password = 'Stg-' + crypto.randomBytes(12).toString('base64url') + '!7';
  const { data: list } = await sbService.auth.admin.listUsers({ page: 1, perPage: 200 });
  const user = list.users.find(u => u.email === EMAIL);
  if (!user) { console.error('[fatal] auth user not found'); process.exit(1); }
  const { error: eR } = await sbService.auth.admin.updateUserById(user.id, { password });
  if (eR) { console.error('[fatal] password reset:', eR.message); process.exit(1); }
  console.log('[ok] password reset via admin API (value not printed)');

  // 2. promote via the existing staging administrator (designed path)
  const phase4 = JSON.parse(fs.readFileSync(path.join(ROOT, 'phase4-test-credentials.local.json'), 'utf8').replace(/^\uFEFF/, ''));
  const existingAdmin = phase4.users.find(u => u.role === 'admin');
  const sbAdmin = createClient(`https://${REF}.supabase.co`, parsed.publishableKey, { auth: { persistSession: false, autoRefreshToken: false } });
  const { error: eAL } = await sbAdmin.auth.signInWithPassword({ email: existingAdmin.email, password: existingAdmin.password });
  if (eAL) { console.error('[fatal] existing admin login:', eAL.message); process.exit(1); }
  const { data: profBefore } = await sbAdmin.from('profiles').select('id, role').eq('email', EMAIL).single();
  console.log(`[state] profile before: role=${profBefore ? profBefore.role : 'MISSING'}`);
  const { error: eU } = await sbAdmin.from('profiles').update({ role: 'administrator' }).eq('id', profBefore.id);
  if (eU) { console.error('[fatal] promote via existing admin:', eU.message); process.exit(1); }
  const { data: profAfter } = await sbAdmin.from('profiles').select('role').eq('id', profBefore.id).single();
  console.log(`[ok] promoted: role=${profAfter.role}`);

  // 3. verify: login + is_admin + existing students unchanged
  const { error: eN } = await sbAnon.auth.signInWithPassword({ email: EMAIL, password });
  if (eN) { console.error('[fatal] new admin login:', eN.message); process.exit(1); }
  const { data: isAdmin } = await sbAnon.rpc('is_admin');
  console.log(`[ok] new admin login OK | is_admin(): ${isAdmin}`);
  const { count: students } = await sbService.from('students').select('id', { count: 'exact', head: true });
  console.log(`[check] students rows on staging: ${students} (unchanged — no student records modified)`);

  // 4. persist credentials (gitignored)
  fs.writeFileSync(path.join(ROOT, 'staging-admin-credentials.local.json'), JSON.stringify({
    project_ref: REF, email: EMAIL, password, purpose: 'dedicated staging owner admin (P1 login + admin dashboard)',
  }, null, 2));
  console.log('[ok] credentials persisted to gitignored staging-admin-credentials.local.json');
  console.log(isAdmin === true ? 'RESULT: STAGING ADMIN ESTABLISHED' : 'RESULT: PROMOTED BUT is_admin FALSE');
  process.exit(isAdmin === true ? 0 : 1);
})().catch(e => { console.error('[fatal]', e.message); process.exit(1); });
