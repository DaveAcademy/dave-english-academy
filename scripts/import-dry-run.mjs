#!/usr/bin/env node
// import-dry-run.mjs — Phase 1.18: validates the approved dataset against
// the C1 schema rules WITHOUT touching any database. Simulates the import
// and reports exactly what would happen: inserts, updates, topic links,
// errors. Exits 1 on any validation failure.

import { readFileSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const stripBom = (s) => s.replace(/^\uFEFF/, '');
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
function parseCsv(p) {
  const lines = stripBom(readFileSync(p, 'utf8')).trim().split(/\r?\n/);
  const header = parseCsvLine(lines[0]);
  return rows(header, lines.slice(1).map(parseCsvLine));
}
function rows(header, raw) { return raw.map((r) => Object.fromEntries(header.map((h, i) => [h, r[i] ?? '']))); }

// ---------- load ----------
const dsPath = process.argv[2] ? resolve(process.argv[2]) : resolve(root, 'docs/vocabulary-library/approved/approved-dataset.csv');
const ds = parseCsv(dsPath);

const CEFR = new Set(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']);
const POS = new Set(['noun', 'verb', 'adjective', 'adverb', 'phrase', 'preposition', 'conjunction', 'pronoun', 'number', 'exclamation', 'question-word']);

// Topic seeds from the C1 migration (parsed from the INSERT values).
const mig = readFileSync(`${root}/supabase/migrations/20261126000001_vocab_library_c1_topics_and_links.sql`, 'utf8');
const topicSlugs = new Set([...mig.matchAll(/\('([a-z-]+)',\s*'[A-Za-z]/g)].map((m) => m[1]));

// ---------- validate ----------
const errors = [];
const inserts = []; const updates = []; const links = [];
const seenEnglish = new Map();

for (const r of ds) {
  const ref = `${r.batch}/${r.temp_id}`;
  for (const f of ['english', 'uzbek', 'pos', 'cefr', 'topic', 'subtopic', 'example_english', 'example_uzbek', 'verification'])
    if (!r[f]) errors.push(`${ref}: missing ${f}`);
  if (!CEFR.has(r.cefr)) errors.push(`${ref}: invalid cefr "${r.cefr}"`);
  if (!POS.has(r.pos)) errors.push(`${ref}: invalid pos "${r.pos}"`);
  if (!topicSlugs.has(r.topic)) errors.push(`${ref}: topic "${r.topic}" not in C1 seed`);

  const k = r.english.toLowerCase().trim();
  if (seenEnglish.has(k)) errors.push(`${ref}: duplicate headword "${r.english}" (also ${seenEnglish.get(k)})`);
  else seenEnglish.set(k, ref);

  if (r.entry_id) updates.push({ ref, entry_id: r.entry_id, english: r.english });
  else inserts.push({ ref, english: r.english });
  links.push({ ref, topic: r.topic, subtopic: r.subtopic });
}

// Cross-check dictionary_entry_id values are numeric (bigint FK)
for (const u of updates) {
  if (!/^\d+$/.test(u.entry_id)) errors.push(`${u.ref}: entry_id "${u.entry_id}" is not a valid bigint`);
}

// ---------- report ----------
const report = {
  dataset_file: dsPath,
  total_rows: ds.length,
  inserts: inserts.length,
  updates: updates.length,
  topic_links: links.length,
  errors: errors.length,
  error_list: errors.slice(0, 20),
  duplicate_headwords: seenEnglish.size !== ds.length,
  valid: errors.length === 0,
};

console.log('=== IMPORT DRY-RUN REPORT ===');
console.log(`dataset: ${dsPath}`);
console.log(`rows: ${report.total_rows}`);
console.log(`inserts (new dictionary_entries): ${report.inserts}`);
console.log(`updates (existing entries: cefr/verification): ${report.updates}`);
console.log(`topic links to create: ${report.topic_links}`);
console.log(`errors: ${report.errors}`);
if (errors.length) { console.log('first errors:'); errors.slice(0, 10).forEach((e) => console.log('  ' + e)); }
console.log(`valid: ${report.valid}`);

// Phase 1.19 safeguards: expected counts from the approved manifest
const EXPECTED = { total: 565, updates: 215, inserts: 350, links: 565 };
if (report.total_rows !== EXPECTED.total) console.error(`WARNING: row count ${report.total_rows} != expected ${EXPECTED.total}`);
if (report.updates !== EXPECTED.updates) console.error(`WARNING: update count ${report.updates} != expected ${EXPECTED.updates} — dataset may have drifted`);
if (report.inserts !== EXPECTED.inserts) console.error(`WARNING: insert count ${report.inserts} != expected ${EXPECTED.inserts} — dataset may have drifted`);
if (report.topic_links !== EXPECTED.links) console.error(`WARNING: link count ${report.topic_links} != expected ${EXPECTED.links}`);
if (report.errors > 0) console.error('FAIL-CLOSED: validation errors present — import must not proceed');
if (report.errors > 0) console.error('FAIL-CLOSED: validation errors present — import must not proceed');

writeFileSync(resolve(root, 'docs/vocabulary-library/import-dry-run-report.json'), JSON.stringify({ ...report, error_list: errors, generated: 'local-dry-run (no DB connection)' }, null, 2), 'utf8');
if (!report.valid) process.exit(1);
