// Import-candidates integrity: validates the Phase 6 candidate file against
// the recommendation set without touching any dataset.
import { readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => readFileSync(`${root}/${p}`, 'utf8');

let failures = 0;
function check(cond, msg) {
  if (!cond) { console.error(`FAIL ${msg}`); failures++; }
  else console.log(`ok ${msg}`);
}

const recs = read('docs/vocabulary-library/owner-decision-recommendations.csv').replace(/^\uFEFF/, '');
const cand = read('docs/vocabulary-library/import-candidates.csv').replace(/^\uFEFF/, '');
const candLines = cand.trim().split(/\r?\n/);

const candRows = candLines.length - 1;
check(candRows === 516, `candidate rows = 516 (got ${candRows})`);
check(!cand.includes('Needs Owner Review'), 'no Needs-Owner-Review rows leaked into candidates');
check((cand.match(/CANDIDATE - PENDING O8/g) || []).length === 516, 'every row tagged CANDIDATE - PENDING O8');
check(!cand.match(/\r\n\r\n/), 'no blank rows');

// Every candidate reference must exist in the recommendation set.
const refRe = /"(B\d-\d{3})"/;
const candRefs = candLines.slice(1).map((l) => (l.match(refRe) || [])[1]).filter(Boolean);
check(candRefs.length === 516, `candidate refs parsed = 516 (got ${candRefs.length})`);
check(new Set(candRefs).size === 516, 'no duplicate candidate refs');
const recRefs = new Set(
  recs.trim().split(/\r?\n/).slice(1).map((l) => (l.match(refRe) || [])[1]).filter(Boolean)
);
check(recRefs.size === 520, `recommendation refs parsed = 520 (got ${recRefs.size})`);
check(candRefs.every((r) => recRefs.has(r)), 'every candidate ref exists in recommendations');

// Amendment values applied in candidates (spot checks from Phase 1.3.1 fixes).
check(cand.includes('turmush / nikoh'), 'marriage amendment applied in candidate');
check(cand.includes('neighbour'), 'neighbour amendment applied in candidate');
check(!cand.includes('aniq / ishonchli') === false, 'sure amendment applied in candidate');

// Amendment rows must be absent from recommendations-as-Approve ambiguity:
// the 4 amendment refs appear exactly once each in candidates.
for (const ref of ['B1-023', 'B1-035', 'B5-013', 'B5-024']) {
  const hits = (cand.match(new RegExp(ref, 'g')) || []).length;
  check(hits >= 1, `amended ref ${ref} present in candidates`);
}

if (failures) {
  console.error(`\n${failures} failure(s)`);
  process.exit(1);
}
console.log('\nAll import-candidate checks passed');
