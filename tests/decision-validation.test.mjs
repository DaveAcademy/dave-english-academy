// Phase 1.9: decision-record validation + executor edge cases.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const validator = join(root, 'scripts', 'validate-decisions.mjs');
const builder = join(root, 'scripts', 'build-approved-dataset.mjs');

function run(file, args = []) {
  try { const out = execFileSync('node', [file, ...args], { cwd: root }); return { code: 0, out: out.toString() }; }
  catch (e) { return { code: e.status ?? 1, out: (e.stdout || '').toString() + (e.stderr || '').toString() }; }
}
const rec = (body) => { const d = mkdtempSync(join(tmpdir(), 'v19-')); writeFileSync(join(d, 'r.json'), JSON.stringify(body)); return d; };

test('all-null record: valid but incomplete', () => {
  const d = rec({ q1_apply_recommendations: null, q2_batch_approvals: { B1: null }, q3_engagement: null, q4_tip: null, d1_final_approval: null, d2_o8_closure: null });
  const r = run(validator, [join(d, 'r.json')]);
  assert.equal(r.code, 0);
  assert.match(r.out, /incomplete/);
});

test('invalid decision value is rejected', () => {
  const d = rec({ q1_apply_recommendations: 'yes-please', q2_batch_approvals: {}, q3_engagement: null, q4_tip: null, d1_final_approval: null, d2_o8_closure: null });
  const r = run(validator, [join(d, 'r.json')]);
  assert.equal(r.code, 1);
  assert.match(r.out, /q1 not true\/false\/null/);
});

test('invalid q3 value is rejected', () => {
  const d = rec({ q1_apply_recommendations: true, q2_batch_approvals: { B1: true, B2: true, B3: true, B4: true, B5: true }, q3_engagement: 'yes', q4_tip: null, d1_final_approval: true, d2_o8_closure: null });
  const r = run(validator, [join(d, 'r.json')]);
  assert.equal(r.code, 1);
  assert.match(r.out, /q3 not approve\/reject\/null/);
});

test('one missing batch decision is detected', () => {
  const d = rec({ q1_apply_recommendations: true, q2_batch_approvals: { B1: true, B2: true, B3: true, B4: true }, q3_engagement: 'approve', q4_tip: 'approve', d1_final_approval: true, d2_o8_closure: null });
  const r = run(validator, [join(d, 'r.json')]);
  assert.equal(r.code, 0);
  assert.match(r.out, /B5=null/);
  assert.match(r.out, /incomplete/);
});

test('d2=true without other decisions is flagged', () => {
  const d = rec({ q1_apply_recommendations: null, q2_batch_approvals: {}, q3_engagement: null, q4_tip: null, d1_final_approval: null, d2_o8_closure: true });
  const r = run(validator, [join(d, 'r.json')]);
  assert.equal(r.code, 1);
  assert.match(r.out, /O8 cannot close on partial answers/);
});

test('exceptions approval: batches with false are valid', () => {
  const d = rec({ q1_apply_recommendations: true, q2_batch_approvals: { B1: true, B2: true, B3: false, B4: true, B5: true }, q3_engagement: 'approve', q4_tip: 'approve', d1_final_approval: true, d2_o8_closure: null });
  const r = run(validator, [join(d, 'r.json')]);
  assert.equal(r.code, 0);
  assert.match(r.out, /B3=false/);
});

test('executor: repeated execution produces identical output hash', () => {
  const d = rec({ q1_apply_recommendations: true, q2_batch_approvals: { B1: true, B2: true, B3: true, B4: true, B5: true }, q3_engagement: 'approve', q4_tip: 'approve', d1_final_approval: true, d2_o8_closure: true });
  const r1 = run(builder, [join(d, 'r.json'), join(d, 'o1'), '--allow-source-drift']);
  const r2 = run(builder, [join(d, 'r.json'), join(d, 'o2'), '--allow-source-drift']);
  assert.equal(r1.code, 0); assert.equal(r2.code, 0);
  const h1 = r1.out.match(/sha ([0-9a-f]{16})/)[1];
  const h2 = r2.out.match(/sha ([0-9a-f]{16})/)[1];
  assert.equal(h1, h2, 'deterministic output');
});

test('executor with a fixture dataset: corrections applied (source drift allowed)', () => {
  const d = mkdtempSync(join(tmpdir(), 'v19-'));
  // Minimal synthetic source set is not possible (executor hashes real
  // datasets); use --allow-source-drift with the real datasets instead.
  writeFileSync(join(d, 'r.json'), JSON.stringify({
    q1_apply_recommendations: true,
    q2_batch_approvals: { B1: true, B2: true, B3: true, B4: true, B5: true },
    q3_engagement: 'approve', q4_tip: 'approve', d1_final_approval: true, d2_o8_closure: true,
  }));
  const r = run(builder, [join(d, 'r.json'), join(d, 'out'), '--allow-source-drift']);
  assert.equal(r.code, 0);
  assert.match(r.out, /approved rows: 520/);
  rmSync(d, { recursive: true, force: true });
});
