#!/usr/bin/env node
// validate-decisions.mjs — Phase 1.9 decision-record validation command.
// Validates docs/vocabulary-library/owner-decisions-record.json (or a path
// given as argv[2]) WITHOUT generating any dataset. Prints a status report:
// record validity, per-decision state, and the effective approved scope
// preview (counts only). Fails closed: exit 1 on any invalid value.

import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const path = process.argv[2] ? resolve(process.argv[2]) : resolve(root, 'docs/vocabulary-library/owner-decisions-record.json');
let problems = []; let answers = {};

if (!existsSync(path)) { console.error(`DECISION RECORD NOT FOUND: ${path}`); process.exit(1); }
try { answers = JSON.parse(readFileSync(path, 'utf8').replace(/^\uFEFF/, '')); }
catch (e) { console.error(`INVALID JSON: ${e.message}`); process.exit(1); }

const isBool = (v) => v === true || v === false;
// Missing (undefined) == null == undecided: valid but incomplete. Only
// present-but-invalid values are flagged.
if (answers.q1_apply_recommendations != null && !isBool(answers.q1_apply_recommendations)) problems.push('q1 not true/false/null');
if (answers.q3_engagement != null && !['approve', 'reject'].includes(answers.q3_engagement)) problems.push('q3 not approve/reject/null');
if (answers.q4_tip != null && !['approve', 'defer'].includes(answers.q4_tip)) problems.push('q4 not approve/defer/null');
if (answers.d1_final_approval != null && !isBool(answers.d1_final_approval)) problems.push('d1 not true/false/null');
if (answers.d2_o8_closure != null && !isBool(answers.d2_o8_closure)) problems.push('d2 not true/false/null');
if (answers.q2_batch_approvals != null && typeof answers.q2_batch_approvals !== 'object')
  problems.push(`q2_batch_approvals must be an object (got ${typeof answers.q2_batch_approvals})`);
const ba = answers.q2_batch_approvals || {};
for (const b of ['B1', 'B2', 'B3', 'B4', 'B5']) {
  if (ba[b] != null && !isBool(ba[b])) problems.push(`q2.${b} not true/false/null`);
}
// Unknown keys: warn loudly (a typo like q1_aply_recommendations must not be
// silently ignored), but do not reject — forward-compatible by design.
const KNOWN_KEYS = new Set(['q1_apply_recommendations', 'q2_batch_approvals', 'q3_engagement', 'q4_tip', 'd1_final_approval', 'd2_o8_closure', 'recorded_at', 'recorded_by', '_instructions']);
const unknown = Object.keys(answers).filter((k) => !KNOWN_KEYS.has(k));
if (unknown.length) console.error(`WARNING unknown keys (ignored): ${unknown.join(', ')}`);

const batchState = ['B1', 'B2', 'B3', 'B4', 'B5'].map((b) => `${b}=${ba[b] ?? 'null'}`).join(' ');
const allRecorded = answers.q1_apply_recommendations != null && answers.d1_final_approval != null &&
  answers.q3_engagement != null && answers.q4_tip != null &&
  ['B1', 'B2', 'B3', 'B4', 'B5'].every((b) => ba[b] != null);

console.log(`decision record : ${path}`);
console.log(`q1 apply recs   : ${answers.q1_apply_recommendations ?? 'null'}`);
console.log(`q2 batches      : ${batchState}`);
console.log(`q3 engagement   : ${answers.q3_engagement ?? 'null'}`);
console.log(`q4 tip          : ${answers.q4_tip ?? 'null'}`);
console.log(`d1 final approval: ${answers.d1_final_approval ?? 'null'}`);
console.log(`d2 o8 closure   : ${answers.d2_o8_closure ?? 'null'}`);
console.log(`recorded_at/by  : ${answers.recorded_at ?? 'null'} / ${answers.recorded_by ?? 'null'}`);
if (answers.d2_o8_closure === true && !allRecorded)
  problems.push('d2_o8_closure=true is recorded but not all other decisions are explicitly recorded (O8 cannot close on partial answers)');

if (problems.length) {
  console.error(`\nINVALID (${problems.length}):`);
  problems.forEach((p) => console.error('  - ' + p));
  console.error('\nNo dataset will be generated. Fix the record and re-run.');
  process.exit(1);
}
console.log(`\nVALID — ${allRecorded ? 'complete: ready for build-approved-dataset.mjs (d1/d2 true => APPROVED)' : 'incomplete: executor will refuse without --preview'}`);
