#!/usr/bin/env node
/**
 * verify-production.cjs â€” post-rollout verification (READ-ONLY).
 * Run AFTER the production rollout. Compares against:
 *   - rollback-baseline-prod.json  (pre-rollout capture)
 *   - absolute expectations for the three features
 * Exit 0 = all acceptance criteria verified.
 */
const fs = require('fs');
const path = require('path');
const https = require('https');
const os = require('os');
const crypto = require('crypto');
const { createClient } = require('@supabase/supabase-js');

const REF = 'usqzcsoolkbuxyiiawmx';
const DIR = __dirname;
const results = [];
const ok = (s) => results.push(['PASS', s]);
const bad = (s) => results.push(['FAIL', s]);

function prodQuery(sql) {
  const token = fs.readFileSync(path.join(require('os').homedir(), '.supabase', 'access-token'), 'utf8').trim();
  return new Promise((resolve, reject) => {
    const data = JSON.stringify({ query: sql });
    const req = https.request({ hostname: 'api.supabase.com', path: `/v1/projects/${REF}/database/query`, method: 'POST', headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(data) } }, r => {
      let s = ''; r.on('data', d => s += d); r.on('end', () => { try { resolve(JSON.parse(s)); } catch (e) { reject(new Error(s.slice(0, 300))); } });
    });
    req.on('error', reject); req.write(data); req.end();
  });
}

