// prod-backup-inventory.cjs — enumerate all public schema tables + row counts on Production.
const fs = require('fs');
const path = require('path');
const https = require('https');
const os = require('os');
const { createClient } = require('@supabase/supabase-js');
const token = fs.readFileSync(path.join(require('os').homedir(), '.supabase', 'access-token'), 'utf8').trim();
const PROD = 'usqzcsoolkbuxyiiawmx';
function q(sql) {
  return new Promise((resolve, reject) => {
    const data = JSON.stringify({ query: sql });
    const req = https.request({ hostname: 'api.supabase.com', path: `/v1/projects/${PROD}/database/query`, method: 'POST', headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(data) } }, r => {
      let s = ''; r.on('data', d => s += d); r.on('end', () => { try { resolve(JSON.parse(s)); } catch (e) { reject(new Error(s.slice(0, 300))); } });
    });
    req.on('error', reject); req.write(data); req.end();
  });
}
(async () => {
  // all non-system tables with row estimates
  const tables = await q(`select c.relname, c.reltuples::bigint as est_rows, pg_size_pretty(pg_total_relation_size(c.oid)) as total_size
    from pg_class c join pg_namespace n on n.oid=c.relnamespace
    where n.nspname='public' and c.relkind='r' order by c.relname`);
  console.log('public tables:', tables.length);
  let totalEst = 0;
  for (const t of tables) { totalEst += Math.max(t.est_rows, 0); }
  console.log('estimated total rows (reltuples):', totalEst);
  console.log(JSON.stringify(tables, null, 0).slice(0, 2000));
  // non-public but app-relevant schemas
  const schemas = await q(`select n.nspname, count(*)::int as tables from pg_class c join pg_namespace n on n.oid=c.relnamespace where c.relkind='r' and n.nspname not in ('pg_catalog','information_schema','pg_toast','storage','auth','realtime','extensions','pgsodium','vault','supabase_functions','graphql','graphql_public','pgtle') group by n.nspname order by n.nspname`);
  console.log('schemas with tables:', JSON.stringify(schemas));
  // functions count
  const fns = await q(`select count(*)::int as n from pg_proc p join pg_namespace n on n.oid=p.pronamespace where n.nspname='public'`);
  console.log('public functions:', fns[0].n);
})().catch(e => { console.error('[fatal]', e.message); process.exit(1); });
