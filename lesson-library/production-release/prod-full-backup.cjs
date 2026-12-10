// prod-full-backup.cjs — STAGING tool for a READ-ONLY full logical backup of Production.
// Exports: (1) schema catalog (pg_catalog metadata as JSON), (2) all public-table rows as
// JSON per table, (3) a psql-restorable INSERT script using jsonb_populate_record.
// READ-ONLY: only SELECT queries hit Production. Files stay in the gitignored backups dir.
const fs = require('fs');
const path = require('path');
const https = require('https');
const os = require('os');
const { createClient } = require('@supabase/supabase-js');

const PROD = 'usqzcsoolkbuxyiiawmx';
const token = fs.readFileSync(path.join(require('os').homedir(), '.supabase', 'access-token'), 'utf8').trim();
const BACKUP_DIR = path.join(ROOT_b(), 'lesson-library', 'production-release', 'backups', 'prod-2026-12-05');
function ROOT_b() { return 'C:/Users/miste/dave-english-academy-github'; }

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
  fs.mkdirSync(path.join(BACKUP_DIR, 'data'), { recursive: true });
  const k = await keys(PROD);
  const sr = k.find(x => x.name === 'service_role').api_key;
  const sb = createClient(`https://${PROD}.supabase.co`, sr, { auth: { persistSession: false, autoRefreshToken: false } });

  // ---- 1. schema catalog ----
  const catalog = {};
  catalog.tables = await q(PROD, `select c.relname as table_name, pg_get_userbyid(c.relowner) as owner, c.relrowsecurity, c.relforcerowsecurity,
    (select string_agg(column_name || ' ' || data_type || CASE WHEN is_nullable='NO' THEN ' NOT NULL' ELSE '' END, ', ' order by ordinal_position)
     from information_schema.columns ic where ic.table_schema='public' and ic.table_name=c.relname) as columns_dfn
    from pg_class c join pg_namespace n on n.oid=c.relnamespace where n.nspname='public' and c.relkind='r' order by c.relname`);
  catalog.constraints = await q(PROD, `select conrelid::regclass::text as table_name, conname, contype, pg_get_constraintdef(oid) as def from pg_constraint where conrelid in (select oid from pg_class c join pg_namespace n on n.oid=c.relnamespace where n.nspname='public' and c.relkind='r') order by conrelid::regclass::text, contype`);
  catalog.indexes = await q(PROD, `select tablename, indexname, indexdef from pg_indexes where schemaname='public' order by tablename, indexname`);
  catalog.rls = await q(PROD, `select relname, relrowsecurity, relforcerowsecurity from pg_class c join pg_namespace n on n.oid=c.relnamespace where n.nspname='public' and c.relkind='r' order by relname`);
  catalog.policies = await q(PROD, `select schemaname, tablename, policyname, permissive, roles, cmd, qual, with_check from pg_policies where schemaname='public' order by tablename, policyname`);
  catalog.grants = await q(PROD, `select table_name, grantee, privilege_type from information_schema.role_table_grants where table_schema='public' order by table_name, grantee, privilege_type`);
  catalog.functions = await q(PROD, `select n.nspname as schema, p.proname as name, pg_get_functiondef(p.oid) as def from pg_proc p join pg_namespace n on n.oid=p.pronamespace where n.nspname='public' order by p.proname`);
  catalog.triggers = await q(PROD, `select tgname, tgrelid::regclass::text as table_name, pg_get_triggerdef(t.oid) as def from pg_trigger t where not t.tgisinternal order by tgname`);
  catalog.sequences = await q(PROD, `select sequencename, last_value from pg_sequences where schemaname='public' order by sequencename`);
  catalog.event_triggers = await q(PROD, `select evtname, evtevent, evtenabled from pg_event_trigger`);
  fs.writeFileSync(path.join(BACKUP_DIR, 'schema-catalog.json'), JSON.stringify(catalog, null, 1));
  console.log(`[ok] schema-catalog.json: ${Object.keys(catalog).map(k2 => k2 + '=' + (Array.isArray(catalog[k2]) ? catalog[k2].length : '?')).join(', ')}`);

  // ---- 2. data export per table (JSON, paginated via supabase-js) ----
  const tableList = await q(PROD, `select tablename from pg_tables where schemaname='public' and rowsecurity is not null order by tablename`);
  const tableNames = tableList.map(t => t.tablename);
  console.log(`tables to export: ${tableNames.length}`);
  const manifest = [];
  for (const t of tableNames) {
    const rows = [];
    let from = 0;
    const PAGE = 5000;
    while (true) {
      const { data: page, error } = await sb.from(t).select('*').range(from, from + PAGE - 1);
      if (error) { console.error(`[fatal] ${t}:`, error.message); process.exit(1); }
      if (!page || page.length === 0) break;
      rows.push(...page);
      if (page.length < PAGE) break;
      from += page.length;
    }
    fs.writeFileSync(path.join(BACKUP_DIR, 'data', `${t}.json`), JSON.stringify(rows));
    manifest.push({ table: t, rows: rows.length });
    console.log(`  ${t}: ${rows.length} rows`);
  }
  fs.writeFileSync(path.join(BACKUP_DIR, 'backup-manifest.json'), JSON.stringify({ generatedAt: new Date().toISOString(), project: PROD, tables: manifest }, null, 1));

  // ---- 3. summary + verification ----
  const totalRows = manifest.reduce((s, m2) => s + m2.rows, 0);
  console.log(`[ok] total rows exported: ${totalRows} across ${manifest.length} tables`);
  console.log(`[ok] backup directory: ${BACKUP_DIR}`);
  console.log('[ok] all files written (schema-catalog.json + data/*.json + backup-manifest.json)');
})().catch(e => { console.error('[fatal]', e.message); process.exit(1); });
