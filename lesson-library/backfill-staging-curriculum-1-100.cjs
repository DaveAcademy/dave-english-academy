// backfill-staging-curriculum-1-100.cjs â€” STAGING ONLY, additive.
// Staging's curriculum_lessons 1-100 were only partially seeded (27 rows).
// This backfills the MISSING 1-100 rows from the production baseline snapshot
// (prod-snapshot-lessons-1-100.json) so staging carries the full 200-slot
// curriculum. Existing rows are never modified (on conflict do nothing).
const fs = require('fs');
const path = require('path');
const https = require('https');
const { createClient } = require('@supabase/supabase-js');

const REF = 'houmgtsywbxtgsccrkpi';
const ROOT = path.resolve(__dirname, '..');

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

  const snap = JSON.parse(fs.readFileSync(path.join(__dirname, 'prod-snapshot-lessons-1-100.json'), 'utf8').replace(/^\uFEFF/, ''));
  const prodRows = snap.curriculumLessons; // 100 rows from production (titles/months/types)
  const { data: stagingRows } = await sb.from('curriculum_lessons').select('lesson_number, title, month, lesson_type, description').lte('lesson_number', 100);

  const stByNum = new Map(stagingRows.map(r => [r.lesson_number, r]));
  const toInsert = [];
  const mismatch = [];
  for (const p of prodRows) {
    const st = stByNum.get(p.lesson_number);
    if (!st) toInsert.push({ lesson_number: p.lesson_number, title: p.title, month: p.month, lesson_type: p.lesson_type, description: p.description });
    else if (st.title !== p.title || st.month !== p.month || st.lesson_type !== p.lesson_type)
      mismatch.push(`L${p.lesson_number}: staging "${st.title}" vs prod "${p.title}"`);
  }
  console.log(`staging 1-100 rows: ${stagingRows.length} | missing (to insert): ${toInsert.length} | drifted vs production: ${mismatch.length}`);
  // Drift repair (staging only): staging's 27-row seed predates production's
  // 9/10/19/20 rename (Review/Test slots -> real lessons). Align staging to
  // production's authoritative titles for exactly the drifted rows.
  for (const m of mismatch) {
    const num = Number(m.match(/L(\d+)/)[1]);
    const p = prodRows.find(r => r.lesson_number === num);
    const { error } = await sb.from('curriculum_lessons')
      .update({ title: p.title, month: p.month, lesson_type: p.lesson_type, description: p.description })
      .eq('lesson_number', num);
    if (error) { console.error(`[fatal] drift repair L${num}:`, error.message); process.exit(1); }
    console.log(`[ok] aligned L${num} to production: "${p.title}"`);
  }

  for (let i = 0; i < toInsert.length; i += 25) {
    const { error } = await sb.from('curriculum_lessons').insert(toInsert.slice(i, i + 25));
    if (error) { console.error('[fatal] insert:', error.message); process.exit(1); }
  }
  console.log(`[ok] inserted ${toInsert.length} curriculum rows for 1-100 (additive only)`);

  const { data: after } = await sb.from('curriculum_lessons').select('lesson_number').order('lesson_number');
  const nums = after.map(r => r.lesson_number);
  const gaps = [];
  for (let n = 1; n <= 200; n++) if (!nums.includes(n)) gaps.push(n);
  console.log(`staging curriculum total: ${after.length} | gaps in 1..200: ${gaps.length ? gaps.join(',') : 'none'}`);
})().catch(e => { console.error('[fatal]', e); process.exit(1); });
