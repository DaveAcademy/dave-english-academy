// rls-audit.cjs — READ-ONLY audit of the two RLS-disabled tables (staging + production).
// Reports exposure surface: grants, policies, columns, row counts. No modifications.
const fs = require('fs');
const path = require('path');
const https = require('https');
const os = require('os');
const { createClient } = require('@supabase/supabase-js');
const token = fs.readFileSync(path.join(require('os').homedir(), '.supabase', 'access-token'), 'utf8').trim();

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

const TABLES = ['game_points_forensic_log', 'game_level_corrections'];

(async () => {
  for (const [label, ref] of [['STAGING', 'houmgtsywbxtgsccrkpi'], ['PRODUCTION', 'usqzcsoolkbuxyiiawmx']]) {
    const k = await keys(ref);
    const sr = k.find(x => x.name === 'service_role').api_key;
    const anon = k.find(x => x.name === 'anon').api_key;
    const sb = createClient(`https://${ref}.supabase.co`, sr, { auth: { persistSession: false, autoRefreshToken: false } });
    const sbAnon = createClient(`https://${ref}.supabase.co`, anon, { auth: { persistSession: false, autoRefreshToken: false } });
    console.log(`\n===== ${label} (${ref}) =====`);
    for (const t of TABLES) {
      const cols = await q(ref, `select column_name, data_type from information_schema.columns where table_schema='public' and table_name='${t}' order by ordinal_position`);
      const rls = await q(ref, `select relrowsecurity, relforcerowsecurity from pg_class where oid='public.${t}'::regclass`);
      const grants = await q(ref, `select grantee, privilege_type from information_schema.role_table_grants where table_schema='public' and table_name='${t}' and grantee in ('anon','authenticated','service_role') order by grantee, privilege_type`);
      let count = 'n/a';
      try { const c = await q(ref, `select count(*)::int as n from public.${t}`); count = c[0].n; } catch (e) { count = 'ERR'; }
      const policies = await q(ref, `select count(*)::int as n from pg_policies where schemaname='public' and tablename='${t}'`);
      console.log(`\n-- ${t} | RLS enabled: ${rls[0]?.relrowsecurity} (force: ${rls[0]?.relforcerowsecurity}) | policies: ${policies[0].n} | rows: ${count}`);
      console.log('   columns:', cols.map(c2 => c2.column_name + ':' + c2.data_type).join(', '));
      const g = {};
      for (const row of grants) { (g[row.grantee] = g[row.grantee] || []).push(row.privilege_type); }
      for (const [gr, pv] of Object.entries(g)) console.log(`   grant ${gr}: ${pv.join(', ')}`);
      // anon exposure probe (read-only select as anon)
      const { error: anonErr } = await sbAnon.from(t).select('*').limit(1);
      console.log('   anon SELECT probe:', anonErr ? 'blocked (' + (anonErr.message || '').slice(0, 60) + ')' : 'ALLOWED (returns rows)');
    }
  }
})().catch(e => { console.error('[fatal]', e.message); process.exit(1); });
