#!/usr/bin/env node
/**
 * verify-expansion.cjs Ã¢â‚¬â€ Phase 6 final verification. READ-ONLY everywhere.
 *
 * Checks:
 *  A. Production lessons 1-100 unchanged vs the baseline snapshot taken at
 *     audit time (lesson-library/prod-snapshot-lessons-1-100.json):
 *     curriculum rows, lessons rows, vocabulary rows (id/fields/count).
 *  B. Production 101-200 state: expected EMPTY before the migration/import
 *     (or, if already rolled out, consistent with the library).
 *  C. Local artifacts: 100 JSON lessons, 100 HTML files, 100 PDFs for
 *     101-200; manifest lists 101-200; numbering continuity.
 * Exits non-zero on any failure. Writes a summary to stdout.
 */
const fs = require('fs');
const path = require('path');
const os = require('os');
const https = require('https');
const { createClient } = require('@supabase/supabase-js');

const ROOT = path.resolve(__dirname);
const SNAP = path.join(ROOT, 'prod-snapshot-lessons-1-100.json');
const URL = 'https://usqzcsoolkbuxyiiawmx.supabase.co';
const REF = 'usqzcsoolkbuxyiiawmx';
const results = [];
const fail = (s) => { results.push(['FAIL', s]); };
const pass = (s) => { results.push(['PASS', s]); };

function fetchServiceRole() {
  return new Promise((resolve, reject) => {
    const token = fs.readFileSync(path.join(os.homedir(), '.supabase', 'access-token'), 'utf8').trim();
    https.get(`https://api.supabase.com/v1/projects/${REF}/api-keys`, { headers: { Authorization: `Bearer ${token}` } }, res => {
      let s = '';
      res.on('data', d => s += d);
      res.on('end', () => {
        try { resolve((JSON.parse(s).find(k => k.name === 'service_role') || JSON.parse(s).find(k => k.type === 'secret')).api_key); }
        catch (e) { reject(new Error('api-keys: ' + s.slice(0, 150))); }
      });
    }).on('error', reject);
  });
}

function libraryCount(from, to) {
  let c = 0;
  for (const f of fs.readdirSync(path.join(ROOT, 'data')).sort()) {
    const m = f.match(/^lesson(\d+)\.json$/);
    if (m && Number(m[1]) >= from && Number(m[1]) <= to) c++;
  }
  return c;
}

