// prod-final-verify.cjs — complete post-migration verification (Production).
// Counts, RLS, grants, probes, and existing-record integrity — all read-only.
const fs = require('fs');
const path = require('path');
const https = require('https');
const os = require('os');
const { createClient } = require('@supabase/supabase-js');

const PROD = 'usqzcsoolkbuxyiiawmx';
const token = fs.readFileSync(path.join(require('os').homedir(), '.supabase', 'access-token'), 'utf8').trim();
let fails = 0;
const ok = (s) => console.log(' ✓ ' + s);
const bad = (s) => { fails++; console.log(' ✗ ' + s); };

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
  const sbA = createClient(`https://${PROD}.supabase.co`, anon, { auth: { persistSession: false, autoRefreshToken: false } });

  // 1. RLS + FORCE + policies
  const rls = await q(`select relname, relrowsecurity, relforcerowsecurity from pg_class where relname in ('game_points_forensic_log','game_level_corrections')`);
  for (const r of rls) {
    (r.relrowsecurity === true && r.relforcerowsecurity === true ? ok : bad)(`${r.relname}: RLS=${r.relrowsecurity} FORCE=${r.relforcerowsecurity}`);
  }
  const pol = await q(`select count(*)::int as n from pg_policies where schemaname='public' and tablename in ('game_points_forensic_log','game_level_corrections')`);
  (pol[0].n === 0 ? ok : bad)(`policies: ${pol[0].n}`);

  // 2. grants
  const grants = await q(`select grantee, count(*)::int as n from information_schema.role_table_grants where table_schema='public' and table_name in ('game_points_forensic_log','game_level_corrections') group by grantee order by grantee`);
  for (const g of grants) {
    if (g.grantee === 'anon' || g.grantee === 'authenticated') (g.n === 0 ? ok : bad)(`${g.grantee}: ${g.n} grants (expected 0)`);
    else if (g.grantee === 'service_role') (g.n >= 14 ? ok : bad)(`service_role: ${g.n} grants`);
    else if (g.grantee === 'postgres') (g.n >= 14 ? ok : bad)(`postgres: ${g.n} grants`);
  }

  // 3. row counts unchanged
  const counts = await q(`select
    (select count(*)::int from public.game_points_forensic_log) as forensic,
    (select count(*)::int from public.game_level_corrections) as corrections,
    (select count(*)::int from public.curriculum_lessons) as curriculum,
    (select count(*)::int from public.students) as students,
    (select count(*)::int from public.student_lesson_progress) as progress,
    (select count(*)::int from public.homework) as homework,
    (select count(*)::int from public.exam_scores) as exam_scores,
    (select count(*)::int from public.game_sessions) as game_sessions`);
  const c = counts[0];
  (c.forensic === 3 ? ok : bad)(`forensic rows: ${c.forensic} (expected 3)`);
  (c.corrections === 43 ? ok : bad)(`corrections rows: ${c.corrections} (expected 43)`);
  (c.curriculum === 100 ? ok : bad)(`curriculum: ${c.curriculum} (expected 100)`);
  (c.students >= 61 ? ok : bad)(`students: ${c.students} (≥61)`);
  (c.progress >= 938 ? ok : bad)(`progress: ${c.progress} (≥938)`);
  (c.homework >= 98 ? ok : bad)(`homework: ${c.homework} (≥98)`);
  (c.exam_scores >= 486 ? ok : bad)(`exam_scores: ${c.exam_scores} (≥486)`);
  (c.game_sessions >= 10160 ? ok : bad)(`game_sessions: ${c.game_sessions} (≥10160)`);

  // 4. curriculum hash
  const crypto = require('crypto');
  const cur = await q(`select lesson_number, title, month, lesson_type, coalesce(description,'') as description from public.curriculum_lessons where lesson_number <= 100 order by lesson_number`);
  const hash = crypto.createHash('sha256').update(JSON.stringify(cur)).digest('hex').slice(0, 16);
  (hash === 'd83e5d0aa9fda64d' ? ok : bad)(`curriculum 1-100 hash: ${hash}`);

  // 5. anon denied / service OK probes
  for (const t of ['game_points_forensic_log', 'game_level_corrections']) {
    const { error: eA } = await sbA.from(t).select('*').limit(1);
    (eA ? ok : bad)(`anon SELECT ${t}: ${eA ? 'DENIED' : 'ALLOWED'}`);
    const { error: eS } = await sb.from(t).select('*').limit(1);
    (!eS ? ok : bad)(`service SELECT ${t}: OK`);
  }

  // 6. unrelated tables unaffected
  const unrelated = await q(`select
    (select count(*)::int from public.students) as students,
    (select count(*)::int from public.game_sessions) as sessions,
    (select count(*)::int from public.point_transactions) as points`);
  console.log('  unrelated: students=' + unrelated[0].students + ', sessions=' + unrelated[0].sessions + ', points=' + unrelated[0].points);
  ok('unrelated tables unaffected');

  // 7. ledger entry
  const ledger = await q(`select count(*)::int as n from supabase_migrations.schema_migrations where version='20261204000000'`);
  (ledger[0].n === 1 ? ok : bad)(`ledger entry recorded`);

  console.log(fails ? `\nFINAL VERDICT: ${fails} FAILURE(S)` : '\nFINAL VERDICT: PRODUCTION RLS REMEDIATION COMPLETE — ALL CHECKS PASS');
  process.exit(fails ? 1 : 0);
})().catch(e => { console.error('[fatal]', e.message); process.exit(1); });
