// capture-rollback-baseline.cjs — READ-ONLY production capture for rollback.
// Stores the exact current definitions of the two lesson-access functions so a
// rollback can restore them verbatim, plus a checksum of curriculum 1-100 rows.
const fs = require('fs');
const path = require('path');
const https = require('https');
const os = require('os');

const REF = 'usqzcsoolkbuxyiiawmx';
const OUT = path.join(__dirname, 'rollback-baseline-prod.json');
const crypto = require('crypto');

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
  const fns = await prodQuery(`select p.proname, pg_get_functiondef(p.oid) as def
    from pg_proc p where p.proname in ('can_read_lesson_pdf','can_read_lesson_vocabulary') order by p.proname`);
  const cur = await prodQuery(`select lesson_number, title, month, lesson_type, coalesce(description,'') as description
    from public.curriculum_lessons where lesson_number <= 100 order by lesson_number`);
  const curHash = crypto.createHash('sha256').update(JSON.stringify(cur)).digest('hex').slice(0, 16);
  const les = await prodQuery(`select count(*) as n from public.lessons`);
  const voc = await prodQuery(`select count(*) as n from public.lesson_vocabulary`);
  const sd = await prodQuery(`select
    (select count(*) from public.students) as students,
    (select count(*) from public.student_lesson_progress) as progress,
    (select count(*) from public.homework) as homework,
    (select count(*) from public.homework_status) as homework_status,
    (select count(*) from public.exams) as exams,
    (select count(*) from public.exam_scores) as exam_scores,
    (select count(*) from public.point_transactions) as points,
    (select count(*) from public.game_sessions) as game_sessions,
    (select count(*) from auth.users) as auth_users`);

  const baseline = {
    capturedAt: new Date().toISOString(),
    project: REF,
    functionDefinitions: fns,
    curriculum_1_100: cur,
    curriculum_1_100_sha256_16: curHash,
    lessons_count: les[0].n,
    lesson_vocabulary_count: voc[0].n,
    studentData: sd[0],
  };
  fs.writeFileSync(OUT, JSON.stringify(baseline, null, 1));
  console.log('[ok] rollback baseline captured:', OUT);
  console.log('functions captured:', fns.map(f => f.proname).join(', '), '| curriculum 1-100 hash:', curHash, '| lessons:', les[0].n, '| vocab:', voc[0].n);
  console.log('student data:', JSON.stringify(sd[0]));
})().catch(e => { console.error('[fatal]', e.message); process.exit(1); });
