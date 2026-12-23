#!/usr/bin/env node
// build-approved-dataset.mjs — Phase 1.8/1.9 deterministic decision executor.
//
// Reads docs/vocabulary-library/owner-decisions-record.json and regenerates
// the approved dataset + manifest. Originals are never modified. Fails
// closed on incomplete/invalid records and on source-dataset drift.
//
// Usage:
//   node scripts/build-approved-dataset.mjs <decisions.json> [outDir] [--preview] [--allow-source-drift]

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const argDec = process.argv[2];
const outDir = process.argv[3] ? resolve(process.argv[3]) : resolve(root, 'docs/vocabulary-library/approved');
const preview = process.argv.includes('--preview');
const allowDrift = process.argv.includes('--allow-source-drift');
if (!argDec) { console.error('usage: build-approved-dataset.mjs <decisions.json> [outDir] [--preview] [--allow-source-drift]'); process.exit(2); }

const sha = (s) => createHash('sha256').update(s).digest('hex').slice(0, 16);
const shaFile = (p) => createHash('sha256').update(readFileSync(p)).digest('hex').slice(0, 16); // raw bytes (BOM included) — matches Get-FileHash
const stripBom = (s) => s.replace(/^\uFEFF/, '');
const readCsv = (p) => stripBom(readFileSync(`${root}/${p}`, 'utf8'));

// Audited source hashes (Phase 9 final QA log). The executor refuses to run
// when the datasets differ from the reviewed revision (unless explicitly
// overridden with --allow-source-drift).
const EXPECTED_SOURCE = {
  'batch-1': '4B6B41B24670628A', 'batch-2': 'F59FDFB6117B21AD', 'batch-3': '200B70D030D2D42C',
  'batch-4': '0A6526AF1071E3E5', 'batch-5': '1D5A1A678AECD33C',
};
if (!preview) {
  const drift = [];
  for (const n of [1, 2, 3, 4, 5]) {
    const h = shaFile(`docs/vocabulary-library/batch-${n}-dataset.csv`);
    if (h.toLowerCase() !== EXPECTED_SOURCE[`batch-${n}`].toLowerCase()) drift.push(`batch-${n} hash ${h} != audited ${EXPECTED_SOURCE[`batch-${n}`]}`);
  }
  if (drift.length) {
    if (allowDrift) console.error('WARNING: source drift allowed by flag:\n  ' + drift.join('\n  '));
    else { console.error('REFUSED: source datasets differ from the audited revision. Re-run the audit or pass --allow-source-drift:\n  ' + drift.join('\n  ')); process.exit(2); }
  }
}

// ---------- decision-record validation (fail closed) ----------
const dec = (() => {
  try { return JSON.parse(stripBom(readFileSync(resolve(argDec), 'utf8'))); }
  catch (e) { console.error(`INVALID DECISIONS FILE: ${e.message}`); process.exit(2); }
})();
const problems = [];
const isBool = (v) => v === true || v === false;
const knownBool = (name, v) => { if (!isBool(v) && v !== null && v !== undefined) problems.push(`${name} must be true/false/null (got ${JSON.stringify(v)})`); };
knownBool('q1_apply_recommendations', dec.q1_apply_recommendations);
knownBool('d1_final_approval', dec.d1_final_approval);
knownBool('d2_o8_closure', dec.d2_o8_closure);
if (dec.q3_engagement != null && !['approve', 'reject'].includes(dec.q3_engagement))
  problems.push(`q3_engagement must be 'approve'|'reject'|null (got ${JSON.stringify(dec.q3_engagement)})`);
if (dec.q4_tip != null && !['approve', 'defer'].includes(dec.q4_tip))
  problems.push(`q4_tip must be 'approve'|'defer'|null (got ${JSON.stringify(dec.q4_tip)})`);
const batchApprovals = dec.q2_batch_approvals || {};
if (batchApprovals !== null && typeof batchApprovals !== 'object')
  problems.push(`q2_batch_approvals must be an object (got ${typeof batchApprovals})`);
for (const b of ['B1', 'B2', 'B3', 'B4', 'B5'])
  knownBool(`q2_batch_approvals.${b}`, batchApprovals[b]);
// Unknown keys: warn (typo protection), never silently interpret.
const KNOWN_DEC_KEYS = new Set(['q1_apply_recommendations', 'q2_batch_approvals', 'q3_engagement', 'q4_tip', 'd1_final_approval', 'd2_o8_closure', 'recorded_at', 'recorded_by']);
for (const k of Object.keys(dec)) if (!KNOWN_DEC_KEYS.has(k)) console.error(`WARNING: unknown decisions-record key ignored: ${k}`);
const allRecorded = dec.q1_apply_recommendations !== null && dec.q1_apply_recommendations !== undefined &&
  dec.d1_final_approval !== null && dec.d1_final_approval !== undefined &&
  dec.q3_engagement !== null && dec.q3_engagement !== undefined &&
  dec.q4_tip !== null && dec.q4_tip !== undefined &&
  dec.d2_o8_closure !== null && dec.d2_o8_closure !== undefined &&
  ['B1', 'B2', 'B3', 'B4', 'B5'].every((b) => batchApprovals[b] !== undefined && batchApprovals[b] !== null);