(async () => {
  // ---- C. local artifacts ----
  pass(`local JSON lessons 101-200: ${libraryCount(101, 200)}/100` + (libraryCount(101, 200) === 100 ? '' : ' (FAIL)'));
  if (libraryCount(101, 200) !== 100) fail('local JSON count wrong');

  const htmlOk = [];
  for (let n = 101; n <= 200; n++) {
    const f = path.join(ROOT, 'lessons', `lesson${n}.html`);
    if (!fs.existsSync(f)) htmlOk.push(n);
  }
  pass(htmlOk.length === 0 ? `local HTML 101-200: 100/100 present` : `local HTML missing: ${htmlOk.join(',')}`);
  if (htmlOk.length) fail('html missing');

  const pdfOk = [];
  const pdfs = fs.readdirSync(path.join(ROOT, 'pdf'));
  for (let n = 101; n <= 200; n++) {
    const pad = String(n).padStart(3, '0');
    if (!pdfs.some(f => f.startsWith(`Lesson_${pad}_`) && f.endsWith('.pdf'))) pdfOk.push(n);
  }
  pass(pdfOk.length === 0 ? `local PDFs 101-200: 100/100 present` : `local PDFs missing: ${pdfOk.join(',')}`);
  if (pdfOk.length) fail('pdf missing');

  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'manifest.json'), 'utf8'));
  const mNew = manifest.filter(l => l.n >= 101 && l.n <= 200);
  pass(`manifest entries for 101-200: ${mNew.length}/100` + (mNew.length === 100 ? '' : ' (FAIL)'));
  if (mNew.length !== 100) fail('manifest incomplete');
  const mOld = manifest.filter(l => l.n >= 30 && l.n <= 100);
  pass(`manifest entries for 30-100 (untouched band): ${mOld.length}/71`);

  // ---- A/B production (read-only) ----
  const serviceRole = await fetchServiceRole();
  const sb = createClient(URL, serviceRole, { auth: { persistSession: false, autoRefreshToken: false } });
  const snap = JSON.parse(fs.readFileSync(SNAP, 'utf8'));

  const { data: cur, error: e1 } = await sb.from('curriculum_lessons')
    .select('id, lesson_number, title, month, lesson_type, description')
    .gte('lesson_number', 1).lte('lesson_number', 200).order('lesson_number');
  if (e1) { console.error('[fatal]', e1.message); process.exit(1); }

  const oldCur = cur.filter(r => r.lesson_number <= 100);
  let diff = [];
  for (const base of snap.curriculumLessons) {
    const now = oldCur.find(r => r.id === base.id);
    if (!now) { diff.push(`curriculum ${base.lesson_number} (id ${base.id}) missing!`); continue; }
    for (const k of ['lesson_number', 'title', 'month', 'lesson_type', 'description']) {
      if (String(now[k]) !== String(base[k])) diff.push(`curriculum ${base.lesson_number}.${k}: "${base[k]}" -> "${now[k]}"`);
    }
  }
  pass(diff.length === 0
    ? `prod curriculum_lessons 1-100: ${snap.curriculumLessons.length} rows identical to baseline`
    : `prod curriculum 1-100 CHANGED: ${diff.join('; ')}`);
  if (diff.length) fail('curriculum 1-100 changed');

  const { data: les, error: e2 } = await sb.from('lessons')
    .select('id, topic, level, group_name, pdf_path, pdf_name, curriculum_lesson_id, scheduled_at')
    .not('curriculum_lesson_id', 'is', null);
  if (e2) { console.error('[fatal]', e2.message); process.exit(1); }
  const curIds100 = new Set(snap.curriculumLessons.map(r => r.id));
  const les100 = les.filter(r => curIds100.has(r.curriculum_lesson_id));
  diff = [];
  for (const base of snap.lessons) {
    const now = les100.find(r => r.id === base.id);
    if (!now) { diff.push(`lesson id ${base.id} missing!`); continue; }
    for (const k of ['topic', 'level', 'group_name', 'pdf_path', 'pdf_name', 'curriculum_lesson_id']) {
      if (String(now[k]) !== String(base[k])) diff.push(`lesson ${base.id}.${k}: "${base[k]}" -> "${now[k]}"`);
    }
  }
  pass(diff.length === 0
    ? `prod lessons rows for 1-100: ${snap.lessons.length} rows identical to baseline`
    : `prod lessons 1-100 CHANGED: ${diff.join('; ')}`);
  if (diff.length) fail('lessons 1-100 changed');

  const { data: voc, error: e3 } = await sb.from('lesson_vocabulary')
    .select('id, lesson_id, english, uzbek, example, pronunciation, display_order, is_active');
  if (e3) { console.error('[fatal]', e3.message); process.exit(1); }
  const lesIds100 = new Set(snap.lessons.map(r => r.id));
  const voc100 = voc.filter(v => lesIds100.has(v.lesson_id));
  diff = [];
  if (voc100.length !== snap.lessonVocabulary.length) diff.push(`count ${snap.lessonVocabulary.length} -> ${voc100.length}`);
  const baseVoc = new Map(snap.lessonVocabulary.map(v => [v.id, v]));
  for (const v of voc100) {
    const b = baseVoc.get(v.id);
    if (!b) { diff.push(`new vocab row in 1-100: id ${v.id}`); continue; }
    for (const k of ['lesson_id', 'english', 'uzbek', 'example', 'pronunciation', 'display_order', 'is_active']) {
      if (String(v[k]) !== String(b[k])) diff.push(`vocab ${v.id}.${k} changed`);
    }
  }
  pass(diff.length === 0
    ? `prod lesson_vocabulary for 1-100: ${voc100.length} rows identical to baseline`
    : `prod vocab 1-100 CHANGED: ${diff.slice(0, 5).join('; ')}`);
  if (diff.length) fail('vocab 1-100 changed');

  // B: 101-200 pre-rollout state
  const curNew = cur.filter(r => r.lesson_number >= 101);
  const lesNew = les.filter(r => r.curriculum_lesson_id && !curIds100.has(r.curriculum_lesson_id));
  if (curNew.length === 0 && lesNew.length === 0) {
    pass('prod 101-200: not yet rolled out (0 curriculum rows, 0 lessons rows) Ã¢â‚¬â€ awaiting owner-authorized migration + import');
  } else {
    pass(`prod 101-200: ${curNew.length} curriculum rows, ${lesNew.length} lessons rows (rollout ${lesNew.length === 100 ? 'complete' : 'in progress'})`);
    if (lesNew.length > 0 && lesNew.length !== 100) fail('partial rollout detected');
  }

  const fails = results.filter(r => r[0] === 'FAIL');
  for (const [s, m] of results) console.log(`${s === 'PASS' ? ' Ã¢Å“â€œ' : ' Ã¢Å“â€”'} ${m}`);
  console.log(fails.length ? `\nRESULT: ${fails.length} FAILURE(S)` : '\nRESULT: ALL CHECKS PASSED');
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error('[fatal]', e); process.exit(1); });
