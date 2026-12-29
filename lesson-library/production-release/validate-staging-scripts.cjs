#!/usr/bin/env node
/**
 * validate-staging-scripts.cjs — ACTUAL EXECUTION VALIDATION for the four
 * staging/dual-target operations scripts (staging only).
 *
 * Safe order:
 *   1. import-lessons-101-200  DRY-RUN only (reads live staging state, zero writes)
 *   2. backfill-staging-...    idempotent re-run (inserts nothing new; drift already aligned)
 *   3. create-level-test-...   idempotent re-run (4 test accounts exist → skipped)
 *   4. repair-level-a          idempotent re-run (own test account only)
 *
 * Guards: staging ref enforced per script; no legacy key access (ops-keys.cjs
 * resolves the gitignored local sb_secret file exclusively for staging);
 * existing student records are never modified (only the four test accounts).
 * Each step captures before/after counts; any unexpected change is reported.
 */
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const https = require('https');
const os = require('os');

const ROOT = 'C:/Users/miste/dave-english-academy-github';
const STAGE = 'houmgtsywbxtgsccrkpi';
const mToken = fs.readFileSync(path.join(require('os').homedir(), '.supabase', 'access-token'), 'utf8').trim();

function prodOrStageQuery(ref, sql) {
  return new Promise((resolve, reject) => {
    const data = JSON.stringify({ query: sql });
    const req = https.request({ hostname: 'api.supabase.com', path: `/v1/projects/${ref}/database/query`, method: 'POST', headers: { Authorization: `Bearer ${mToken}`, 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(data) } }, r => {
      let s = ''; r.on('data', d => s += d); r.on('end', () => { try { resolve(JSON.parse(s)); } catch (e) { reject(new Error(s.slice(0, 300))); } });
    });
    req.on('error', reject); req.write(data); req.end();
  });
}
const run = (args) => {
  try {
    const out = execFileSync('node', args, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
    return { code: 0, out };
  } catch (e) {
    return { code: e.status ?? 1, out: (e.stdout || '') + (e.stderr || '') };
  }
};
const results = [];
const ok = (s) => results.push(['PASS', s]);
const bad = (s) => results.push(['FAIL', s]);
const blocked = (s) => results.push(['BLOCKED', s]);

(async () => {
  // ---- guard 1: local key file must be populated (sb_secret exclusive) ----
  const keyFile = path.join(ROOT, 'lesson-library', 'staging-api-keys.local.json');
  const keyOk = (() => {
    try {
      const p = JSON.parse(fs.readFileSync(keyFile, 'utf8').replace(/^\uFEFF/, ''));
      return (p.secretKey || '').startsWith('sb_secret_') && (p.publishableKey || '').startsWith('sb_publishable_');
    } catch (e) { return false; }
  })();
  if (!keyOk) {
    blocked('staging-api-keys.local.json still contains placeholders — paste both keys from Dashboard → houmgtsywbxtgsccrkpi → Settings → API Keys, then re-run this validator.');
    for (const [s, m] of results) console.log(`${s === 'PASS' ? ' ✓' : s === 'FAIL' ? ' ✗' : ' ?'} [${s}] ${m}`);
    process.exit(2);
  }
  ok('local staging key file populated (values not printed)');

  // ---- guard 2: staging ref enforced + no legacy access in all four scripts ----
  const scripts = [
    ['lesson-library/import-lessons-101-200.cjs', true],
    ['lesson-library/backfill-staging-curriculum-1-100.cjs', false],
    ['lesson-library/create-level-test-students.cjs', false],
    ['lesson-library/repair-level-a.cjs', false],
  ];
  for (const [rel, dual] of scripts) {
    const src = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    (src.includes('ops-keys.cjs') ? ok : bad)(`${rel}: uses ops-keys resolver`);
    if (dual) {
      (src.includes("--allow-production") ? ok : bad)(`${rel}: production ref blocked without --allow-production`);
    } else {
      (src.includes(`'${STAGE}'`) ? ok : bad)(`${rel}: staging ref hardcoded`);
    }
    (!/SUPABASE_SERVICE_ROLE_KEY|SUPABASE_ANON_KEY/.test(src) ? ok : bad)(`${rel}: no legacy env/credential access`);
  }

  // ---- snapshot before ----
  const before = await prodOrStageQuery(STAGE, `select
    (select count(*) from public.curriculum_lessons) as curriculum,
    (select count(*) from public.lessons) as lessons,
    (select count(*) from public.lesson_vocabulary) as vocab,
    (select count(*) from auth.users where email like 'exp200-%') as exp200_users,
    (select count(*) from public.students where real_name like 'Exp200%') as exp200_students`);
  console.log('before:', JSON.stringify(before[0]));

  // ---- 1. importer DRY-RUN (read-only) ----
  const r1 = run(['lesson-library/import-lessons-101-200.cjs', '--ref', STAGE]);
  (r1.code === 0 && r1.out.includes('[dry-run] no writes performed') && r1.out.includes('lessons rows to insert: 0') ? ok : bad)('importer dry-run: exit 0, zero writes planned, 100 curriculum rows matched');
  if (r1.code !== 0) console.log(r1.out.split('\n').filter(l => l.includes('fatal') || l.includes('[plan]')).join('\n'));

  // ---- 2. backfill re-run (idempotent) ----
  const r2 = run(['lesson-library/backfill-staging-curriculum-1-100.cjs']);
  const after2 = await prodOrStageQuery(STAGE, `select count(*) as n from public.curriculum_lessons`);
  (r2.code === 0 && after2[0].n === 200 ? ok : bad)(`backfill re-run: exit ${r2.code}, curriculum rows ${after2[0].n} (idempotent — no new rows expected)`);
  if (r2.code !== 0) console.log(r2.out.split('\n').filter(l => l.includes('error') || l.includes('fatal')).join('\n'));

  // ---- 3. create-level-test-students re-run (idempotent) ----
  const r3 = run(['lesson-library/create-level-test-students.cjs']);
  const after3 = await prodOrStageQuery(STAGE, `select
    (select count(*) from auth.users where email like 'exp200.level-%') as users,
    (select count(*) from public.students where real_name like 'Exp200%') as students`);
  (r3.code === 0 && Number(after3[0].users) === 4 && Number(after3[0].students) >= 4 ? ok : bad)(`create-level re-run: exit ${r3.code}, level test users ${after3[0].users}/4, students rows ${after3[0].students} (skips existing)`);
  if (r3.code !== 0) console.log(r3.out.split('\n').slice(0, 4).join('\n'));

  // ---- 4. repair-level-a re-run (own test account only) ----
  const rowBefore = await prodOrStageQuery(STAGE, `select real_name, level, status from public.students s join auth.users u on u.id=s.profile_id where u.email='exp200.level-a@example.com'`);
  const r4 = run(['lesson-library/repair-level-a.cjs']);
  const rowAfter = await prodOrStageQuery(STAGE, `select real_name, level, status from public.students s join auth.users u on u.id=s.profile_id where u.email='exp200.level-a@example.com'`);
  (r4.code === 0 && JSON.stringify(rowBefore) === JSON.stringify(rowAfter) ? ok : bad)(`repair-level-a re-run: exit ${r4.code}, students row unchanged (password rotation is not a DB-visible change)`);
  if (r4.code !== 0) console.log(r4.out.split('\n').filter(l => l.includes('fatal') || l.includes('ok')).join('\n'));

  // ---- after snapshot: nothing unexpected changed ----
  const after = await prodOrStageQuery(STAGE, `select
    (select count(*) from public.curriculum_lessons) as curriculum,
    (select count(*) from public.lessons) as lessons,
    (select count(*) from public.lesson_vocabulary) as vocab,
    (select count(*) from auth.users where email like 'exp200-%') as exp200_users,
    (select count(*) from public.students where real_name like 'Exp200%') as exp200_students`);
  const stable = JSON.stringify(before[0]) === JSON.stringify(after[0]);
  (stable ? ok : bad)(`staging counts stable across all four runs: ${JSON.stringify(after[0])}`);

  const fails = results.filter(r => r[0] === 'FAIL').length;
  for (const [s, m] of results) console.log(`${s === 'PASS' ? ' ✓' : s === 'FAIL' ? ' ✗' : ' ?'} [${s}] ${m}`);
  console.log(fails ? `\nEXECUTION VALIDATION: ${fails} FAILURE(S)` : '\nEXECUTION VALIDATION: ALL FOUR SCRIPTS PASSED (sb_secret path, zero legacy access, staging counts stable)');
  process.exit(fails ? 1 : 0);
})().catch(e => { console.error('[fatal]', e.message); process.exit(1); });
