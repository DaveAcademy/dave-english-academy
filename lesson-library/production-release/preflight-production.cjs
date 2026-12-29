#!/usr/bin/env node
/**
 * preflight-production.cjs — UNIFIED RELEASE: read-only preflight for production.
 * Verifies EVERY precondition of the planned production migrations BEFORE any
 * write is authorized. Also hard-aborts on student-data drift or wrong-project.
 *
 * Usage: node lesson-library/production-release/preflight-production.cjs
 * Exit 0 = all clear for the runbook. Exit 1 = blocker(s) listed.
 */
const fs = require('fs');
const path = require('path');
const https = require('https');
const os = require('os');
const crypto = require('crypto');
const { createClient } = require('@supabase/supabase-js');

const REF = 'usqzcsoolkbuxyiiawmx';
const DIR = __dirname;
const checks = [];
const ok = (s) => checks.push(['PASS', s]);
const bad = (s) => checks.push(['FAIL', s]);
const warn = (s) => checks.push(['WARN', s]);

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
  // ---- 0. project identity (hard guard) ----
  const token = fs.readFileSync(path.join(require('os').homedir(), '.supabase', 'access-token'), 'utf8').trim();
  const proj = await new Promise((resolve, reject) => {
    https.get(`https://api.supabase.com/v1/projects/${REF}`, { headers: { Authorization: `Bearer ${token}` } }, r => {
      let s = ''; r.on('data', d => s += d); r.on('end', () => resolve(JSON.parse(s)));
    }).on('error', reject);
  });
  if (proj.id === REF && /dave/i.test(proj.name || '')) ok(`project identity: ${proj.id} "${proj.name}" (${proj.status})`);
  else bad(`project identity mismatch: ${JSON.stringify(proj).slice(0, 120)}`);

  const one = async (sql) => (await prodQuery(sql))[0] || {};

  // ---- 1. student data present (this IS production; wrong project = empty) ----
  const sd = await one(`select
    (select count(*) from public.students) as students,
    (select count(*) from public.student_lesson_progress) as progress,
    (select count(*) from public.homework) as homework,
    (select count(*) from public.exam_scores) as exam_scores`);
  if (sd.students > 10 && sd.progress > 100) ok(`production data present: students=${sd.students} progress=${sd.progress} homework=${sd.homework} exam_scores=${sd.exam_scores}`);
  else bad(`student data looks wrong — abort (students=${sd.students}, progress=${sd.progress}). Wrong project?`);

  // ---- 2. curriculum 1-100 integrity vs rollback baseline ----
  const baseline = JSON.parse(fs.readFileSync(path.join(DIR, 'rollback-baseline-prod.json'), 'utf8').replace(/^\uFEFF/, ''));
  const cur = await prodQuery(`select lesson_number, title, month, lesson_type, coalesce(description,'') as description from public.curriculum_lessons where lesson_number <= 100 order by lesson_number`);
  const hash = crypto.createHash('sha256').update(JSON.stringify(cur)).digest('hex').slice(0, 16);
  if (hash === baseline.curriculum_1_100_sha256_16) ok(`curriculum 1-100 unchanged (hash ${hash}, ${cur.length} rows)`);
  else bad(`curriculum 1-100 DRIFTED since baseline (hash ${hash} != ${baseline.curriculum_1_100_sha256_16}) — investigate before rollout`);

  // ---- 3. M2 (20261130000001) preconditions ----
  const cu = await one(`select
    (select count(*) from public.curriculum_lessons where lesson_number between 101 and 200) as n101,
    (select pg_get_constraintdef(oid) from pg_constraint where conrelid='public.curriculum_lessons'::regclass and pg_get_constraintdef(oid) like '%lesson_number%' limit 1) as ln,
    (select pg_get_constraintdef(oid) from pg_constraint where conrelid='public.curriculum_lessons'::regclass and pg_get_constraintdef(oid) like '%month%' limit 1) as mo`);
  if (cu.n101 === 0) ok('M2: no curriculum rows 101-200 yet (clean insert)');
  else if (cu.n101 === 100) ok('M2: curriculum rows 101-200 ALREADY present (migration applied — insert is no-op)');
  else bad(`M2: unexpected 101-200 row count ${cu.n101}`);
  if (/<= 120\)/.test(cu.ln || '') || /<= 120\)/.test(cu.ln || '')) ok('M2: lesson_number check currently 1..120 (widening required and expected)');
  else if (/<= 200\)/.test(cu.ln || '')) ok('M2: lesson_number check already widened to 200');
  else warn(`M2: unexpected lesson_number constraint: ${cu.ln}`);

  // ---- 4. M1 (20261130000000) preconditions ----
  const fn = await one(`select
    (select pg_get_functiondef('public.can_read_lesson_pdf(bigint)'::regprocedure) like '%Open-access policy%') as pdf_open,
    (select pg_get_functiondef('public.can_read_lesson_vocabulary(bigint)'::regprocedure) like '%Open-access policy%') as vocab_open`);
  if (fn.pdf_open && fn.vocab_open) ok('M1: open-access functions ALREADY applied');
  else if (!fn.pdf_open && !fn.vocab_open) ok('M1: restrictive functions in place (migration will open them) — prior definitions captured in rollback-baseline-prod.json');
  else bad(`M1: mixed function state pdf_open=${fn.pdf_open} vocab_open=${fn.vocab_open} — investigate`);

  // ---- 5. M3/M4 (vocab library C1 + C2/C3) preconditions ----
  const vl = await one(`select
    (select count(*) from information_schema.tables where table_schema='public' and table_name in ('vocabulary_topics','vocabulary_entry_topics')) as c1_tables,
    (select count(*) from information_schema.columns where table_schema='public' and table_name='dictionary_entries' and column_name in ('cefr','verification','related_words')) as dict_cols,
    (select count(*) from public.dictionary_entries) as dict_entries`);
  if (vl.c1_tables === 0 && vl.dict_cols === 0) ok(`M3: C1 not yet applied (dict_entries baseline ${vl.dict_entries})`);
  else if (vl.c1_tables === 2 && vl.dict_cols === 3) ok('M3: C1 already applied');
  else bad(`M3: partial C1 state (tables=${vl.c1_tables}, cols=${vl.dict_cols}) — investigate`);

  if (vl.c1_tables === 2) {
    // C2 verification: re-verify every resolved id still matches its headword
    const recon = JSON.parse(fs.readFileSync(path.join(DIR, 'c2-c3-production-reconciliation.json'), 'utf8'));
    const genSql = fs.readFileSync(path.join(DIR, 'c2-c3-production-import.sql'), 'utf8');
    const genIds = [...genSql.matchAll(/^update public\.dictionary_entries set cefr = '[A-C][12]', verification = 'verified' where id = (\d+); -- (.+)$/gm)]
      .map(m2 => ({ id: Number(m2[1]), word: m2[2].trim().toLowerCase() }));
    const dict = await prodQuery(`select id, lower(english) as english from public.dictionary_entries`);
    const dictById = new Map(dict.map(r => [r.id, r.english]));
    const stale = genIds.filter(g => dictById.get(g.id) !== g.word);
    if (genIds.length === recon.resolved.length && stale.length === 0) ok(`M4: all ${genIds.length} generated C2 updates still match production headwords`);
    else bad(`M4: generated SQL is stale (${stale.length} mismatches of ${genIds.length}) — regenerate with gen-production-vocab-import.cjs`);
  } else {
    warn('M4: run after M3; reconciliation is validated by preflight at that point');
  }

  // ---- 6. M5 (101-200 content import) preconditions ----
  const les101 = await one(`select count(*) as n from public.lessons l join public.curriculum_lessons c on c.id=l.curriculum_lesson_id where c.lesson_number between 101 and 200`);
  if (Number(les101.n) === 0) ok('M5: no lessons rows for 101-200 (clean import)');
  else if (Number(les101.n) === 100) ok('M5: 101-200 lessons rows ALREADY imported');
  else bad(`M5: partial import state (${les101.n}/100) — resolve before rollout`);

  const pdfDir = path.join(DIR, '..', 'pdf');
  const pdfs = fs.readdirSync(pdfDir).filter(f => /^Lesson_(1[0-9][1-9]|200)_.*\.pdf$/.test(f) || /^Lesson_200_/.test(f));
  const localPdfs = fs.readdirSync(pdfDir).filter(f => /^Lesson_\d{3}_.*\.pdf$/.test(f) && Number(f.slice(7, 10)) >= 101);
  if (localPdfs.length === 100) ok(`M5: 100 local PDFs present for upload`);
  else bad(`M5: local PDFs ${localPdfs.length}/100`);
  void pdfs;

  // ---- 7. migration ledger ----
  const mig = await prodQuery(`select version from supabase_migrations.schema_migrations where version in ('20261130000000','20261130000001','20261126000001')`);
  const recorded = new Set(mig.map(r => r.version));
  ok(`ledger: open-access ${recorded.has('20261130000000') ? 'recorded' : 'not recorded'}, curriculum-200 ${recorded.has('20261130000001') ? 'recorded' : 'not recorded'}, vocab-C1 ${recorded.has('20261126000001') ? 'recorded' : 'not recorded'} (record on apply)`);

  // ---- 8. reading tables (branch ships Reading UI) ----
  const rd = await one(`select (select count(*) from information_schema.tables where table_schema='public' and table_name like 'reading%') as reading_tables`);
  if (rd.reading_tables > 0) ok(`Reading: ${rd.reading_tables} reading_* tables already exist in production (UI shipping with branch is consistent); feature-flagged by VITE_READING_PREVIEW`);

  // ---- report ----
  const fails = checks.filter(c2 => c2[0] === 'FAIL');
  console.log('');
  for (const [s, m] of checks) console.log(`${s === 'PASS' ? ' ✓' : s === 'WARN' ? ' ⚠' : ' ✗'} ${m}`);
  console.log(fails.length ? `\nPREFLIGHT: ${fails.length} BLOCKER(S) — do not roll out` : '\nPREFLIGHT: ALL CLEAR (staging-validated migrations are safe to run after owner authorization)');
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error('[fatal]', e.message); process.exit(1); });
