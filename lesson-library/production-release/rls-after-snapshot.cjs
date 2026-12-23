// rls-after-snapshot.cjs — capture the after-state for the RLS hardening record.
const fs = require('fs');
const https = require('https');
const os = require('os');
const path = require('path');
const token = fs.readFileSync(path.join(require('os').homedir(), '.supabase', 'access-token'), 'utf8').trim();
const REF = 'houmgtsywbxtgsccrkpi';
const sql = `select
  (select count(*)::int from public.game_points_forensic_log) as forensic_rows,
  (select count(*)::int from public.game_level_corrections) as corrections_rows,
  (select relrowsecurity::text from pg_class where oid='public.game_points_forensic_log'::regclass) as rls_f,
  (select relforcerowsecurity::text from pg_class where oid='public.game_points_forensic_log'::regclass) as rls_force_f,
  (select relrowsecurity::text from pg_class where oid='public.game_level_corrections'::regclass) as rls_c,
  (select relforcerowsecurity::text from pg_class where oid='public.game_level_corrections'::regclass) as rls_force_c,
  (select count(*)::int from pg_policies where schemaname='public' and tablename in ('game_points_forensic_log','game_level_corrections')) as policies,
  (select count(*)::int from information_schema.role_table_grants where table_schema='public' and table_name in ('game_points_forensic_log','game_level_corrections') and grantee in ('anon','authenticated')) as anon_auth_grants,
  (select count(*)::int from information_schema.role_table_grants where table_schema='public' and table_name in ('game_points_forensic_log','game_level_corrections') and grantee='service_role') as service_grants,
  (select count(*)::int from information_schema.role_table_grants where table_schema='public' and table_name in ('game_points_forensic_log','game_level_corrections') and grantee='postgres') as postgres_grants`;
const data = JSON.stringify({ query: sql });
const req = https.request({ hostname: 'api.supabase.com', path: `/v1/projects/${REF}/database/query`, method: 'POST', headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(data) } }, r => {
  let s = ''; r.on('data', d => s += d);
  r.on('end', () => {
    const j = JSON.parse(s);
    fs.writeFileSync('C:/Users/miste/AppData/Local/Temp/opencode/rls-after.json', JSON.stringify(j[0]));
    console.log('AFTER:', JSON.stringify(j[0]));
  });
});
req.on('error', e => { console.error('ERR', e.message); });
req.write(data); req.end();
