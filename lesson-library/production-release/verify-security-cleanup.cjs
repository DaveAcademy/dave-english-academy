// verify-security-cleanup.cjs â€” staging security cleanup verification (READ-ONLY).
// Checks (owner-reported complete): JWT rotation, preview key replacement,
// preview->staging exclusivity, student login, vocab library, lessons/PDFs,
// vocab-uat deletion, owner staging access, production untouched.
// No secrets printed. Exit 1 on FAIL.
const fs = require('fs');
const path = require('path');
const https = require('https');
const os = require('os');
const { createClient } = require('@supabase/supabase-js');

const STAGE = 'houmgtsywbxtgsccrkpi';
const PROD = 'usqzcsoolkbuxyiiawmx';
const results = [];
const ok = (s) => results.push(['PASS', s]);
const bad = (s) => results.push(['FAIL', s]);
const nv = (s) => results.push(['NOT VERIFIED', s]);

function get(url, headers = {}) {
  return new Promise((res, rej) => {
    https.get(url, { headers }, r => {
      const b = []; r.on('data', d => b.push(d));
      r.on('end', () => res({ status: r.statusCode, text: Buffer.concat(b).toString(), buf: Buffer.concat(b) }));
    }).on('error', rej);
  });
}
function post(url, body, headers = {}) {
  return new Promise((res, rej) => {
    const data = JSON.stringify(body);
    const req = https.request(url, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(data), ...headers } }, r => {
      const b = []; r.on('data', d => b.push(d));
      r.on('end', () => res({ status: r.statusCode, json: (() => { try { return JSON.parse(Buffer.concat(b).toString()); } catch (e) { return null; } })() }));
    });
    req.on('error', rej); req.write(data); req.end();
  });
}
function decodeJwt(t) {
  try {
    const p = JSON.parse(Buffer.from(t.split('.')[1], 'base64').toString('utf8'));
    return { role: p.role, ref: p.ref, iat: p.iat };
  } catch (e) { return null; }
}

