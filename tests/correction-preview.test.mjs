// Phase 1.12: correction patch preview — determinism + integrity contract.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { tmpdir } from 'node:os';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const script = join(root, 'scripts', 'preview-corrections.mjs');

test('preview regenerates byte-identical output and covers all 31 corrections', () => {
  const dir = mkdtempSync(join(tmpdir(), 'prev-'));
  try {
    const o1 = join(dir, 'p1.md');
    const o2 = join(dir, 'p2.md');
    execFileSync('node', [script, o1], { cwd: root });
    execFileSync('node', [script, o2], { cwd: root });
    const a = readFileSync(o1, 'utf8');
    const b = readFileSync(o2, 'utf8');
    assert.equal(a, b, 'preview output must be byte-identical across runs');
    assert.equal((a.match(/## PED-/g) || []).length, 31, 'all 31 correction sections present');
    assert.equal((a.match(/\*\*Before:\*\*/g) || []).length, 31, 'every section has a Before line');
    assert.ok(!/WARNING: source row not found/.test(a), 'no unresolved source rows');
    assert.ok(!/undefined/.test(a), 'no undefined values leaked');
    // Source datasets untouched by the preview
    for (const n of [1, 2, 3, 4, 5]) {
      const h = createHash('sha256').update(readFileSync(join(root, 'docs/vocabulary-library', `batch-${n}-dataset.csv`))).digest('hex').slice(0, 16).toLowerCase();
      const expected = { 1: '4b6b41b24670628a', 2: 'f59fdfb6117b21ad', 3: '200b70d030d2d42c', 4: '0a6526af1071e3e5', 5: '1d5a1a678aecd33c' }[n];
      assert.equal(h, expected, `batch-${n} unchanged`);
    }
  } finally { rmSync(dir, { recursive: true, force: true }); }
});