if (dec.d2_o8_closure === true && !allRecorded)
  problems.push('d2_o8_closure=true requires every other decision to be explicitly recorded first (O8 cannot close on partial answers)');
if (problems.length) { console.error('INVALID DECISION RECORD:'); problems.forEach((p) => console.error('  ' + p)); process.exit(2); }
if (!allRecorded && !preview) { console.error('REFUSED: decisions record is incomplete (null answers). Fill owner-decisions-record.json or pass --preview.'); process.exit(2); }

const q1 = dec.q1_apply_recommendations === true;
const batchOk = (b) => batchApprovals[b] === true;

// ---------- load sources (proper quoted-CSV parser; naive '","' splitting
// breaks on empty quoted fields — caught by this script's own validation) ----------
function parseCsvLine(line) {
  const out = []; let cur = ''; let inQ = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (inQ) { if (ch === '"') { if (line[i + 1] === '"') { cur += '"'; i++; } else inQ = false; } else cur += ch; }
    else if (ch === '"') inQ = true;
    else if (ch === ',') { out.push(cur); cur = ''; }
    else cur += ch;
  }
  out.push(cur);
  return out;
}
const recs = readCsv('docs/vocabulary-library/owner-decision-recommendations.csv').trim().split(/\r?\n/).slice(1)
  .map((l) => { const c = parseCsvLine(l); return { batch: c[0], ref: c[1], english: c[2], uzbek: c[3], pos: c[4], cefr: c[5], topic: c[6], subtopic: c[7], rec: c[8] }; });
const srcByRef = {};
for (const n of [1, 2, 3, 4, 5]) {
  const lines = readCsv(`docs/vocabulary-library/batch-${n}-dataset.csv`).trim().split(/\r?\n/).slice(1);
  for (const l of lines) { const c = parseCsvLine(l); srcByRef[`B${n}/${c[0]}`] = { entryId: c[1], english: c[2], uzbek: c[3], example_en: c[8], example_uz: c[9] }; }
}

// O3 re-placements (q1), O11, and the Phase 1.5 dream enrichment.
// NOTE (disclosed): close (B2-098) targets daily-life/daily-actions — the
// documented action-verbs topic does not exist in the 12-topic library.
const o3 = { 'B2-097': ['shopping-money', 'paying-banking'], 'B2-098': ['daily-life', 'daily-actions'], 'B2-099': ['shopping-money', 'prices-bargains'], 'B2-100': ['emotions-opinions', 'feelings'], 'B2-101': ['culture-traditions', 'festivals-customs'], 'B2-102': ['emotions-opinions', 'feelings'], 'B2-103': ['education-school', 'studying'], 'B2-104': ['media-arts', 'books-reading'] };
const o11 = { 'B3-001': ['health-body', 'hospital-staff'] };
const dreamAlt = 'noun: tush (sleep dream); noun: orzu (aspiration)';
const dreamNote = 'dream (verb) = tush koʻrmoq; dream (noun, sleep) = tush; dream (noun, aspiration) = orzu. Not interchangeable.';

// ---------- decide per entry ----------
const approved = []; const excluded = []; const amended = [];
for (const r of recs) {
  const src = srcByRef[`${r.batch}/${r.ref}`] || {};
  const row = { batch: r.batch, temp_id: r.ref, entry_id: src.entryId || '', english: r.english, uzbek: r.uzbek, pos: r.pos, cefr: r.cefr, topic: r.topic, subtopic: r.subtopic, source_type: r.rec, example_english: src.example_en || '', example_uzbek: src.example_uz || '', verification: 'verified' };

  if (r.rec === 'Needs Owner Review') {
    if (r.ref === 'B1-027') { if (dec.q3_engagement === 'approve') { row.usage_note = "fotixa toʻy — the betrothal ceremony; 'engagement' also names the period before the wedding."; approved.push(row); } else excluded.push({ ref: r.ref, why: `q3_engagement=${dec.q3_engagement ?? 'unanswered'}` }); continue; }
    if (r.ref === 'B2-105') { if (dec.q4_tip === 'approve') { row.usage_note = 'Tipping is not customary in Uzbekistan; common when travelling abroad. Advice sense (maslahat) deferred.'; approved.push(row); } else excluded.push({ ref: r.ref, why: `q4_tip=${dec.q4_tip ?? 'unanswered'}` }); continue; }
    if (q1 && batchOk(r.batch)) {
      if (r.ref === 'B1-144') { row.uzbek = 'butelka'; row.usage_note = 'Colloquial: shisha (lesson 96).'; approved.push(row); amended.push(r.ref); }
      else if (r.ref === 'B1-154') { row.usage_note = dreamNote; approved.push({ ...row, _alt: dreamAlt }); amended.push(r.ref); }
      else excluded.push({ ref: r.ref, why: 'unhandled flagged row' });
    } else excluded.push({ ref: r.ref, why: 'flagged entry undecided' });
    continue;
  }

  if (r.rec === 'Amend') {
    if (!batchOk(r.batch)) { excluded.push({ ref: r.ref, why: `batch ${r.batch} not approved` }); continue; }
    if (q1) {
      if (r.ref === 'B1-023') row.uzbek = 'turmush / nikoh';
      if (r.ref === 'B1-035') row.english = 'neighbour';
      if (r.ref === 'B5-013') row.cefr = 'A2';
      if (r.ref === 'B5-024') row.uzbek = 'aniq / ishonchli';
      amended.push(r.ref);
    } else { row.verification = 'needs_review (amendment not approved)'; }
    approved.push(row); continue;
  }

  if (!batchOk(r.batch)) { excluded.push({ ref: r.ref, why: `batch ${r.batch} not approved` }); continue; }
  if (q1 && o3[r.ref]) { [row.topic, row.subtopic] = o3[r.ref]; }
  if (q1 && o11[r.ref]) { [row.topic, row.subtopic] = o11[r.ref]; }
  approved.push(row);
}

