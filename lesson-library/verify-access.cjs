// verify-access.cjs — Phase 4: student-facing access verification on STAGING.
// Logs in with staging test students (GoTrue), then:
//   1. RPC can_read_lesson_pdf() for ALL lessons 1-200  -> expect true for every id
//   2. Storage download of sampled PDFs (1-100 and 101-200) -> expect %PDF bytes
//   3. Reports each student's academy level (from students table via their JWT session)
// READ-ONLY: no DB writes.
const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');

const ROOT = path.resolve(__dirname, '..');
const envText = fs.readFileSync(path.join(ROOT, '.env.phase4.local'), 'utf8').replace(/^\uFEFF/, '');
const env = {};
for (const line of envText.split(/\r?\n/)) {
  const m = line.match(/^([A-Z_]+)=(.*)$/);
  if (m) env[m[1]] = m[2].replace(/^"|"$/g, '');
}
const URL = env.VITE_SUPABASE_URL;
const ANON = env.VITE_SUPABASE_ANON_KEY;
if (!URL || !ANON) { console.error('[fatal] staging env missing'); process.exit(1); }

const creds = JSON.parse(fs.readFileSync(path.join(ROOT, 'phase4-test-credentials.local.json'), 'utf8').replace(/^\uFEFF/, ''));
const credPath = path.join(ROOT, 'level-test-credentials.local.json');
const levelUsers = fs.existsSync(credPath)
  ? JSON.parse(fs.readFileSync(credPath, 'utf8').replace(/^\uFEFF/, '')).users
  : [];
const students = [...creds.users.filter(u => u.role === 'student'), ...levelUsers.map(u => ({ email: u.email, password: u.password }))];

(async () => {
  let overallFail = 0;
  for (const s of students) {
    const sb = createClient(URL, ANON, { auth: { persistSession: false, autoRefreshToken: false } });
    const { data: sess, error: eL } = await sb.auth.signInWithPassword({ email: s.email, password: s.password });
    if (eL) { console.error(`[FAIL] login ${s.email}: ${eL.message}`); overallFail++; continue; }
    const uid = sess.user.id;

    // which students row / level is this account?
    const { data: stu } = await sb.from('students').select('id, level').eq('profile_id', uid).maybeSingle();
    const level = stu ? stu.level : 'no-students-row';

    const { data: cur, error: e0 } = await sb.from('curriculum_lessons').select('id, lesson_number').order('lesson_number');
    if (e0) { console.error(`[FAIL] ${s.email} curriculum read: ${e0.message}`); overallFail++; continue; }
    console.log(`[${s.email}] curriculum lessons visible: ${cur.length} (1..${cur[cur.length - 1].lesson_number})`);

    // 1. can_read_lesson_pdf for ALL lessons
    const { data: les } = await sb.from('lessons').select('id, curriculum_lesson_id, pdf_path').not('curriculum_lesson_id', 'is', null);
    const numById = new Map(cur.map(r => [r.id, r.lesson_number]));
    const readable = les.filter(l => numById.has(l.curriculum_lesson_id));
    let denied = [];
    const CHUNK = 12;
    for (let i = 0; i < readable.length; i += CHUNK) {
      const chunk = readable.slice(i, i + CHUNK);
      const results = await Promise.all(chunk.map(l => sb.rpc('can_read_lesson_pdf', { p_lesson_id: l.id })));
      results.forEach((r, j) => { if (r.error || r.data !== true) denied.push(numById.get(chunk[j].curriculum_lesson_id)); });
    }
    console.log(`[${s.email}] level=${level} lessons=${readable.length} (1..${Math.max(...readable.map(l => numById.get(l.curriculum_lesson_id)))}) can_read_lesson_pdf denied: ${denied.length ? denied.join(',') : 'none'}`);
    if (denied.length) overallFail++;

    // 2. PDF downloads: first lesson, middle of 1-100, and three from 101-200
    const sampleNums = [1, 50, 100, 120, 160, 200];
    for (const n of sampleNums) {
      const row = readable.find(l => numById.get(l.curriculum_lesson_id) === n);
      if (!row || !row.pdf_path) { console.log(`  PDF L${n}: no row/pdf (skip)`); continue; }
      const { data: blob, error: eD } = await sb.storage.from('attachments').download(row.pdf_path);
      if (eD || !blob) { console.log(`  PDF L${n}: DOWNLOAD FAIL ${eD ? eD.message : 'empty'}`); overallFail++; continue; }
      const buf = Buffer.from(await blob.arrayBuffer());
      const isPdf = buf.slice(0, 5).toString() === '%PDF-';
      console.log(`  PDF L${n}: ${isPdf ? 'OK' : 'BAD'} (${buf.length} bytes)`);
      if (!isPdf) overallFail++;
    }
    await sb.auth.signOut();
  }
  console.log(overallFail ? `\nRESULT: ${overallFail} FAILURE(S)` : '\nRESULT: ACCESS VERIFICATION PASSED');
  process.exit(overallFail ? 1 : 0);
})().catch(e => { console.error('[fatal]', e); process.exit(1); });
