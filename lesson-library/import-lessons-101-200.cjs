#!/usr/bin/env node
/**
 * Import lessons 101-200 into Dave English Academy.
 *
 * PREREQUISITES (run before --apply):
 *   supabase/migrations/20261130000001_curriculum_lessons_101_200.sql must be
 *   applied Ã¢â‚¬â€ it widens the lesson_number (1..200) and month (1..24) checks
 *   and inserts the 100 curriculum_lessons rows. This script verifies the
 *   pre-state and refuses to run otherwise.
 *
 * Flow (--apply):
 *   1. Load library JSON (lesson101..200.json) -> 100 lessons.
 *   2. Read live DB state for 101-200 (read-only).
 *   3. Verify: migration applied (200-number check exists is NOT readable via
 *      API; instead we verify curriculum rows 101-200 exist Ã¢â‚¬â€ they only can
 *      if the widened check is in place), no lessons rows exist yet.
 *   4. Insert lessons rows (linked via curriculum_lesson_id).
 *   5. Upload 100 PDFs to attachments/lesson-pdfs/{lesson_id}/{pdf_name};
 *      set pdf_path/pdf_name.
 *   6. Insert library vocabulary for all 100 lessons.
 *
 * Lessons 1-100 are never read-modified: only rows with curriculum_lesson_id
 * pointing at numbers >= 101 are touched.
 *
 * WITHOUT --apply: dry-run (no writes, prints the plan).
 */
const fs = require('fs');
const path = require('path');
const os = require('os');
const https = require('https');
const { createClient } = require('@supabase/supabase-js');
const { resolveServiceKey } = require(path.join(__dirname, 'ops-keys.cjs'));

const APPLY = process.argv.includes('--apply');
const RESUME = process.argv.includes('--resume');
const ALLOW_PRODUCTION = process.argv.includes('--allow-production');
// Target selection: --ref <projectRef> is REQUIRED. Production
// (usqzcsoolkbuxyiiawmx) is hard-blocked unless --allow-production is also
// passed Ã¢â‚¬â€ this importer was built for staging rollout.
const PROD_REF = 'usqzcsoolkbuxyiiawmx';
const refIdx = process.argv.indexOf('--ref');
const REF = refIdx !== -1 ? process.argv[refIdx + 1] : null;
if (!REF) { console.error('[fatal] pass --ref <projectRef> (staging: houmgtsywbxtgsccrkpi)'); process.exit(2); }
if (REF === PROD_REF && !ALLOW_PRODUCTION) { console.error('[fatal] refusing production ref without --allow-production'); process.exit(2); }
const URL = `https://${REF}.supabase.co`;
const ROOT = path.resolve(__dirname);
const DATA_DIR = path.join(ROOT, 'data');
const PDF_DIR = path.join(ROOT, 'pdf');

function loadLibrary() {
  const all = [];
  for (const f of fs.readdirSync(DATA_DIR).sort()) {
    const m = f.match(/^lesson(\d+)\.json$/);
    if (!m) continue;
    const n = Number(m[1]);
    if (n < 101) continue;
    const d = JSON.parse(fs.readFileSync(path.join(DATA_DIR, f), 'utf8'));
    all.push(...d.lessons);
  }
  all.sort((a, b) => a.n - b.n);
  return all;
}

function pdfFor(n) {
  const pad = String(n).padStart(3, '0');
  const m = fs.readdirSync(PDF_DIR).find(f => f.startsWith(`Lesson_${pad}_`) && f.endsWith('.pdf'));
  return m ? { absPath: path.join(PDF_DIR, m), name: m } : null;
}

function fetchServiceRole() { return resolveServiceKey(REF).then(r => r.key); }

// PostgREST caps responses at 1000 rows (server max-rows). lesson_vocabulary
// exceeded that once the first import landed (>1000), which silently truncated
// the vocabulary-planning reads below. Read fully via .range() pagination.
async function readVocLessonIds(sb) {
  const all = [];
  const page = 1000;
  for (let from = 0; ; from += page) {
    const { data, error } = await sb.from('lesson_vocabulary').select('lesson_id').range(from, from + page - 1);
    if (error) throw new Error('vocab read: ' + error.message);
    if (!data || data.length === 0) break;
    all.push(...data);
    if (data.length < page) break;
  }
  return all;
}

const scopeTag = REF === PROD_REF ? 'PRODUCTION' : `staging ${REF}`;
console.log(`[target] ${scopeTag}`);

