// Regression test for scripts/build-approved-dataset.mjs (Phase 1.8).
// Runs the executor against inline fixtures in a temp dir and asserts:
// full-yes produces 520 approved rows with corrections and re-placements
// applied; incomplete records are refused; preview mode never marks APPROVED.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const script = join(root, 'scripts', 'build-approved-dataset.mjs');

test('full-yes decisions produce a 520-row APPROVED dataset with corrections applied', () => {
  const dir = mkdtempSync(join(tmpdir(), 'vocab-o9-'));
  try {
    const dec = join(dir, 'decisions.json');
    writeFileSync(dec, JSON.stringify({
      q1_apply_recommendations: true,
      q2_batch_approvals: { B1: true, B2: true, B3: true, B4: true, B5: true },
      q3_engagement: 'approve', q4_tip: 'approve',
      d1_final_approval: true, d2_o8_closure: true,
      recorded_at: '2026-11-25T00:00:00Z', recorded_by: 'test-fixture',
    }));
    const out = join(dir, 'out');
    execFileSync('node', [script, dec, out], { cwd: root });
    const manifest = JSON.parse(readFileSync(join(out, 'approved-manifest.json'), 'utf8'));
    assert.equal(manifest.status, 'APPROVED');
    assert.equal(manifest.counts.approved, 520);
    assert.equal(manifest.validation.problems, 0);
    assert.deepEqual([...manifest.amended_refs].sort(), ['B1-023', 'B1-035', 'B1-144', 'B1-154', 'B5-013', 'B5-024']);
    const csv = readFileSync(join(out, 'approved-dataset.csv'), 'utf8');
    assert.ok(csv.includes('turmush / nikoh'), 'marriage correction applied');
    assert.ok(/\bneighbour\b/.test(csv), 'neighbour correction applied');
    // O3/O11 re-placements
    assert.ok(/like,yoqtirmoq/.test(csv), 'like re-placed to emotions');
    assert.ok(/hospital,kasalxona/.test(csv), 'hospital re-placed to health');
    // All 5 input hashes recorded
    assert.equal(Object.keys(manifest.input_hashes).length, 5);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test('incomplete decision records are refused', () => {
  const dir = mkdtempSync(join(tmpdir(), 'vocab-o9-'));
  try {
    const dec = join(dir, 'decisions.json');
    writeFileSync(dec, JSON.stringify({ q1_apply_recommendations: null, d1_final_approval: null }));
    let refused = false;
    try { execFileSync('node', [script, dec, join(dir, 'out')], { cwd: root }); }
    catch { refused = true; }
    assert.ok(refused, 'executor must exit non-zero on incomplete records');
    assert.ok(!existsSync(join(dir, 'out', 'approved-dataset.csv')), 'no dataset written');
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test('preview mode never marks the manifest APPROVED', () => {
  const dir = mkdtempSync(join(tmpdir(), 'vocab-o9-'));
  try {
    const dec = join(dir, 'decisions.json');
    writeFileSync(dec, JSON.stringify({
      q1_apply_recommendations: true,
      q2_batch_approvals: { B1: true, B2: true, B3: true, B4: true, B5: true },
      q3_engagement: 'approve', q4_tip: 'approve',
      d1_final_approval: true, d2_o8_closure: true,
    }));
    const out = join(dir, 'out');
    execFileSync('node', [script, dec, out, '--preview'], { cwd: root });
    const manifest = JSON.parse(readFileSync(join(out, 'approved-manifest.json'), 'utf8'));
    assert.match(manifest.status, /PREVIEW - NOT APPROVED/);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

function existsSync(p) { return readFileSync !== undefined && (() => { try { readFileSync(p); return true; } catch { return false; } })(); }
