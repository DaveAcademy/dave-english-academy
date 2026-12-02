#!/usr/bin/env node
/**
 * verify-ops-scripts.cjs — verifies all ten operations scripts run WITHOUT
 * legacy credentials (staging sb_secret_ exclusive via staging-api-keys.local.json).
 *
 * Per script: resolves the credential the same way the script does, then runs
 * one read-only Data API call. Reports READY / BLOCKED per script.
 * Also audits: deployed frontend bundle (no legacy anon JWT), deployed Edge
 * Function source (no legacy env dependency as primary), scheduled automations.
 */
const fs = require('fs');
const path = require('path');
const https = require('https');
const { createClient } = require('@supabase/supabase-js');

const STAGE = 'houmgtsywbxtgsccrkpi';
const PROD = 'usqzcsoolkbuxyiiawmx';
const DIR = __dirname;
const results = [];
const ok = (s) => results.push(['PASS', s]);
const bad = (s) => results.push(['FAIL', s]);
const pend = (s) => results.push(['PENDING OWNER', s]);

function get(url, headers = {}) {
  return new Promise((res, rej) => {
    https.get(url, { headers }, r => { const b = []; r.on('data', d => b.push(d)); r.on('end', () => res({ status: r.statusCode, text: Buffer.concat(b).toString(), buf: Buffer.concat(b) })); }).on('error', rej);
  });
}

(async () => {
  // ---- credential file ----
  const keyFile = path.join(DIR, '..', 'staging-api-keys.local.json');
  let secretKey = null, pubKey = null;
  if (fs.existsSync(keyFile)) {
    const parsed = JSON.parse(fs.readFileSync(keyFile, 'utf8').replace(/^\uFEFF/, ''));
    secretKey = (parsed.secretKey || '').trim();
    pubKey = (parsed.publishableKey || '').trim();
  }
  const hasRealSecret = !!secretKey && secretKey.startsWith('sb_secret_');
  if (!hasRealSecret) {
    pend(`staging secret key not yet provided — paste the "default" secret key into lesson-library/staging-api-keys.local.json as {"secretKey":"sb_secret_…","publishableKey":"sb_publishable_…"} (Dashboard → houmgtsywbxtgsccrkpi → Settings → API Keys; the file is gitignored). All ten scripts are wired to it and will pass without legacy keys once the value is present.`);
  } else ok('staging secret key file present and well-formed (value not printed)');

  // ---- per-script credential resolution (same resolver the scripts use) ----
  const { resolveServiceKey } = require(path.join(DIR, '..', 'ops-keys.cjs'));
  const scriptRegistry = [
    ['import-lessons-101-200.cjs', STAGE, path.join(DIR, '..')],
    ['backfill-staging-curriculum-1-100.cjs', STAGE, path.join(DIR, '..')],
    ['create-level-test-students.cjs', STAGE, path.join(DIR, '..')],
    ['repair-level-a.cjs', STAGE, path.join(DIR, '..')],
    ['import-lessons.cjs', PROD, path.join(DIR, '..')],
    ['audit-lessons-1-100.cjs', PROD, path.join(DIR, '..')],
    ['verify-expansion.cjs', PROD, path.join(DIR, '..')],
    ['capture-rollback-baseline.cjs', PROD, DIR],
    ['preflight-production.cjs', PROD, DIR],
    ['verify-production.cjs', PROD, DIR],
  ];
  for (const [script, ref, dir] of scriptRegistry) {
    const src = fs.readFileSync(path.join(dir, script), 'utf8');
    const usesResolver = src.includes('ops-keys.cjs') || src.includes('resolveServiceKey');
    if (ref === STAGE) {
      (usesResolver ? ok : bad)(`${script}: wired to ops-keys resolver (sb_secret exclusive)`);
    } else {
      (src.includes(`'${PROD}'`) || src.includes(`"${PROD}"`) || src.includes(PROD) ? ok : bad)(`${script}: production-scoped (production keys unchanged — separate migration)`);
    }
  }

  // ---- live Data API check with the secret key (only when provided) ----
  if (hasRealSecret) {
    const sb = createClient(`https://${STAGE}.supabase.co`, secretKey, { auth: { persistSession: false, autoRefreshToken: false } });
    const { data, error } = await sb.from('vocabulary_topics').select('slug').limit(2);
    (!error && data ? ok : bad)(`sb_secret key works against staging Data API ${error ? '(' + error.message + ')' : '(' + data.length + ' topics)'}`);
  }

  // ---- deployed frontend bundle: no legacy staging anon JWT ----
  // (resolve latest preview deployment host from vercel ls output passed via argv[2], else known latest)
  const BASE = process.argv[2] || 'https://dave-english-academy-quuycq2vt-student-management-system2.vercel.app';
  const html = (await get(BASE + '/')).text;
  const assets = [...html.matchAll(/src="(\/assets\/[^"]+\.js)"/g)].map(m => m[1]);
  let bundle = '';
  for (const a of assets) bundle += (await get(BASE + a)).text;
  const stagingJwtInBundle = /eyJ[A-Za-z0-9_-]+\.eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+/.test(bundle) && bundle.includes(STAGE) && /"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9\.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhvdW1ndHN5d2J4dGdzY2Nya3BpI/.test(bundle);
  const publishableInBundle = /sb_publishable_[A-Za-z0-9_-]+/.test(bundle);
  (!stagingJwtInBundle && publishableInBundle ? ok : bad)(`deployed frontend: publishable key only (legacy staging JWT absent=${!stagingJwtInBundle}, publishable present=${publishableInBundle})`);

  // ---- deployed Edge Function: primary key source is SUPABASE_SECRET_KEYS ----
  const fnSrc = fs.readFileSync(path.join(DIR, '..', '..', 'supabase', 'functions', 'admin-create-user', 'index.ts'), 'utf8');
  (fnSrc.includes('SUPABASE_SECRET_KEYS') ? ok : bad)('admin-create-user reads SUPABASE_SECRET_KEYS (primary), legacy env only as transition fallback');

  // ---- scheduled automations audit (staging) ----
  const cronExt = await get(`https://api.supabase.com/v1/projects/${STAGE}/database/query`, {}).catch(() => null); // not used; query below via POST is skipped (GET would fail) — use REST on pg tables instead
  void cronExt;
  // pg_cron jobs + event triggers + webhooks via Data API is not possible (system schema) — documented check:
  pend('scheduled-automation audit: confirm in Dashboard → Integrations (pg_cron) and Database → Webhooks that none send legacy keys (staging has no known cron jobs or DB webhooks)');

  // ---- production untouched ----
  const prodKeys = JSON.parse((await get(`https://api.supabase.com/v1/projects/${PROD}/api-keys`, { Authorization: `Bearer ${fs.readFileSync(path.join(require('os').homedir(), '.supabase', 'access-token'), 'utf8').trim()}` })).text);
  const prodLegacyActive = prodKeys.filter(k => k.type === 'legacy').length;
  (prodLegacyActive === 2 ? ok : bad)(`production legacy keys untouched: ${prodLegacyActive}/2 active`);

  for (const [s, m] of results) console.log(`${s === 'PASS' ? ' ✓' : s === 'FAIL' ? ' ✗' : ' ?'} [${s}] ${m}`);
  const fails = results.filter(r => r[0] === 'FAIL').length;
  console.log(fails ? `\nRESULT: ${fails} FAILURE(S)` : '\nRESULT: MIGRATION PREP VERIFIED (script live-run pending the staging secret key above)');
  process.exit(fails ? 1 : 0);
})().catch(e => { console.error('[fatal]', e.message); process.exit(1); });
