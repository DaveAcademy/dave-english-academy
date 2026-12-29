// prod-rls-preflight.cjs — Phase 3 READ-ONLY Production preflight for the RLS remediation.
// Zero writes. Inspects schema, grants, RLS, policies, constraints, indexes, triggers,
// ownership, row counts, consumers — and compares with the hardened staging configuration.
const fs = require('fs');
const path = require('path');
const https = require('https');
const os = require('os');
const { createClient } = require('@supabase/supabase-js');
const token = fs.readFileSync(path.join(require('os').homedir(), '.supabase', 'access-token'), 'utf8').trim();

const PROD = 'usqzcsoolkbuxyiiawmx';
const STAGE = 'houmgtsywbxtgsccrkpi';
const TABLES = ['game_points_forensic_log', 'game_level_corrections'];

function q(ref, sql) {
  return new Promise((resolve, reject) => {
    const data = JSON.stringify({ query: sql });
    const req = https.request({ hostname: 'api.supabase.com', path: `/v1/projects/${ref}/database/query`, method: 'POST', headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(data) } }, r => {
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
  // 1. project identity
  const proj = JSON.parse((await get1(`https://api.supabase.com/v1/projects/${PROD}`, { Authorization: `Bearer ${token}` })).text);
  console.log('PRODUCTION identity:', proj.id, '|', proj.name, '|', proj.status);

  const k = await keys(PROD);
  const sr = k.find(x => x.name === 'service_role').api_key;
  const anon = k.find(x => x.name === 'anon').api_key;
  const sb = createClient(`https://${PROD}.supabase.co`, sr, { auth: { persistSession: false, autoRefreshToken: false } });
  const sbAnon = createClient(`https://${PROD}.supabase.co`, anon, { auth: { persistSession: false, autoRefreshToken: false } });

  // 2/3/4/5/6. per-table full inspection
  for (const t of TABLES) {
    console.log(`\n----- ${t} -----`);
    const rls = await q(PROD, `select relrowsecurity, relforcerowsecurity, pg_get_userbyid(relowner) as owner from pg_class where oid='public.${t}'::regclass`);
    console.log('RLS enabled:', rls[0].relrowsecurity, '| FORCE:', rls[0].relforcerowsecurity, '| owner:', rls[0].owner);
    const pol = await q(PROD, `select policyname, cmd, roles, qual, with_check from pg_policies where schemaname='public' and tablename='${t}'`);
    console.log('policies:', pol.length === 0 ? 'NONE' : JSON.stringify(pol));
    const grants = await q(PROD, `select grantee, string_agg(privilege_type, ',' order by privilege_type) as privs from information_schema.role_table_grants where table_schema='public' and table_name='${t}' group by grantee order by grantee`);
    for (const g of grants) console.log(`GRANT ${g.grantee}: ${g.privs}`);
    const cons = await q(PROD, `select conname, contype, pg_get_constraintdef(oid) as def from pg_constraint where conrelid='public.${t}'::regclass order by contype, conname`);
    for (const c of cons) console.log(`constraint [${c.contype}] ${c.conname}: ${c.def.slice(0, 140)}`);
    const idx = await q(PROD, `select indexname from pg_indexes where schemaname='public' and tablename='${t}'`);
    console.log('indexes:', idx.map(x => x.indexname).join(', '));
    const trg = await q(PROD, `select tgname from pg_trigger where tgrelid='public.${t}'::regclass and not tgisinternal`);
    console.log('triggers:', trg.length ? trg.map(x => x.tgname).join(', ') : 'none');
    const cnt = await q(PROD, `select count(*)::int as n from public.${t}`);
    console.log('rows:', cnt[0].n);
  }

  // 7. consumers (DB functions + views, any schema)
  const fns = await q(PROD, `select n.nspname||'.'||p.proname as fn from pg_proc p join pg_namespace n on n.oid=p.pronamespace where p.prosrc like '%game_points_forensic_log%' or p.prosrc like '%game_level_corrections%'`);
  console.log('DB functions referencing the tables:', fns.length ? fns.map(f => f.fn).join(', ') : 'NONE');
  const views = await q(PROD, `select table_name from information_schema.views where table_schema='public' and (view_definition like '%game_points_forensic_log%' or view_definition like '%game_level_corrections%')`);
  console.log('views referencing them:', views.length ? views.map(v => v.table_name).join(', ') : 'NONE');

  // 8. anon exposure probe (read-only SELECT)
  for (const t of TABLES) {
    const { error } = await sbAnon.from(t).select('*').limit(1);
    console.log(`anon SELECT ${t}: ${error ? 'DENIED (' + error.message.slice(0, 50) + ')' : 'ALLOWED (rows returned)'}`);
  }

  // 9. staging comparison snapshot (for the diff table)
  const sKeys = await keys(STAGE);
  const sSr = sKeys.find(x => x.name === 'service_role').api_key;
  const sbS = createClient(`https://${STAGE}.supabase.co`, sSr, { auth: { persistSession: false, autoRefreshToken: false } });
  for (const t of TABLES) {
    const rlsS = await q(STAGE, `select relrowsecurity, relforcerowsecurity from pg_class where oid='public.${t}'::regclass`);
    const polS = await q(STAGE, `select count(*)::int as n from pg_policies where schemaname='public' and tablename='${t}'`);
    const gS = await q(STAGE, `select count(*)::int as n from information_schema.role_table_grants where table_schema='public' and table_name='${t}' and grantee in ('anon','authenticated')`);
    console.log(`STAGING ${t}: rls=${rlsS[0].relrowsecurity} force=${rlsS[0].relforcerowsecurity} policies=${polS[0].n} anon/auth grants=${gS[0].n}`);
  }
})().catch(e => { console.error('[fatal]', e.message); process.exit(1); });

function get1(url, headers = {}) {
  return new Promise((res, rej) => {
    https.get(url, { headers }, r => { const b = []; r.on('data', d => b.push(d)); r.on('end', () => res({ status: r.statusCode, text: Buffer.concat(b).toString() })); }).on('error', rej);
  });
}
