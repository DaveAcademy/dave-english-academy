// prod-full-backup2.cjs — complete data export via Management API (postgres role, no row cap).
// Uses LIMIT/OFFSET pagination in 5000-row chunks via the query endpoint.
const fs = require('fs');
const path = require('path');
const https = require('https');
const os = require('os');
const { createClient } = require('@supabase/supabase-js');

const PROD = 'usqzcsoolkbuxyiiawmx';
const token = fs.readFileSync(path.join(require('os').homedir(), '.supabase', 'access-token'), 'utf8').trim();
const BACKUP_DIR = path.join(__dirname, '..', 'backups', 'prod-2026-12-05');

function q(sql) {
  return new Promise((resolve, reject) => {
    const data = JSON.stringify({ query: sql });
    const req = https.request({ hostname: 'api.supabase.com', path: `/v1/projects/${PROD}/database/query`, method: 'POST', headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(data) } }, r => {
      let chunks = [];
      r.on('data', d => chunks.push(d));
      r.on('end', () => { try { resolve(JSON.parse(Buffer.concat(chunks).toString())); } catch (e) { reject(new Error(Buffer.concat(chunks).toString().slice(0, 300))); } });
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
  fs.mkdirSync(path.join(BACKUP_DIR, 'data'), { recursive: true });

  // ---- 1. schema catalog ----
  const catalog = {};
  const catDefs = {
    tables: `select c.relname as table_name, pg_get_userbyid(c.relowner) as owner, c.relrowsecurity, c.relforcerowsecurity from pg_class c join pg_namespace n on n.oid=c.relnamespace where n.nspname='public' and c.relkind='r' order by c.relname`,
    constraints: `select conrelid::regclass::text as table_name, conname, contype, pg_get_constraintdef(oid) as def from pg_constraint where conrelid in (select oid from pg_class c join pg_namespace n on n.oid=c.relnamespace where n.nspname='public' and c.relkind='r') order by conrelid::regclass::text, contype`,
    indexes: `select tablename, indexname, indexdef from pg_indexes where schemaname='public' order by tablename, indexname`,
    rls: `select relname, relrowsecurity, relforcerowsecurity from pg_class c join pg_namespace n on n.oid=c.relnamespace where n.nspname='public' and c.relkind='r' order by relname`,
    policies: `select schemaname, tablename, policyname, permissive, roles, cmd, qual, with_check from pg_policies where schemaname='public' order by tablename, policyname`,
    grants: `select table_name, grantee, privilege_type from information_schema.role_table_grants where table_schema='public' order by table_name, grantee, privilege_type`,
    functions: `select n.nspname as schema, p.proname as name, pg_get_functiondef(p.oid) as def from pg_proc p join pg_namespace n on n.oid=p.pronamespace where n.nspname='public' order by p.proname`,
    triggers: `select tgname, tgrelid::regclass::text as table_name, pg_get_triggerdef(t.oid) as def from pg_trigger t where not t.tgisinternal order by tgname`,
    sequences: `select sequencename, coalesce(last_value,0) as last_value from pg_sequences where schemaname='public' order by sequencename`,
    event_triggers: `select evtname, evtevent, evtenabled from pg_event_trigger`,
  };
  for (const [name, sql] of Object.entries(catDefs)) {
    catalog[name] = await q(sql);
    console.log(`[catalog] ${name}: ${Array.isArray(catalog[name]) ? catalog[name].length : '?'}`);
  }
  fs.writeFileSync(path.join(BACKUP_DIR, 'schema-catalog.json'), JSON.stringify(catalog, null, 1));

  // ---- 2. data export (Management API, LIMIT/OFFSET pagination) ----
  const tableList = await q(`select tablename from pg_tables where schemaname='public' order by tablename`);
  const tableNames = tableList.map(t => t.tablename);
  console.log(`tables to export: ${tableNames.length}`);
  const manifest = [];
  for (const t of tableNames) {
    const rows = [];
    let offset = 0;
    while (true) {
      const chunk = await q(`select row_to_json(t)::jsonb as row from (select * from public."${t}" order by 1 limit 5000 offset ${offset}) t`);
      if (!Array.isArray(chunk) || chunk.length === 0) break;
      rows.push(...chunk.map(r2 => r2.row));
      if (chunk.length < 5000) break;
      offset += chunk.length;
    }
    fs.writeFileSync(path.join(BACKUP_DIR, 'data', `${t}.json`), JSON.stringify(rows));
    manifest.push({ table: t, rows: rows.length });
    console.log(`  ${t}: ${rows.length} rows`);
  }
  const totalRows = manifest.reduce((s, m) => s + m.rows, 0);
  fs.writeFileSync(path.join(BACKUP_DIR, 'backup-manifest.json'), JSON.stringify({ generatedAt: new Date().toISOString(), project: PROD, totalRows, tables: manifest }, null, 1));
  console.log(`[ok] total rows: ${totalRows} across ${manifest.length} tables`);
  console.log(`[ok] backup directory: ${BACKUP_DIR}`);
})().catch(e => { console.error('[fatal]', e.message); process.exit(1); });
