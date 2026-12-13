// lessonhub-icon-imports.test.mjs — regression guard for the Production
// "ReferenceError: ChevronDown is not defined" crash (2026-12-13).
//
// LessonHub referenced <ChevronDown> inside its admin-only grading rosters
// (lessonHomework.map / lessonQuizzes.map) without importing it. The build
// does not catch a missing JSX identifier (Babel treats <Foo> as
// React.createElement(Foo) — an undefined variable at runtime), so the page
// compiled fine and only crashed when an admin/teacher opened a lesson that
// had homework or a quiz attached: React unmounted the whole route and the
// RouteErrorBoundary showed "Something went wrong loading this page."
// Students never execute those branches, which is why only staff saw it.
//
// This test statically verifies that every capitalized JSX element in
// LessonHub.jsx resolves to an import or a local definition. It fails on
// the frozen baseline (ChevronDown missing) and passes with the fix.
//
// Run: node tests/lessonhub-icon-imports.test.mjs
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const file = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'features', 'lessons', 'pages', 'LessonHub.jsx');
const src = readFileSync(file, 'utf8');

let failures = 0;
function assert(cond, msg) {
  if (!cond) { console.error(`FAIL ${msg}`); failures++; }
  else console.log(`ok   ${msg}`);
}

// Names actually imported into the module (handles `X as Y` aliases).
const imported = new Set();
const importRe = /import\s+(?:([A-Za-z0-9_$]+)\s*,\s*)?(?:\{([^}]*)\}|\*\s+as\s+([A-Za-z0-9_$]+)|([A-Za-z0-9_$]+))\s+from/g;
let m;
while ((m = importRe.exec(src)) !== null) {
  for (const part of (m[2] || '').split(',')) {
    const alias = part.split(/\s+as\s+/).pop().trim();
    if (alias) imported.add(alias);
  }
  const single = m[1] || m[3] || m[4];
  if (single) imported.add(single);
}

// Locally defined identifiers (components/helpers in this file), plus
// destructuring aliases such as HubCard's `({ icon: Icon, ... })` - `Icon`
// is a real local binding there, not a missing import.
const defined = new Set();
for (const d of src.matchAll(/(?:function|const|class)\s+([A-Z][A-Za-z0-9_$]*)/g)) defined.add(d[1]);
for (const d of src.matchAll(/\w+\s*:\s*([A-Z][A-Za-z0-9_$]*)\b(?=\s*[,})])/g)) defined.add(d[1]);

// Every capitalized JSX element used in the file.
const used = new Set();
for (const u of src.matchAll(/<([A-Z][A-Za-z0-9_$]*)[\s/>.]/g)) used.add(u[1]);

const missing = [...used].filter((name) => !imported.has(name) && !defined.has(name));

assert(used.has('ChevronDown'), 'ChevronDown is referenced (regression scenario present)');
assert(used.has('ChevronUp'), 'ChevronUp is referenced');
assert(imported.has('ChevronDown'), 'ChevronDown is imported from lucide-react');
assert(missing.length === 0, `every JSX element resolves (missing: ${missing.length ? missing.join(', ') : 'none'})`);

if (failures > 0) { console.error(`\n${failures} failure(s)`); process.exit(1); }
console.log('\nAll LessonHub JSX identifier checks passed.');
