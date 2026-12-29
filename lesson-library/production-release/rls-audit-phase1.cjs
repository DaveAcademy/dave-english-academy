// rls-audit-phase1.cjs — READ-ONLY full audit of the two RLS-disabled tables.
// Runs the same inspection against staging and production. No writes.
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
    const sb = createClient(`https://${ref}.supabase.co`, sr, { auth: { persistSession: false, autoRefreshToken: false } });
    console.log(`\n=================== ${label} (${ref}) ===================`);

    for (const t of TABLES) {
      console.log(`\n----- TABLE public.${t} -----`);
      // columns
      const cols = await q(ref, `select ordinal_position, column_name, data_type, is_nullable, column_default from information_schema.columns where table_schema='public' and table_name='${t}' order by ordinal_position`);
      for (const c of cols) console.log(`  col ${c.ordinal_position}: ${c.column_name} ${c.data_type}${c.is_nullable === 'NO' ? ' NOT NULL' : ''}${c.column_default ? ' DEFAULT ' + c.column_default : ''}`);
      // constraints (incl. FK)
      const cons = await q(ref, `select conname, contype, pg_get_constraintdef(oid) as def from pg_constraint where conrelid='public.${t}'::regclass order by contype, conname`);
      for (const c of cons) console.log(`  constraint [${c.contype}] ${c.conname}: ${c.def.slice(0, 160)}`);
      // indexes
      const idx = await q(ref, `select indexname, indexdef from pg_indexes where schemaname='public' and tablename='${t}'`);
      for (const c of idx) console.log(`  index ${c.indexname}: ${c.indexdef.slice(0, 160)}`);
      // triggers on the table
      const trg = await q(ref, `select tgname from pg_trigger where tgrelid='public.${t}'::regclass and not tgisinternal`);
      console.log('  triggers:', trg.length ? trg.map(x => x.tgname).join(', ') : 'none');
      // grants (all grantees incl. PUBLIC)
      const grants = await q(ref, `select grantee, string_agg(privilege_type, ',' order by privilege_type) as privs from information_schema.role_table_grants where table_schema='public' and table_name='${t}' group by grantee order by grantee`);
      for (const g of grants) console.log(`  GRANT ${g.grantee}: ${g.privs}`);
      // RLS + policies
      const rls = await q(ref, `select relrowsecurity, relforcerowsecurity from pg_class where oid='public.${t}'::regclass`);
      const pol = await q(ref, `select count(*)::int as n from pg_policies where schemaname='public' and tablename='${t}'`);
      console.log(`  RLS enabled: ${rls[0].relrowsecurity} | force: ${rls[0].relforcerowsecurity} | policies: ${pol[0].n}`);
      // row counts + operation sample (non-personal aggregate)
      try {
        const cnt = await q(ref, `select count(*)::int as n from public.${t}`);
        console.log(`  rows: ${cnt[0].n}`);
        if (t === 'game_points_forensic_log' && cnt[0].n > 0) {
          const ops = await q(ref, `select operation, count(*)::int as n from public.${t} group by operation`);
          console.log('  operation values:', JSON.stringify(ops));
        }
        if (t === 'game_level_corrections' && cnt[0].n > 0) {
          const gt = await q(ref, `select game_type, count(*)::int as n from public.${t} group by game_type order by n desc`);
          console.log('  game_type distribution:', JSON.stringify(gt));
          const nulls = await q(ref, `select count(*)::int as n from public.${t} where student_id is null`);
          console.log('  rows with null student_id:', nulls[0].n);
        }
      } catch (e) { console.log('  count: ERR', e.message.slice(0, 100)); }
    }

    // who references these tables: functions in ANY schema
    const fns = await q(ref, `select n.nspname||'.'||p.proname as fn, p.prosecdef as secdef from pg_proc p join pg_namespace n on n.oid=p.pronamespace where p.prosrc like '%game_points_forensic_log%' or p.prosrc like '%game_level_corrections%'`);
    console.log('\n  DB functions referencing these tables:', fns.length ? '' : 'NONE');
    for (const f of fns) console.log(`   - ${f.fn}${f.secdef ? ' [SECURITY DEFINER]' : ''}`);
    // triggers on OTHER tables that might write into them (check trigger functions)
    const trgFns = await q(ref, `select distinct p.proname from pg_trigger t join pg_proc p on p.oid=t.tgfoid where not t.tgisinternal and (t.tgqual like '%game_points_forensic_log%' or t.tgqual like '%game_level_corrections%' or p.prosrc like '%game_points_forensic_log%' or p.prosrc like '%game_level_corrections%')`);
    console.log('  trigger functions referencing these tables:', trgFns.length ? trgFns.map(x => x.proname).join(', ') : 'NONE');
    // event triggers (DDL-level, irrelevant but document)
    const evt = await q(ref, `select count(*)::int as n from pg_event_trigger`);
    console.log('  event triggers:', evt[0].n);
    // views over them
    const views = await q(ref, `select table_name from information_schema.views where table_schema='public' and (view_definition like '%game_points_forensic_log%' or view_definition like '%game_level_corrections%')`);
    console.log('  views referencing them:', views.length ? views.map(v => v.table_name).join(', ') : 'NONE');
  }
})().catch(e => { console.error('[fatal]', e.message); process.exit(1); });
