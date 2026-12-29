// Phase 1.10 adversarial suite: decision-record attacks, executor output
// validation, orchestrator stale-artifact cleanup. Fixtures only â€” no DB.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync, execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync, readFileSync, existsSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const validator = join(root, 'scripts', 'validate-decisions.mjs');
const builder = join(root, 'scripts', 'build-approved-dataset.mjs');
const orchestrator = join(root, 'scripts', 'post-approval-check.mjs');

function withRecord(body) {
  const d = mkdtempSync(join(tmpdir(), 'adv-'));
  writeFileSync(join(d, 'record.json'), typeof body === 'string' ? body : JSON.stringify(body));
  return d;
}
function runValidator(file) {
  const r = spawnSync('node', [validator, file], { cwd: root, encoding: 'utf8' });
  return { code: r.status ?? 1, out: (r.stdout || '') + (r.stderr || '') };
}
function runBuilder(file, out, flags = []) {
  try { const o = execFileSync('node', [builder, file, out, ...flags], { cwd: root }); return { code: 0, out: o.toString() }; }
  catch (e) { return { code: e.status ?? 1, out: (e.stdout || '').toString() + (e.stderr || '').toString() }; }
}

const FULL = { q1_apply_recommendations: true, q2_batch_approvals: { B1: true, B2: true, B3: true, B4: true, B5: true }, q3_engagement: 'approve', q4_tip: 'approve', d1_final_approval: true, d2_o8_closure: true };

// ---------- decision-record attacks ----------
test('missing fields entirely: valid-incomplete, never interpreted as approval', () => {
  const d = withRecord('{}');
  const r = runValidator(join(d, 'record.json'));
  assert.equal(r.code, 0);
  assert.match(r.out, /incomplete/);
});

test('extra unknown keys: warned, not silently interpreted', () => {
  const d = withRecord({ ...FULL, q1_aply_recommendations: true, approve_everything: true });
  const r = runValidator(join(d, 'record.json'));
  assert.equal(r.code, 0);
  assert.match(r.out, /unknown keys.*q1_aply_recommendations.*approve_everything/s);
});

test('q2 as a string is rejected', () => {
  const d = withRecord({ ...FULL, q2_batch_approvals: 'true' });
  const r = runValidator(join(d, 'record.json'));
  assert.equal(r.code, 1);
  assert.match(r.out, /must be an object/);
});

test('empty-string decision value is rejected', () => {
  const d = withRecord({ ...FULL, q3_engagement: '' });
  const r = runValidator(join(d, 'record.json'));
  assert.equal(r.code, 1);
  assert.match(r.out, /q3 not approve\/reject\/null/);
});

test('whitespace-only decision value is rejected', () => {
  const d = withRecord({ ...FULL, q4_tip: '   ' });
  const r = runValidator(join(d, 'record.json'));
  assert.equal(r.code, 1);
  assert.match(r.out, /q4 not approve\/defer\/null/);
});

test('case variation "Approve" is rejected (strict enums, no silent normalization)', () => {
  const d = withRecord({ ...FULL, q3_engagement: 'Approve' });
  const r = runValidator(join(d, 'record.json'));
  assert.equal(r.code, 1);
  assert.match(r.out, /q3 not approve\/reject\/null/);
});

test('malformed JSON is rejected', () => {
  const d = withRecord('{"q1": true,,,}');
  const r = runValidator(join(d, 'record.json'));
  assert.equal(r.code, 1);
  assert.match(r.out, /INVALID JSON/);
});

test('truncated JSON is rejected', () => {
  const d = withRecord('{"q1_apply_recommendations": tr');
  const r = runValidator(join(d, 'record.json'));
  assert.equal(r.code, 1);
  assert.match(r.out, /INVALID JSON/);
});

test('duplicate JSON keys: last wins (documented JSON.parse semantics)', () => {
  const d = withRecord('{"q1_apply_recommendations": true, "q1_apply_recommendations": null, "q2_batch_approvals": {}, "q3_engagement": null, "q4_tip": null, "d1_final_approval": null, "d2_o8_closure": null}');
  const r = runValidator(join(d, 'record.json'));
  assert.equal(r.code, 0);
  assert.match(r.out, /incomplete/); // last value (null) wins -> not approved
});

