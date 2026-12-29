// promote-staging-admin.cjs — STAGING ONLY. The new dedicated staging admin
// account (staging.admin@example.com) was created but its profile is 'student'
// (the handle_new_user guard downgrades administrators by design). This script
// has the EXISTING staging administrator (phase4 sandbox account) promote the
// new profile to 'administrator' — the designed role-change path
// (prevent_role_escalation allows exactly this: an existing admin changes roles).
const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');

const REF = 'houmgtsywbxtgsccrkpi';
const ROOT = path.resolve(__dirname, '..');

(async () => {
  const keyFile = path.join(__dirname, '..', 'staging-api-keys.local.json');
  const parsed = JSON.parse(fs.readFileSync(keyFile, 'utf8').replace(/^\uFEFF/, ''));
  const anon = (parsed.publishableKey || '').startsWith('sb_publishable_') ? parsed.publishableKey : null;
  void anon;

  // credentials of the NEW dedicated account + the existing phase4 admin
  const newAdmin = JSON.parse(fs.readFileSync(path.join(ROOT, '..', 'staging-admin-credentials.local.json'), 'utf8').replace(/^\uFEFF/, ''));
  const phase4 = JSON.parse(fs.readFileSync(path.join(ROOT, 'phase4-test-credentials.local.json'), 'utf8').replace(/^\uFEFF/, ''));
  const existingAdmin = phase4.users.find(u => u.role === 'admin');

  // login as the EXISTING staging administrator
  const sbAdmin = createClient(`https://${REF}.supabase.co`, (parsed.publishableKey || '').startsWith('sb_publishable_') ? parsed.publishableKey : parsed.publishableKey, { auth: { persistSession: false, autoRefreshToken: false } });
  const { data: sess, error: eL } = await sbAdmin.auth.signInWithPassword({ email: existingAdmin.email, password: existingAdmin.password });
  if (eL) { console.error('[fatal] existing admin login:', eL.message); process.exit(1); }
  const adminUid = sess.user.id;

  // resolve the new account's profile
  const { data: newProf } = await sbAdmin.from('profiles').select('id, role').eq('email', newAdmin.email).single();
  if (!newProf) { console.error('[fatal] new admin profile not found'); process.exit(1); }
  console.log(`[state] ${newAdmin.email}: profile role = ${newProf.role} (id ${newProf.id})`);

  // promote via the existing administrator's session (trigger allows: auth.uid() is an admin)
  const { error: eU } = await sbAdmin.from('profiles').update({ role: 'administrator' }).eq('id', newProf.id);
  if (eU) { console.error('[fatal] promote:', eU.message); process.exit(1); }

  // verify
  const { data: prof } = await sbAdmin.from('profiles').select('role').eq('id', newProf.id).single();
  console.log(`[ok] promoted: ${newAdmin.email} profile role = ${prof.role}`);

  // login as the NEW admin and confirm is_admin()
  const sbNew = createClient(`https://${REF}.supabase.co`, (parsed.publishableKey || '').startsWith('sb_publishable_') ? parsed.publishableKey : parsed.publishableKey, { auth: { persistSession: false, autoRefreshToken: false } });
  const { data: newSess, error: eN } = await sbNew.auth.signInWithPassword({ email: newAdmin.email, password: newAdmin.password });
  if (eN) { console.error('[fatal] new admin login:', eN.message); process.exit(1); }
  const { data: isAdmin } = await sbNew.rpc('is_admin');
  console.log(`[ok] new account login works | is_admin(): ${isAdmin}`);
  await sbNew.auth.signOut();
  await sbAdmin.auth.signOut();
  console.log(isAdmin === true ? 'RESULT: STAGING ADMIN ESTABLISHED' : 'RESULT: PROMOTED BUT is_admin FALSE — INVESTIGATE');
  process.exit(isAdmin === true ? 0 : 1);
})().catch(e => { console.error('[fatal]', e.message); process.exit(1); });
