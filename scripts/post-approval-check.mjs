#!/usr/bin/env node
// post-approval-check.mjs — Phase 1.9 single post-approval workflow command.
//
// Orchestrates (STOPS BEFORE any staging/production operation):
//   1. Validates the owner decision record (fail closed).
//   2. Verifies source-dataset hashes against the audited revision.
//   3. Regenerates the approved dataset (build-approved-dataset.mjs).
//   4. Runs integrity checks (the executor's own validation).
//   5. Emits the final manifest (APPROVED only when d1+d2 are true).
//   6. Produces an execution-readiness report (staging next, not production).
//
// Usage: node scripts/post-approval-check.mjs [decisions.json] [outDir]
// Never deploys, never writes to any database, never imports vocabulary.

import { spawnSync, execFileSync } from 'node:child_process';
import { resolve, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readFileSync, writeFileSync, existsSync, rmSync } from 'node:fs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const decPath = process.argv[2] ? resolve(process.argv[2]) : resolve(root, 'docs/vocabulary-library/owner-decisions-record.json');
const outDir = process.argv[3] ? resolve(process.argv[3]) : resolve(root, 'docs/vocabulary-library/approved');

function step(name, fn) {
  console.log(`\n=== ${name} ===`);
  const r = fn();
  if (!r.ok) { console.error(`\nSTOPPED AT: ${name}\n${r.detail || ''}`); process.exit(1); }
}

step('0. Stale-artifact cleanup (defect fix: a failed earlier run must never leave stale APPROVED evidence)', () => {
  // Runs BEFORE validation: a failing validation must not leave a previous
  // run's APPROVED artifacts in place (Phase 1.10 adversarial finding).
  for (const stale of ['approved-dataset.csv', 'approved-manifest.json', 'execution-readiness.json']) {
    const p = join(outDir, stale);
    if (existsSync(p)) { try { rmSync(p); console.log(`  removed stale artifact: ${stale}`); } catch (e) { return { ok: false, detail: `cannot remove stale ${stale}: ${e.message}` }; } }
  }
  return { ok: true };
});

step('1. Decision record validation', () => {
  if (!existsSync(decPath)) return { ok: false, detail: `decision record not found: ${decPath}` };
  const r = spawnSync('node', [join(root, 'scripts', 'validate-decisions.mjs'), decPath], { encoding: 'utf8' });
  process.stdout.write(r.stdout || '');
  if (r.stderr) process.stderr.write(r.stderr);
  return { ok: r.status === 0, detail: r.stderr };
});

step('2. Approved dataset generation (source hashes verified inside the executor)', () => {
  const r = spawnSync('node', [join(root, 'scripts', 'build-approved-dataset.mjs'), decPath, outDir], { encoding: 'utf8' });
  process.stdout.write(r.stdout || '');
  if (r.stderr) process.stderr.write(r.stderr);
  return { ok: r.status === 0, detail: r.stderr };
});

step('3. Automated test suites', () => {
  // Run suites DIRECTLY (node <file>, no nested `node --test`): nested test
  // runners get suppressed by Node's recursive-run detection when this
  // orchestrator is itself invoked from within a test (Phase 1.10 finding).
  // Pass/fail decided by exit status, not output parsing.
  const suites = ['o9-alternates', 'dictionary-p0', 'business-logic', 'import-candidates', 'build-approved-dataset'];
  for (const s of suites) {
    const t = spawnSync('node', [join(root, 'tests', `${s}.test.mjs`)], { encoding: 'utf8' });
    const pass = t.status === 0;
    console.log(`  ${s}: ${pass ? 'PASS' : `FAIL (exit ${t.status})`}`);
    if (!pass) {
      const errTail = (t.stderr || '').slice(-600);
      const outTail = (t.stdout || '').slice(-600);
      return { ok: false, detail: `suite ${s} failed\n--- stdout tail ---\n${outTail}\n--- stderr tail ---\n${errTail}` };
    }
  }
  return { ok: true };
});

step('4. Execution-readiness report', () => {
  const manifest = JSON.parse(readFileSync(join(outDir, 'approved-manifest.json'), 'utf8'));
  const readyForStaging = manifest.status === 'APPROVED';
  const report = {
    generated_at: new Date().toISOString(),
    manifest_status: manifest.status,
    counts: manifest.counts,
    output_hash: manifest.output_hash,
    input_hashes: manifest.input_hashes,
    amended_refs: manifest.amended_refs,
    next_steps: readyForStaging
      ? ['O8 may be recorded as closed for the approved rows (owner statement required in the ledger).',
         'Run staging-verification-procedure.md on the staging project (administrator with SQL-editor access).',
         'After staging acceptance: request production authorization (P1/P2) — production-authorization-request.md.',
         'Production import authorization is SEPARATE from this content approval.']
      : ['Decision record incomplete or not approved: fill owner-decisions-record.json and re-run.'],
    boundaries: 'No staging/production database operation was performed by this command.',
  };
  writeFileSync(join(outDir, 'execution-readiness.json'), JSON.stringify(report, null, 2), 'utf8');
  console.log(JSON.stringify({ status: report.manifest_status, counts: report.counts, output_hash: report.output_hash }, null, 2));
  console.log(readyForStaging
    ? 'READY: next authorized step = staging verification (administrator). Production import still requires P1/P2 authorization.'
    : 'NOT READY: awaiting complete owner decisions.');
  return { ok: true };
});

console.log('\npost-approval-check complete. Staging/production operations remain gated.');
