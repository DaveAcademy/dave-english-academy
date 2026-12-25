// jsx-import-coverage.test.mjs — regression guard for the Production
// "ReferenceError: <Icon> is not defined" crashes (2026-12-13).
//
// Two confirmed instances of the same bug class:
//   * LessonHub.jsx used <ChevronDown> in its admin-only grading rosters
//     (lessonHomework.map / lessonQuizzes.map) without importing it - the
//     whole route crashed for staff ("Something went wrong" via
//     RouteErrorBoundary) whenever a lesson had homework/quizzes. Students
//     never execute those branches, so only staff saw it.
//   * Dashboard.jsx used <ChevronRight> inside ActionCard (rendered by the
//     admin dashboard's five "needs attention" cards) without importing it
//     - contained by DashboardErrorBoundary, which degraded the section to
//     "unavailable" on every admin home load.
//
// The build does not catch a missing JSX identifier (Babel emits
// React.createElement(Name) - an unbound free variable at runtime; a bound
// import gets minified away, the unbound name survives into the bundle).
// This test statically verifies that every capitalized JSX element in the
// listed files resolves to an import or a local definition.
//
// Run: node tests/jsx-import-coverage.test.mjs
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
// Files with confirmed production crashes - extend as new instances appear.
const GUARDED_FILES = [
  'src/features/lessons/pages/LessonHub.jsx',
  'src/features/dashboard/pages/Dashboard.jsx',
];

let failures = 0;
function assert(cond, msg) {
  if (!cond) { console.error(`FAIL ${msg}`); failures++; }
  else console.log(`ok   ${msg}`);
}

function scan(rel) {
  const src = readFileSync(join(root, rel), 'utf8');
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
  const defined = new Set();
  for (const d of src.matchAll(/(?:function|const|class)\s+([A-Z][A-Za-z0-9_$]*)/g)) defined.add(d[1]);
  // Destructuring aliases (e.g. HubCard's `({ icon: Icon, ... })`) are real
  // local bindings, not missing imports.
  for (const d of src.matchAll(/\w+\s*:\s*([A-Z][A-Za-z0-9_$]*)\b(?=\s*[,})])/g)) defined.add(d[1]);
  const used = new Set();
  for (const u of src.matchAll(/<([A-Z][A-Za-z0-9_$]*)[\s/>.]/g)) used.add(u[1]);
  return [...used].filter((name) => !imported.has(name) && !defined.has(name));
}

// LessonHub regression anchors.
const lh = readFileSync(join(root, 'src/features/lessons/pages/LessonHub.jsx'), 'utf8');
assert(/<ChevronDown[\s/>]/.test(lh), 'LessonHub still references ChevronDown (regression scenario present)');
assert(/ChevronDown,/.test(lh.split("from 'lucide-react'")[0]), 'LessonHub imports ChevronDown from lucide-react');

// Dashboard regression anchors.
// Admin dashboard redesign (c93f60c) replaced ActionCard/ChevronRight with
// AlertRow links, so ChevronRight is no longer referenced. The TeacherDashboard
// branch in the same file still renders shared StatCard/AttentionCard and the
// ClipboardList icon (broken 2026-12-25 when f73dc6f dropped their imports).
const dash = readFileSync(join(root, 'src/features/dashboard/pages/Dashboard.jsx'), 'utf8');
assert(/<StatCard[\s/>]/.test(dash), 'Dashboard still references StatCard (teacher KPI cards)');
assert(/<AttentionCard[\s/>]/.test(dash), 'Dashboard still references AttentionCard (teacher panels)');
assert(/ClipboardList/.test(dash), 'Dashboard still references ClipboardList icon');
assert(/import StatCard from '.*\/components\/StatCard'/.test(dash), 'Dashboard imports shared StatCard');
assert(/import AttentionCard from '.*\/components\/AttentionCard'/.test(dash), 'Dashboard imports shared AttentionCard');
assert(/ClipboardList,/.test(dash.split("from 'lucide-react'")[0]), 'Dashboard imports ClipboardList from lucide-react');

// Every guarded file must fully resolve.
for (const rel of GUARDED_FILES) {
  const missing = scan(rel);
  assert(missing.length === 0, `${rel} resolves every JSX element (missing: ${missing.length ? missing.join(', ') : 'none'})`);
}

if (failures > 0) { console.error(`\n${failures} failure(s)`); process.exit(1); }
console.log('\nAll JSX import coverage checks passed.');