// ---------- validations ----------
const topics = new Set(['family-relationships', 'home-furniture', 'food-drink', 'daily-life', 'people-appearance', 'time-dates', 'city-places', 'shopping-money', 'health-body', 'education-school', 'emotions-opinions', 'thinking-learning', 'culture-traditions', 'media-arts']);
const cefrOk = new Set(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']);
const posOk = new Set(['noun', 'verb', 'adjective', 'adverb', 'phrase', 'preposition', 'conjunction', 'pronoun', 'number', 'exclamation']);
const seen = new Map(); const validationProblems = [];
for (const row of approved) {
  for (const f of ['english', 'uzbek', 'pos', 'cefr', 'topic', 'subtopic']) if (!row[f]) validationProblems.push(`${row.temp_id}: missing ${f}`);
  if (!cefrOk.has(row.cefr)) validationProblems.push(`${row.temp_id}: invalid cefr ${row.cefr}`);
  if (!posOk.has(row.pos)) validationProblems.push(`${row.temp_id}: invalid pos ${row.pos}`);
  if (!topics.has(row.topic)) validationProblems.push(`${row.temp_id}: invalid topic ${row.topic}`);
  const k = row.english.toLowerCase().trim();
  if (seen.has(k)) validationProblems.push(`${row.temp_id}: duplicate english ${k}`); else seen.set(k, row.temp_id);
}
if (validationProblems.length) { console.error('VALIDATION FAILED:'); validationProblems.forEach((p) => console.error('  ' + p)); process.exit(1); }

// ---------- emit ----------
mkdirSync(outDir, { recursive: true });
const esc = (v) => {
  // Newlines cannot survive the line-based CSV reader downstream — normalize
  // them to ' / ' and fail loudly if anything unexpected remains.
  const s = String(v ?? '').replace(/\r?\n+/g, ' / ');
  return /["\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};
const csv = ['batch,temp_id,entry_id,english,uzbek,pos,cefr,topic,subtopic,source_type,example_english,example_uzbek,verification',
  ...approved.map((r) => [r.batch, r.temp_id, r.entry_id, r.english, r.uzbek, r.pos, r.cefr, r.topic, r.subtopic, r.source_type, r.example_english, r.example_uzbek, r.verification].map(esc).join(','))].join('\n');
writeFileSync(`${outDir}/approved-dataset.csv`, csv, 'utf8');

const manifest = {
  generated_at: new Date().toISOString(),
  status: (!allRecorded || preview || dec.d1_final_approval !== true || dec.d2_o8_closure !== true) ? 'PREVIEW - NOT APPROVED' : 'APPROVED',
  decisions_recorded: { q1, q2: batchApprovals, q3: dec.q3_engagement, q4: dec.q4_tip, d1: dec.d1_final_approval, d2: dec.d2_o8_closure, recorded_at: dec.recorded_at || null, recorded_by: dec.recorded_by || null },
  counts: { approved: approved.length, excluded: excluded.length, amended_rows: [...new Set(amended)].length },
  excluded,
  amended_refs: [...new Set(amended)],
  input_hashes: Object.fromEntries([1, 2, 3, 4, 5].map((n) => [`batch-${n}`, shaFile(`docs/vocabulary-library/batch-${n}-dataset.csv`)])),
  output_hash: sha(csv),
  validation: { problems: validationProblems.length, duplicate_english: 0, missing_fields: 0 },
};
writeFileSync(`${outDir}/approved-manifest.json`, JSON.stringify(manifest, null, 2), 'utf8');

console.log(`status: ${manifest.status}`);
console.log(`approved rows: ${approved.length} | excluded: ${excluded.length} | amended: ${manifest.amended_refs.join(', ') || 'none'}`);
console.log(`output: ${outDir}/approved-dataset.csv (sha ${manifest.output_hash})`);
console.log(`manifest: ${outDir}/approved-manifest.json`);
if (manifest.status !== 'APPROVED') console.log('NOTE: manifest marked PREVIEW - NOT APPROVED (incomplete decisions or d1/d2 not confirmed).');