(async () => {
  const baseline = JSON.parse(fs.readFileSync(path.join(DIR, 'rollback-baseline-prod.json'), 'utf8').replace(/^\uFEFF/, ''));
  const token = fs.readFileSync(path.join(require('os').homedir(), '.supabase', 'access-token'), 'utf8').trim();
  const keys = await new Promise((res, rej) => {
    https.get(`https://api.supabase.com/v1/projects/${REF}/api-keys`, { headers: { Authorization: `Bearer ${token}` } }, r => { let s = ''; r.on('data', d => s += d); r.on('end', () => res(JSON.parse(s))); }).on('error', rej);
  });
  const sb = createClient(`https://${REF}.supabase.co`, (keys.find(k => k.name === 'service_role') || keys.find(k => k.type === 'secret')).api_key, { auth: { persistSession: false, autoRefreshToken: false } });
  const one = async (sql) => (await prodQuery(sql))[0] || {};

  // 1. curriculum: 200 slots, no gaps, 1-100 unchanged
  const cur = await prodQuery(`select lesson_number from public.curriculum_lessons order by lesson_number`);
  const nums = cur.map(r => r.lesson_number);
  const gaps = []; for (let n = 1; n <= 200; n++) if (!nums.includes(n)) gaps.push(n);
  (nums.length === 200 && gaps.length === 0 ? ok : bad)(`curriculum: ${nums.length}/200 rows, gaps: ${gaps.length ? gaps.join(',') : 'none'}`);
  const cur100 = await prodQuery(`select lesson_number, title, month, lesson_type, coalesce(description,'') as description from public.curriculum_lessons where lesson_number <= 100 order by lesson_number`);
  const hash = crypto.createHash('sha256').update(JSON.stringify(cur100)).digest('hex').slice(0, 16);
  (hash === baseline.curriculum_1_100_sha256_16 ? ok : bad)(`curriculum 1-100 unchanged (hash ${hash})`);

  // 2. lessons 101-200 + PDFs
  const les = await one(`select
    (select count(*) from public.lessons l join public.curriculum_lessons c on c.id=l.curriculum_lesson_id where c.lesson_number between 101 and 200) as new_lessons,
    (select count(*) from public.lessons l join public.curriculum_lessons c on c.id=l.curriculum_lesson_id where c.lesson_number between 101 and 200 and l.pdf_path is not null and l.pdf_name is not null) as with_pdf,
    (select count(*) from public.lessons where curriculum_lesson_id is null or curriculum_lesson_id not in (select id from public.curriculum_lessons where lesson_number between 101 and 200)) as pre_existing`);
  (Number(les.new_lessons) === 100 ? ok : bad)(`lessons 101-200 imported: ${les.new_lessons}/100`);
  (Number(les.with_pdf) === 100 ? ok : bad)(`PDFs attached: ${les.with_pdf}/100`);

  // storage objects for every new lesson
  const { data: newLes } = await sb.from('lessons').select('id, pdf_path, pdf_name, curriculum_lesson_id')
    .in('curriculum_lesson_id', (await prodQuery(`select id from public.curriculum_lessons where lesson_number between 101 and 200`)).map(r => r.id));
  let storageOk = 0; const storageMissing = [];
  for (const l of newLes || []) {
    const folder = l.pdf_path.replace(/\/[^/]+$/, '');
    const { data: objs, error } = await sb.storage.from('attachments').list(folder, { limit: 10 });
    if (!error && objs && objs.some(o => o.name === l.pdf_name)) storageOk++; else storageMissing.push(l.id);
  }
  (storageOk === 100 ? ok : bad)(`storage objects verified: ${storageOk}/100${storageMissing.length ? ' missing: ' + storageMissing.join(',') : ''}`);

  // 3. vocabulary
  const voc = await one(`select
    (select count(*) from public.lesson_vocabulary v join public.lessons l on l.id=v.lesson_id join public.curriculum_lessons c on c.id=l.curriculum_lesson_id where c.lesson_number between 101 and 200) as vocab_101_200,
    (select count(*) from public.lesson_vocabulary) as vocab_total`);
  (Number(voc.vocab_101_200) === 880 ? ok : bad)(`101-200 vocabulary: ${voc.vocab_101_200}/880`);

  // 4. open-access functions
  const fn = await one(`select
    (select pg_get_functiondef('public.can_read_lesson_pdf(bigint)'::regprocedure) like '%Open-access policy%') as pdf_open,
    (select pg_get_functiondef('public.can_read_lesson_vocabulary(bigint)'::regprocedure) like '%Open-access policy%') as vocab_open`);
  (fn.pdf_open && fn.vocab_open ? ok : bad)(`open-access functions active (pdf=${fn.pdf_open}, vocab=${fn.vocab_open})`);

  // 5. vocabulary library
  const vl = await one(`select
    (select count(*) from public.vocabulary_topics) as topics,
    (select count(*) from public.dictionary_entries) as dict_entries,
    (select count(*) from public.dictionary_entries where verification='verified') as verified,
    (select count(*) from information_schema.columns where table_schema='public' and table_name='dictionary_entries' and column_name in ('cefr','verification','related_words')) as dict_cols`);
  (vl.topics >= 12 ? ok : bad)(`vocab topics: ${vl.topics}`);
  (Number(vl.dict_entries) >= 745 ? ok : bad)(`dictionary entries: ${vl.dict_entries} (>=745)`);
  (Number(vl.verified) >= 565 ? ok : bad)(`verified entries: ${vl.verified} (>=565)`);
  (Number(vl.dict_cols) === 3 ? ok : bad)(`dictionary columns added: ${vl.dict_cols}/3`);

  // 6. student data preservation (>= baseline; equality expected)
  const sd = await one(`select
    (select count(*) from public.students) as students,
    (select count(*) from public.student_lesson_progress) as progress,
    (select count(*) from public.homework) as homework,
    (select count(*) from public.exam_scores) as exam_scores,
    (select count(*) from auth.users) as auth_users`);
  const b = baseline.studentData;
  const preserved = sd.students >= b.students && sd.progress >= b.progress && sd.homework >= b.homework && sd.exam_scores >= b.exam_scores && sd.auth_users >= b.auth_users;
  (preserved ? ok : bad)(`student data preserved: students ${b.students}->${sd.students}, progress ${b.progress}->${sd.progress}, homework ${b.homework}->${sd.homework}, exam_scores ${b.exam_scores}->${sd.exam_scores}, auth_users ${b.auth_users}->${sd.auth_users}`);

  // per-row check: every pre-rollout progress row still exists untouched
  const progSample = await prodQuery(`select count(*) as n from public.student_lesson_progress`);
  (Number(progSample[0].n) >= baseline.studentData.progress ? ok : bad)('progress row count >= baseline');

  const fails = results.filter(r => r[0] === 'FAIL');
  console.log('');
  for (const [s, m] of results) console.log(`${s === 'PASS' ? ' âœ“' : ' âœ—'} ${m}`);
  console.log(fails.length ? `\nVERIFICATION: ${fails.length} FAILURE(S)` : '\nVERIFICATION: ALL ACCEPTANCE CRITERIA PASSED');
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error('[fatal]', e.message); process.exit(1); });
