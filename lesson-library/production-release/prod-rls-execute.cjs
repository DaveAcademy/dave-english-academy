// prod-rls-execute.cjs — Production RLS remediation (owner-authorized).
// Pre-checks → execute → verify → probes. Staging untouched.
const fs = require('fs');
const path = require('path');
const https = require('https');
const os = require('os');
const { createClient } = require('@supabase/supabase-js');

const PROD = 'usqzcsoolkbuxyiiawmx';
const token = fs.readFileSync(path.join(require('os').homedir(), '.supabase', 'access-token'), 'utf8').trim();

function q(sql) {
  return new Promise((resolve, reject) => {
    const data = JSON.stringify({ query: sql });
    const req = https.request({ hostname: 'api.supabase.com', path: `/v1/projects/${PROD}/database/query`, method: 'POST', headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(data) } }, r => {
      let s = ''; r.on('data', d => s += d); r.on('end', () => { try { resolve(JSON.parse(s)); } catch (e) { reject(new Error(s.slice(0, 300))); } });
    });
    req.on('error', reject); req.write(data); req.end();
  });
}
async function keys(ref) {
  return new Promise((res, rej) => {
    https.get(`https://api.supabase.com/v1/projects/${ref}/api-keys`, { headers: { Authorization: `Bearer ${token}` } }, r => { let s = ''; r.on('data', d => s += d); r.on('end', () => res(JSON.parse(s))); }).on('error', rej);
  });
}

