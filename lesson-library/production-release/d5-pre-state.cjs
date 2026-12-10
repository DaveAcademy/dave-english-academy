// d5-pre-state.cjs — fresh pre-execution state capture (read-only, Production).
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
async function keys(ref) {
  return new Promise((res, rej) => {
    https.get(`https://api.supabase.com/v1/projects/${ref}/api-keys`, { headers: { Authorization: `Bearer ${token}` } }, r => { let s = ''; r.on('data', d => s += d); r.on('end', () => res(JSON.parse(s))); }).on('error', rej);
  });
}
(async () => {
  const k = await keys(PROD);
  const sr = k.find(x => x.name === 'service_role').api_key;
  const anon = k.find(x => x.name === 'anon').api_key;
  const sb = createClient(`https://${PROD}.supabase.co`, sr, { auth: { persistSession: false, autoRefreshToken: false } });
  const sbAnon = createClient(`https://${PROD}.supabase.co`, anon, { auth: { persistSession: false, autoRefreshToken: false } });

  // counts (fresh, this phase)
  const c = await q(`select
    (select count(*)::int from public.game_points_forensic_log) as forensic,
    (select count(*)::int from public.game_level_corrections) as corrections,
    (select count(*)::int from public.curriculum_lessons) as curriculum,
    (select count(*)::int from public.students) as students,
    (select count(*)::int from public.student_lesson_progress) as progress,
    (select count(*)::int from public.homework) as homework,
    (select count(*)::int from public.exam_scores) as exam_scores,
    (select count(*)::int from public.game_sessions) as game_sessions`);
  console.log('PRE-EXECUTION COUNTS:', JSON.stringify(c[0]));

  // RLS + grants (fresh)
  const g = await q(`select grantee, string_agg(privilege_type, ',' order by privilege_type) as privs from information_schema.role_table_grants where table_schema='public' and table_name in ('game_points_forensic_log','game_level_corrections') group by grantee order by grantee`);
  console.log('GRANTS:', JSON.stringify(g));
  const rls = await q(`select relname, relrowsecurity, relforcerowsecurity from pg_class where relname in ('game_points_forensic_log','game_level_corrections')`);
  console.log('RLS:', JSON.stringify(rls));

  // anon probes (current exposure — pre-migration)
  for (const t of ['game_points_forensic_log', 'game_level_corrections']) {
    const { error } = await sbAnon.from(t).select('*').limit(1);
    console.log(`anon SELECT ${t}: ${error ? 'DENIED' : 'ALLOWED (exposure live)'}`);
  }

  // curriculum hash (baseline integrity)
  const crypto = require('crypto');
  const cur = await q(`select lesson_number, title, month, lesson_type, coalesce(description,'') as description from public.curriculum_lessons where lesson_number <= 100 order by lesson_number`);
  const hash = crypto.createHash('sha256').update(JSON.stringify(cur)).digest('hex').slice(0, 16);
  console.log('curriculum 1-100 hash:', hash, hash === 'd83e5d0aa9fda64d' ? '(UNCHANGED)' : '(DRIFT!)');
})().catch(e => { console.error('[fatal]', e.message); process.exit(1); });
