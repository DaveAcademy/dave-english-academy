#!/usr/bin/env node
// preview-corrections.mjs — Phase 1.12 deterministic correction patch preview.
// Reads phase-1.11-correction-candidates.csv + the five batch datasets and
// emits a before/after preview WITHOUT modifying any source file.
// Usage: node scripts/preview-corrections.mjs [output.md]

import { readFileSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const outPath = process.argv[2] ? resolve(process.argv[2]) : resolve(root, 'docs/vocabulary-library/phase-1.12-correction-patch-preview.md');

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
function parseCsv(text) {
  const lines = stripBom(text).trim().split(/\r?\n/);
  const rows = [];
  for (const line of lines.slice(1)) rows.push(parseCsvLine(line));
  return { header: parseCsvLine(lines[0]), rows };
}

const cands = parseCsv(readFileSync(`${root}/docs/vocabulary-library/phase-1.11-correction-candidates.csv`, 'utf8'));
const ix = Object.fromEntries(cands.header.map((n, i) => [n, i]));
const candsParsed = cands.rows.map((r) => ({
  finding_id: r[ix.finding_id], severity: r[ix.severity], batch: r[ix.batch], ref: r[ix.entry_reference],
  english: r[ix.english], field: r[ix.field], original_en: r[ix.original_en], original_uz: r[ix.original_uz],
  proposed_en: r[ix.proposed_en], proposed_uz: r[ix.proposed_uz], reason: r[ix.reason], approval: r[ix.owner_approval_required],
}));

// Load the five source datasets (raw rows for before/after comparison).
const srcRows = [];
for (const n of [1, 2, 3, 4, 5]) {
  const ds = parseCsv(readFileSync(`${root}/docs/vocabulary-library/batch-${n}-dataset.csv`, 'utf8'));
  for (const r of ds.rows) {
    const o = {}; ds.header.forEach((name, i) => { o[name] = r[i]; });
    srcRows.push({ batch: `B${n}`, ...o });
  }
}

let md = `# Correction Patch Preview (Phase 1.12)\n\n`;
md += `Generated deterministically from \`phase-1.11-correction-candidates.csv\` + the five batch datasets.\n\n`;
md += `**${candsParsed.length} corrections previewed. NO source file was modified by this preview.**\n\n`;
md += `Applying these requires owner approval (Q1 in \`owner-final-decisions.md\`).\n\n`;

let shown = 0;
for (const c of candsParsed) {
  const src = srcRows.find((s) => s.batch === c.batch && s.temp_id === c.ref);
  if (!src) { md += `## ${c.finding_id} — ${c.ref} (${c.english})\n\n**WARNING: source row not found**\n\n`; continue; }
  // Punctuation rows: original values come from the candidates file (verified
  // against the source during reconciliation); other fields read the dataset.
  const before = c.field === 'example punctuation'
    ? `${c.original_en} / ${c.original_uz}`
    : (c.field === 'example_en' ? src.example_en : c.field === 'example_uz' ? src.example_uz : src[c.field] ?? '');
  const after = c.proposed_en || c.proposed_uz || before;
  shown++;
  md += `## ${c.finding_id} — ${c.ref} ${c.english} (${c.severity})\n\n`;
  md += `- **Field:** ${c.field}\n`;
  md += `- **Before:** \`${before}\`\n`;
  md += `- **After:** \`${after}\`\n`;
  md += `- **Reason:** ${c.reason}\n`;
  md += `- **Owner approval:** ${c.approval}\n\n`;
}
md += `---\n\n${shown} corrections previewed above. Applying them requires owner approval (Q1) — this preview changes nothing.\n`;
md += `\n**Determinism:** re-running this script reproduces this file byte-for-byte (no timestamps, no environment data).\n`;

writeFileSync(outPath, md, 'utf8');
console.log(`preview written: ${outPath} | corrections: ${candsParsed.length} | with field changes: ${shown}`);
