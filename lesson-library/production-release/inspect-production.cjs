// inspect-production.cjs â€” UNIFIED RELEASE Phase 2: read-only production inspection.
// SELECT-only. No writes of any kind. Target: production usqzcsoolkbuxyiiawmx.
const fs = require('fs');
const path = require('path');
const os = require('os');
const https = require('https');
const { createClient } = require('@supabase/supabase-js');

const REF = 'usqzcsoolkbuxyiiawmx';
const OUT = path.join(__dirname, 'prod-schema-snapshot.json');

function apiGet(p) {
  return new Promise((res, rej) => {
    https.get(`https://api.supabase.com/v1${p}`, { headers: { Authorization: `Bearer ${fs.readFileSync(path.join(require('os').homedir(), '.supabase', 'access-token'), 'utf8').trim()}` } }, r => {
      let s = ''; r.on('data', d => s += d); r.on('end', () => { try { res(JSON.parse(s)); } catch (e) { rej(new Error(s.slice(0, 200))); } });
    }).on('error', rej);
  });
}

(async () => {
  const token = fs.readFileSync(path.join(require('os').homedir(), '.supabase', 'access-token'), 'utf8').trim();
  const keys = await apiGet(`/projects/${REF}/api-keys`);
  const sr = (keys.find(k => k.name === 'service_role') || keys.find(k => k.type === 'secret')).api_key;
  const sb = createClient(`https://${REF}.supabase.co`, sr, { auth: { persistSession: false, autoRefreshToken: false } });

  const out = { generatedAt: new Date().toISOString(), project: REF, sections: {} };
  const S = out.sections;

  // 1. curriculum + lessons + vocabulary
  const q = async (name, sql) => { const { data, error } = await sb.rpc('', {}).catch(() => ({})); void name; void sql; void data; void error; };
  void q;

  const sqlSections = {
    curriculum: `select
      (select count(*) from public.curriculum_lessons) as total,
      (select count(*) from public.curriculum_lessons where lesson_number between 1 and 100) as n_1_100,
      (select count(*) from public.curriculum_lessons where lesson_number between 101 and 200) as n_101_200,
      (select coalesce(max(lesson_number),0) from public.curriculum_lessons) as max_num,
      (select pg_get_constraintdef(oid) from pg_constraint where conrelid='public.curriculum_lessons'::regclass and pg_get_constraintdef(oid) like '%lesson_number%' limit 1) as ln_check,
      (select pg_get_constraintdef(oid) from pg_constraint where conrelid='public.curriculum_lessons'::regclass and pg_get_constraintdef(oid) like '%month%' limit 1) as month_check`,
    lessonsVocab: `select
      (select count(*) from public.lessons) as lessons_total,
      (select count(*) from public.lessons where curriculum_lesson_id is not null) as lessons_linked,
      (select count(*) from public.lesson_vocabulary) as vocab_total,
      (select count(*) from public.lesson_vocabulary v join public.lessons l on l.id=v.lesson_id join public.curriculum_lessons c on c.id=l.curriculum_lesson_id where c.lesson_number between 101 and 200) as vocab_101_200`,
    studentData: `select
      (select count(*) from public.students) as students,
      (select count(*) from public.student_lesson_progress) as progress,
      (select count(*) from public.homework) as homework,
      (select count(*) from public.homework_status) as homework_status,
      (select count(*) from public.exams) as exams,
      (select count(*) from public.exam_scores) as exam_scores,
      (select count(*) from public.point_transactions) as points,
      (select count(*) from public.game_sessions) as game_sessions`,
    functions: `select
      (select pg_get_functiondef('public.can_read_lesson_pdf(bigint)'::regprocedure) like '%Open-access policy%') as open_access_pdf,
      (select pg_get_functiondef('public.can_read_lesson_vocabulary(bigint)'::regprocedure) like '%Open-access policy%') as open_access_vocab,
      (select count(*) from pg_proc where proname='can_read_lesson_pdf') as fn_exists`,
    vocabLibrary: `select
      (select count(*) from information_schema.tables where table_schema='public' and table_name in ('vocabulary_topics','vocabulary_entry_topics')) as c1_tables,
      (select count(*) from information_schema.columns where table_schema='public' and table_name='dictionary_entries' and column_name in ('cefr','verification')) as dict_cols,
      (select count(*) from public.dictionary_entries) as dict_entries`,
    appSettings: `select (select count(*) from information_schema.tables where table_schema='public' and table_name='app_settings') as app_settings_exists`,
  };

  for (const [name, sql] of Object.entries(sqlSections)) {
    const { data, error } = await sb.rpc('', {}).then(() => ({})).catch(() => ({})); void data; void error;
    // PostgREST can't run raw SQL; use the management API query endpoint instead.
    const res = await new Promise((resolve, reject) => {
      const data2 = JSON.stringify({ query: sql });
      const req = https.request({ hostname: 'api.supabase.com', path: `/v1/projects/${REF}/database/query`, method: 'POST', headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(data2) } }, r => {
        let s = ''; r.on('data', d => s += d); r.on('end', () => { try { resolve(JSON.parse(s)); } catch (e) { reject(new Error(s.slice(0, 300))); } });
      });
      req.on('error', reject); req.write(data2); req.end();
    });
    S[name] = res[0] || res;
    console.log(name + ': ' + JSON.stringify(res[0] || res));
  }

  // 2. migrations ledger tail
  const mig = await new Promise((resolve, reject) => {
    const data2 = JSON.stringify({ query: `select version, name from supabase_migrations.schema_migrations order by version desc limit 5` });
    const req = https.request({ hostname: 'api.supabase.com', path: `/v1/projects/${REF}/database/query`, method: 'POST', headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(data2) } }, r => {
      let s = ''; r.on('data', d => s += d); r.on('end', () => { try { resolve(JSON.parse(s)); } catch (e) { reject(new Error(s.slice(0, 300))); } });
    });
    req.on('error', reject); req.write(data2); req.end();
  });
  S.migrationsTail = mig;
  console.log('migrations tail:', JSON.stringify(mig));

  // 3. dictionary_entries sample for C2 reconciliation spot-check
  const spot = await new Promise((resolve, reject) => {
    const data2 = JSON.stringify({ query: `select id, lower(english) as english from public.dictionary_entries where id in (2,291,296,299,355) order by id` });
    const req = https.request({ hostname: 'api.supabase.com', path: `/v1/projects/${REF}/database/query`, method: 'POST', headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(data2) } }, r => {
      let s = ''; r.on('data', d => s += d); r.on('end', () => { try { resolve(JSON.parse(s)); } catch (e) { reject(new Error(s.slice(0, 300))); } });
    });
    req.on('error', reject); req.write(data2); req.end();
  });
  S.dictSpotCheck = spot;
  console.log('dict spot check (expect 2=family, 296=child, 299=aunt, 355=meet):', JSON.stringify(spot));

  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(out, null, 1));
  console.log('[ok] snapshot written:', OUT);
})().catch(e => { console.error('[fatal]', e.message); process.exit(1); });