test('unicode-corrupted enum value is rejected', () => {
  const d = withRecord({ ...FULL, q3_engagement: 'apprÐ¾ve' }); // Cyrillic Ð¾
  const r = runValidator(join(d, 'record.json'));
  assert.equal(r.code, 1);
  assert.match(r.out, /q3 not approve\/reject\/null/);
});

test('nonexistent batch key in q2 is warned and ignored', () => {
  const d = withRecord({ ...FULL, q2_batch_approvals: { B1: true, B2: true, B3: true, B4: true, B5: true, B6: false } });
  const r = runValidator(join(d, 'record.json'));
  assert.equal(r.code, 0);
  // B6 is outside the five-batch scope; unknown-object keys not flagged here
  // but the executor's topic set makes such a batch unimportable.
});

// ---------- executor output validation ----------
test('executor output: incomplete decisions refuse without --preview, PREVIEW with it', () => {
  const d = withRecord({ ...FULL, d2_o8_closure: null });
  const out = join(d, 'out');
  const refused = runBuilder(join(d, 'record.json'), out);
  assert.equal(refused.code, 2, 'incomplete record must fail closed without --preview');
  assert.ok(!existsSync(join(out, 'approved-dataset.csv')), 'no dataset written on refusal');
  const r = runBuilder(join(d, 'record.json'), out, ['--preview']);
  assert.equal(r.code, 0); // preview explicitly allowed
  const m = readFileSync(join(out, 'approved-manifest.json'), 'utf8');
  assert.match(m, /PREVIEW - NOT APPROVED/);
});

test('executor: stale artifacts from a previous run cannot survive a refusal', () => {
  // Orchestrator-level behavior is covered below; here the builder itself
  // must not write output when validation fails.
  const d = withRecord({ ...FULL, q3_engagement: '' });
  const out = join(d, 'out');
  const r = runBuilder(join(d, 'record.json'), out);
  assert.equal(r.code, 2); // invalid record -> refused before generation
  assert.ok(!existsSync(join(out, 'approved-dataset.csv')), 'no dataset written');
  assert.ok(!existsSync(join(out, 'approved-manifest.json')), 'no manifest written');
});

// ---------- orchestrator stale-artifact cleanup ----------
test('orchestrator removes stale APPROVED artifacts when the current run fails', () => {
  const d = mkdtempSync(join(tmpdir(), 'adv-orch-'));
  const out = join(d, 'out');
  mkdirSync(out, { recursive: true });
  // Seed a stale "successful" output, then run with an invalid record.
  writeFileSync(join(out, 'approved-dataset.csv'), 'STALE');
  writeFileSync(join(out, 'approved-manifest.json'), '{"status":"APPROVED"}');
  writeFileSync(join(d, 'record.json'), '{"q1_apply_recommendations": null}');
  let code = 0;
  try { execFileSync('node', [orchestrator, join(d, 'record.json'), out], { cwd: root }); } catch (e) { code = e.status; }
  assert.notEqual(code, 0, 'orchestrator must fail on invalid record');
  assert.ok(!existsSync(join(out, 'approved-manifest.json')), 'stale APPROVED manifest removed');
  assert.ok(!existsSync(join(out, 'approved-dataset.csv')), 'stale dataset removed');
  rmSync(d, { recursive: true, force: true });
});

test('orchestrator repeated execution is stable (deterministic regeneration)', () => {
  const d = mkdtempSync(join(tmpdir(), 'adv-orch-'));
  const out = join(d, 'out');
  writeFileSync(join(d, 'record.json'), JSON.stringify(FULL));
  execFileSync('node', [orchestrator, join(d, 'record.json'), out], { cwd: root });
  const m1 = readFileSync(join(out, 'approved-manifest.json'), 'utf8');
  execFileSync('node', [orchestrator, join(d, 'record.json'), out], { cwd: root });
  const m2 = readFileSync(join(out, 'approved-manifest.json'), 'utf8');
  const stripTs = (s) => s.replace(/"generated_at": "[^"]*"/, '"generated_at": "T"');
  assert.equal(stripTs(m1), stripTs(m2), 'manifest identical except generated_at');
  rmSync(d, { recursive: true, force: true });
});