(async () => {
  const lessons = loadLibrary();
  console.log(`[plan] library lessons 101-200: ${lessons.length}`);
  if (lessons.length !== 100) { console.error('[fatal] expected 100 lessons'); process.exit(1); }

  const missingPdfs = lessons.filter(l => !pdfFor(l.n));
  if (missingPdfs.length) { console.error('[fatal] missing PDFs:', missingPdfs.map(l => l.n).join(',')); process.exit(1); }

  const serviceRole = (await resolveServiceKey(REF)).key;
  const sb = createClient(URL, serviceRole, { auth: { persistSession: false, autoRefreshToken: false } });

  // ---- read-only pre-state ----
  const { data: curRows, error: e1 } = await sb.from('curriculum_lessons')
    .select('id, lesson_number, title').gte('lesson_number', 101).lte('lesson_number', 200).order('lesson_number');
  if (e1) { console.error('[fatal] curriculum read:', e1.message); process.exit(1); }

  if (curRows.length < 100) {
    console.error(`[fatal] curriculum rows 101-200: found ${curRows.length}/100.`);
    console.error('        Apply supabase/migrations/20261130000001_curriculum_lessons_101_200.sql first.');
    process.exit(1);
  }
  const titleMismatch = [];
  for (const l of lessons) {
    const cur = curRows.find(r => r.lesson_number === l.n);
    if (cur && cur.title !== l.title) titleMismatch.push(`L${l.n}: DB "${cur.title}" vs library "${l.title}"`);
  }
  if (titleMismatch.length) { console.error('[fatal] title mismatch (re-run gen-migration-101-200.cjs):\n  ' + titleMismatch.join('\n  ')); process.exit(1); }

  const { data: lesRows, error: e2 } = await sb.from('lessons')
    .select('id, curriculum_lesson_id, topic, pdf_path');
  if (e2) { console.error('[fatal] lessons read:', e2.message); process.exit(1); }
  const curIdByNum = new Map(curRows.map(r => [r.lesson_number, r.id]));
  // Key by curriculum_lesson_id (bigint id), NOT by lesson number â€” ids for
  // 101-200 are the sequence values (28..127), unrelated to lesson numbers.
  // Scope guard comes from lookups using curIdByNum (101-200 ids only).
  const lesByCur = new Map(lesRows.filter(r => r.curriculum_lesson_id).map(r => [r.curriculum_lesson_id, r]));

  const existing = lessons.filter(l => lesByCur.has(curIdByNum.get(l.n)));
  console.log(`[plan] curriculum rows 101-200 present: ${curRows.length}/100, titles match: yes`);
  console.log(`[plan] lessons rows already present: ${existing.length} (expected 0 for a clean run)`);
  if (existing.length && !APPLY) console.log('[plan] dry-run: existing rows will be SKIPPED by --apply (never overwritten)');

  const missing = lessons.filter(l => !lesByCur.has(curIdByNum.get(l.n)));
  console.log(`[plan] lessons rows to insert: ${missing.length}`);
  const pdfPathById = new Map(lesRows.map(r => [r.id, r.pdf_path]));
  const needPdf = lessons.filter(l => existing.includes(l) ? !pdfPathById.get(lesByCur.get(curIdByNum.get(l.n)).id) : true);
  console.log(`[plan] PDFs to upload/backfill: ${needPdf.length}`);
  const vocExistingAll = await readVocLessonIds(sb);
  const vocCountMap = new Map();
  for (const v of vocExistingAll) vocCountMap.set(v.lesson_id, (vocCountMap.get(v.lesson_id) || 0) + 1);
  const needVocLessons = lessons.filter(l => {
    const lid = existing.includes(l) ? lesByCur.get(curIdByNum.get(l.n)).id : null;
    return lid ? !vocCountMap.get(lid) : true;
  });
  const needVocCount = needVocLessons.length;
  const vocabTotal = needVocLessons.reduce((s, l) => s + l.vocab.length, 0);
  console.log(`[plan] lessons needing vocabulary: ${needVocCount} (rows to insert: ~${vocabTotal})`);
  console.log('[plan] scope guard: only curriculum numbers 101-200 are touched; lessons 1-100 are never modified.');

  if (!APPLY) { console.log('\n[dry-run] no writes performed. Pass --apply to execute.'); process.exit(0); }

  if (existing.length && !RESUME) {
    console.error('[fatal] some lessons 101-200 already exist Ã¢â‚¬â€ refusing partial re-import.');
    console.error('        Existing: ' + existing.map(l => l.n).join(','));
    console.error('        Pass --resume to backfill ONLY missing PDFs/vocabulary for existing rows.');
    process.exit(1);
  }

  // ---- 1. lessons rows (insert missing only) ----
  const scheduledAt = new Date().toISOString();
  let inserted = 0;
  const lessonIdByNum = new Map();
  for (const l of missing) {
    const { data, error } = await sb.from('lessons').insert({
      topic: l.title,
      level: null,
      group_name: null,
      scheduled_at: scheduledAt,
      curriculum_lesson_id: curIdByNum.get(l.n),
      discussion_enabled: false,
    }).select('id').single();
    if (error) { console.error(`[fatal] insert lessons L${l.n}:`, error.message); process.exit(1); }
    lessonIdByNum.set(l.n, data.id);
    inserted++;
    if (inserted % 25 === 0) console.log(`[ok] lessons rows inserted: ${inserted}/${missing.length}`);
  }
  console.log(`[ok] inserted ${inserted} lessons rows`);
  for (const l of existing) lessonIdByNum.set(l.n, lesByCur.get(curIdByNum.get(l.n)).id);
  if (existing.length) console.log(`[resume] adopted ${existing.length} existing lessons rows (ids mapped, never rewritten)`);

  // ---- 2. PDFs (upload only where pdf_path is missing) ----
  const needPdfApply = lessons.filter(l => !pdfPathById.get(lessonIdByNum.get(l.n)));
  console.log(`[plan] PDFs needing upload/backfill: ${needPdfApply.length}`);
  let up = 0; const upFail = [];
  for (const l of needPdfApply) {
    const lid = lessonIdByNum.get(l.n);
    const pdf = pdfFor(l.n);
    const objName = `lesson-pdfs/${lid}/${pdf.name}`;
    const buf = fs.readFileSync(pdf.absPath);
    const { error: ue } = await sb.storage.from('attachments').upload(objName, buf, { contentType: 'application/pdf', upsert: true });
    if (ue) { upFail.push(`${l.n}:${ue.message}`); continue; }
    const { error: pe } = await sb.from('lessons').update({ pdf_path: objName, pdf_name: pdf.name }).eq('id', lid);
    if (pe) { upFail.push(`${l.n}:pdf-update:${pe.message}`); continue; }
    up++;
    if (up % 25 === 0) console.log(`[ok] PDFs uploaded: ${up}/${needPdfApply.length}`);
  }
  console.log(`[ok] PDFs attached: ${up}/${needPdfApply.length}${upFail.length ? ' | failures: ' + upFail.join('; ') : ''}`);

  // ---- 3. vocabulary (insert only for lessons with zero rows) ----
  let vocExisting;
  try { vocExisting = await readVocLessonIds(sb); }
  catch (e) { console.error('[fatal] vocab read:', e.message); process.exit(1); }
  const vocCount = new Map();
  for (const v of vocExisting) vocCount.set(v.lesson_id, (vocCount.get(v.lesson_id) || 0) + 1);
  const needVoc = lessons.filter(l => !vocCount.get(lessonIdByNum.get(l.n)));
  console.log(`[plan] lessons needing vocabulary: ${needVoc.length}`);
  let voc = 0; const vocFail = [];
  for (const l of needVoc) {
    const lid = lessonIdByNum.get(l.n);
    const rows = l.vocab.map((v, i) => ({
      lesson_id: lid,
      english: v.w,
      uzbek: v.u,
      example: Array.isArray(v.x) && v.x.length ? v.x[0] : null,
      pronunciation: v.p || null,
      display_order: i,
      is_active: true,
    }));
    for (let i = 0; i < rows.length; i += 25) {
      const { error } = await sb.from('lesson_vocabulary').insert(rows.slice(i, i + 25));
      if (error) { vocFail.push(`${l.n}:${error.message}`); break; }
    }
    if (!vocFail.some(f => f.startsWith(`${l.n}:`))) voc += rows.length;
  }
  console.log(`[ok] vocabulary inserted: ${voc}${vocFail.length ? ' | failures: ' + vocFail.join('; ') : ''}`);

  console.log('\n[done] import complete. Run verification next (docs/lessons-101-200-integration-report.md Ã‚Â§verification).');
})().catch(e => { console.error('[fatal]', e); process.exit(1); });