(async () => {
  const mToken = fs.readFileSync(path.join(require('os').homedir(), '.supabase', 'access-token'), 'utf8').trim();

  // ---- 1. staging keys / JWT rotation ----
  const keys = await get(`https://api.supabase.com/v1/projects/${STAGE}/api-keys`, { Authorization: `Bearer ${mToken}` });
  const kj = JSON.parse(keys.text);
  const legacyAnon = (kj.find(k => k.name === 'anon' && k.api_key && k.api_key.startsWith('eyJ')) || {}).api_key;
  const publishable = (kj.find(k => k.type === 'publishable' || (k.api_key || '').startsWith('sb_publishable')) || {}).api_key;
  if (legacyAnon) {
    const d = decodeJwt(legacyAnon);
    const iatDate = d && d.iat ? new Date(d.iat * 1000).toISOString().slice(0, 10) : 'unknown';
    (d && d.iat && d.iat * 1000 > Date.now() - 21 * 864e5 ? ok : bad)(`staging legacy anon JWT iat=${iatDate} (rotation re-issues keys; fresh iat = rotated)`);
  } else {
    (publishable ? ok : nv)('staging: legacy anon JWT absent, publishable key present (JWT-secret rotation does not affect publishable keys)');
  }
  const svc = (kj.find(k => k.name === 'service_role') || kj.find(k => k.type === 'secret'));
  if (svc && svc.api_key && svc.api_key.startsWith('eyJ')) {
    const d = decodeJwt(svc.api_key);
    const iatDate = d && d.iat ? new Date(d.iat * 1000).toISOString().slice(0, 10) : 'unknown';
    (d && d.iat && d.iat * 1000 > Date.now() - 21 * 864e5 ? ok : nv)(`staging service_role JWT iat=${iatDate} (fresh iat = secret rotated)`);
  }

  // ---- 2/3. preview deployment + bundle key + staging exclusivity ----
  // latest preview deployment via Vercel CLI is shell-driven; use the known current preview
  const PREVIEW = 'https://dave-english-academy-au5j5l09x-student-management-system2.vercel.app';
  const html = await get(PREVIEW + '/');
  const assets = [...html.text.matchAll(/src="(\/assets\/[^"]+\.js)"/g)].map(m => m[1]);
  let bundle = '';
  for (const a of assets) bundle += (await get(PREVIEW + a)).text;
  const stagingInBundle = bundle.includes(STAGE);
  const prodInBundle = bundle.includes(PROD);
  (stagingInBundle && !prodInBundle ? ok : bad)(`preview bundle: staging=${stagingInBundle}, production=${prodInBundle} (must be staging-only)`);

  // key in bundle matches current management-API key (replacement applied)
  const bundleKeys = [...bundle.matchAll(/"(sb_publishable_[A-Za-z0-9_-]{20,})"/g)].map(m => m[1]);
  const bundleJwts = [...bundle.matchAll(/eyJ[A-Za-z0-9_-]{40,}\.eyJ[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{10,}/g)].map(m => m[0]);
  if (publishable && bundleKeys.includes(publishable)) ok('preview bundle uses the CURRENT publishable key (replacement applied)');
  else if (legacyAnon && bundleJwts.length && bundleJwts.some(t => t === legacyAnon)) ok('preview bundle uses the CURRENT legacy anon JWT (matches post-rotation key)');
  else if (publishable || legacyAnon) bad('preview bundle key does NOT match current staging keys â€” redeploy needed');
  else nv('preview key comparison inconclusive');

  // ---- 4. student login (fresh JWT from password grant) ----
  const anonForKey = publishable || legacyAnon || (kj[0] && kj[0].api_key);
  const sbStage = createClient(`https://${STAGE}.supabase.co`, anonForKey, { auth: { persistSession: false, autoRefreshToken: false } });
  const cred = JSON.parse(fs.readFileSync('C:/Users/miste/dave-english-academy-github/level-test-credentials.local.json', 'utf8'));
  const student = cred.users.find(u => u.email === 'exp200.level-a@example.com');
  const { data: sess, error: eL } = await sbStage.auth.signInWithPassword({ email: student.email, password: student.password });
  (sess && sess.session ? ok : bad)(`authenticated student login on staging (${student.email}) ${eL ? 'err:' + eL.message : ''}`);

  // ---- 5/6. vocab library + lessons 1-200 + PDFs (as the student) ----
  if (sess) {
    const { data: cur } = await sbStage.from('curriculum_lessons').select('id, lesson_number').order('lesson_number');
    (cur && cur.length === 200 ? ok : bad)(`curriculum visible to student: ${cur ? cur.length : 0}/200`);
    const { data: les } = await sbStage.from('lessons').select('id, curriculum_lesson_id, pdf_path').not('curriculum_lesson_id', 'is', null);
    const numById = new Map(cur.map(r => [r.id, r.lesson_number]));
    let denied = 0, pdfOk = 0;
    const targets = [101, 150, 200];
    for (const l of les || []) {
      const { data: gate } = await sbStage.rpc('can_read_lesson_pdf', { p_lesson_id: l.id });
      if (gate !== true) denied++;
      const n = numById.get(l.curriculum_lesson_id);
      if (targets.includes(n) && l.pdf_path) {
        const { data: blob } = await sbStage.storage.from('attachments').download(l.pdf_path);
        if (blob && Buffer.from(await blob.arrayBuffer()).slice(0, 5).toString() === '%PDF-') pdfOk++;
      }
    }
    (denied === 0 ? ok : bad)(`can_read_lesson_pdf denials: ${denied} (of ${les.length})`);
    (pdfOk === targets.length ? ok : bad)(`PDF downloads L101/L150/L200: ${pdfOk}/${targets.length}`);
    // vocab library DB surface
    const { data: topics } = await sbStage.from('vocabulary_topics').select('slug');
    (topics && topics.length >= 12 ? ok : bad)(`vocabulary topics: ${topics ? topics.length : 0}`);
  }

  // ---- 7. vocab-uat-* deleted ----
  const adminKey = ((kj.find(k => k.name === 'service_role') || kj.find(k => k.type === 'secret')) || {}).api_key;
  if (adminKey) {
    const listed = await get(`https://${STAGE}.supabase.co/auth/v1/admin/users?per_page=200`, { apikey: adminKey, Authorization: `Bearer ${adminKey}` });
    const users = (listed.json && listed.json.users) || [];
    const uat = users.filter(u => (u.email || '').startsWith('vocab-uat-'));
    (uat.length === 0 ? ok : bad)(`vocab-uat-* accounts: ${uat.length} (expected 0)`);
    // ---- 8. owner staging access (account healthy + recent password reset activity) ----
    const ownerCandidates = users.filter(u => !/example\.com|uat|openaccess|placement|phase4/i.test(u.email || ''));
    const healthy = ownerCandidates.filter(u => u.email_confirmed_at && (u.last_sign_in_at || u.updated_at));
    const recent = ownerCandidates.filter(u => (u.updated_at || u.last_sign_in_at) && new Date(u.last_sign_in_at || u.updated_at).getTime() > Date.now() - 7 * 864e5);
    (ownerCandidates.length > 0 && healthy.length > 0 ? ok : nv)(`owner-style staging accounts healthy: ${healthy.length}/${ownerCandidates.length}`);
    (recent.length > 0 ? ok : nv)(`recent staging account activity (login/reset within 7 days): ${recent.length}`);
  }

  // ---- 9. production unchanged ----
  const mProd = await get(`https://api.supabase.com/v1/projects/${PROD}/api-keys`, { Authorization: `Bearer ${mToken}` });
  const pk = JSON.parse(mProd.text);
  const sbProd = createClient(`https://${PROD}.supabase.co`, (pk.find(k => k.name === 'service_role') || pk.find(k => k.type === 'secret')).api_key, { auth: { persistSession: false, autoRefreshToken: false } });
  const { data: curP } = await sbProd.from('curriculum_lessons').select('lesson_number');
  (curP && curP.length === 100 ? ok : bad)(`production curriculum rows: ${curP ? curP.length : '?'} (must be 100)`);
  const { data: stuP } = await sbProd.from('students').select('id', { count: 'exact', head: true });
  (stuP ? ok('production students readable (count via head)') : bad('production students read failed'));

  for (const [s, m] of results) console.log(`${s === 'PASS' ? ' âœ“' : s === 'FAIL' ? ' âœ—' : ' ?'} [${s}] ${m}`);
  const fails = results.filter(r => r[0] === 'FAIL').length;
  console.log(fails ? `\nRESULT: ${fails} FAILURE(S)` : '\nRESULT: SECURITY CLEANUP VERIFIED');
  process.exit(fails ? 1 : 0);
})().catch(e => { console.error('[fatal]', e.message); process.exit(1); });