(async () => {
  // ---- 0. project identity guard ----
  const proj = await new Promise((res) => {
    https.get(`https://api.supabase.com/v1/projects/${PROD}`, { headers: { Authorization: `Bearer ${token}` } }, r => { let s = ''; r.on('data', d => s += d); r.on('end', () => res(JSON.parse(s))); });
  });
  if (proj.id !== PROD || !/dave/i.test(proj.name || '')) {
    console.error('[FATAL] project mismatch:', proj.id, proj.name); process.exit(1);
  }
  console.log(`[ok] project: ${proj.id} "${proj.name}" ${proj.status}`);

  const k = await keys(PROD);
  const sr = k.find(x => x.name === 'service_role').api_key;
  const anon = k.find(x => x.name === 'anon').api_key;
  const sb = createClient(`https://${PROD}.supabase.co`, sr, { auth: { persistSession: false, autoRefreshToken: false } });
  const sbAnon = createClient(`https://${PROD}.supabase.co`, anon, { auth: { persistSession: false, autoRefreshToken: false } });

  // ---- 1. pre-execution state ----
  const pre = await q(`select
    (select count(*)::int from public.game_points_forensic_log) as forensic,
    (select count(*)::int from public.game_level_corrections) as corrections,
    (select relrowsecurity::text from pg_class where oid='public.game_points_forensic_log'::regclass) as rls_f,
    (select relrowsecurity::text from pg_class where oid='public.game_level_corrections'::regclass) as rls_c,
    (select relforcerowsecurity::text from pg_class where oid='public.game_points_forensic_log'::regclass) as force_f,
    (select relforcerowsecurity::text from pg_class where oid='public.game_level_corrections'::regclass) as force_c,
    (select count(*)::int from pg_policies where schemaname='public' and tablename in ('game_points_forensic_log','game_level_corrections')) as policies,
    (select count(*)::int from information_schema.role_table_grants where table_schema='public' and table_name in ('game_points_forensic_log','game_level_corrections') and grantee in ('anon','authenticated')) as anon_auth,
    (select count(*)::int from information_schema.role_table_grants where table_schema='public' and table_name in ('game_points_forensic_log','game_level_corrections') and grantee='service_role') as svc,
    (select count(*)::int from information_schema.role_table_grants where table_schema='public' and table_name in ('game_points_forensic_log','game_level_corrections') and grantee='postgres') as pg`);
  const p = pre[0];
  console.log('BEFORE:', JSON.stringify(p));
  if (p.forensic !== 3 || p.corrections !== 43) { console.error('[FATAL] row counts differ from expected (3/43)'); process.exit(1); }
  if (p.rls_f === 'true' || p.rls_c === 'true') { console.error('[FATAL] RLS already enabled — unexpected state'); process.exit(1); }
  if (p.anon_auth === 0) { console.error('[FATAL] anon/auth grants already revoked — unexpected state'); process.exit(1); }
  console.log('[ok] pre-execution state matches expectations');

  // ---- 2. execute migration (read the prepared file) ----
  const sql = fs.readFileSync(path.join(__dirname, 'rls-harden-game-forensic-PRODUCTION.sql'), 'utf8');
  console.log('[ok] migration loaded:', sql.length, 'chars');
  const result = await q(sql);
  console.log('[ok] migration executed:', JSON.stringify(result));

  // ---- 3. post-execution verification ----
  const post = await q(`select
    (select count(*)::int from public.game_points_forensic_log) as forensic,
    (select count(*)::int from public.game_level_corrections) as corrections,
    (select relrowsecurity::text from pg_class where oid='public.game_points_forensic_log'::regclass) as rls_f,
    (select relforcerowsecurity::text from pg_class where oid='public.game_points_forensic_log'::regclass) as force_f,
    (select relrowsecurity::text from pg_class where oid='public.game_level_corrections'::regclass) as rls_c,
    (select relforcerowsecurity::text from pg_class where oid='public.game_level_corrections'::regclass) as force_c,
    (select count(*)::int from pg_policies where schemaname='public' and tablename in ('game_points_forensic_log','game_level_corrections')) as policies,
    (select count(*)::int from information_schema.role_table_grants where table_schema='public' and table_name in ('game_points_forensic_log','game_level_corrections') and grantee in ('anon','authenticated')) as anon_auth,
    (select count(*)::int from information_schema.role_table_grants where table_schema='public' and table_name in ('game_points_forensic_log','game_level_corrections') and grantee='service_role') as svc,
    (select count(*)::int from information_schema.role_table_grants where table_schema='public' and table_name in ('game_points_forensic_log','game_level_corrections') and grantee='postgres') as pg`);
  const pp = post[0];
  console.log('AFTER:', JSON.stringify(pp));
  let fails = 0;
  (pp.forensic === 3 ? console.log(' ✓ forensic rows: 3') : (console.log(' ✗ forensic rows:', pp.forensic), fails++));
  (pp.corrections === 43 ? console.log(' ✓ corrections rows: 43') : (console.log(' ✗ corrections:', pp.corrections), fails++));
  (pp.rls_f === 'true' && pp.rls_c === 'true' ? console.log(' ✓ RLS enabled both') : (console.log(' ✗ RLS:', pp.rls_f, pp.rls_c), fails++));
  (pp.force_f === 'true' && pp.force_c === 'true' ? console.log(' ✓ FORCE RLS both') : (console.log(' ✗ FORCE:', pp.force_f, pp.force_c), fails++));
  (pp.policies === 0 ? console.log(' ✓ zero policies') : (console.log(' ✗ policies:', pp.policies), fails++));
  (pp.anon_auth === 0 ? console.log(' ✓ anon/auth grants: 0') : (console.log(' ✗ grants:', pp.anon_auth), fails++));
  (pp.svc >= 14 ? console.log(' ✓ service_role grants:', pp.svc) : (console.log(' ✗ svc:', pp.svc), fails++));
  (pp.pg >= 14 ? console.log(' ✓ postgres grants:', pp.pg) : (console.log(' ✗ pg:', pp.pg), fails++));

  // ---- 4. access probes (anon denied, service OK) ----
  for (const t of ['game_points_forensic_log', 'game_level_corrections']) {
    const { error: eA } = await sbAnon.from(t).select('*').limit(1);
    (eA ? console.log(` ✓ anon SELECT ${t}: DENIED`) : (console.log(` ✗ anon SELECT ${t}: ALLOWED`), fails++));
    const { error: eS, data: dS } = await sb.from(t).select('*').limit(1);
    (!eS ? console.log(` ✓ service SELECT ${t}: OK`) : (console.log(` ✗ service ${t}:`, eS.message), fails++));
  }

  if (fails > 0) { console.error(`\nRESULT: ${fails} FAILURE(S) — DO NOT PROCEED`); process.exit(1); }
  console.log('\nRESULT: MIGRATION EXECUTED AND VERIFIED — ALL CHECKS PASS');
})().catch(e => { console.error('[fatal]', e.message); process.exit(1); });
