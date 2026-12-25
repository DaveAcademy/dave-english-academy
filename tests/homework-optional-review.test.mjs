// homework-optional-review.test.mjs — static guards for the owner-approved
// optional Review correction (frontend lock + backend RLS contract) and the
// statusCounts double-count fix.
import fs from 'node:fs';
import path from 'node:path';

const repo = path.resolve(import.meta.dirname, '..');
let failures = 0;
function assert(cond, msg) {
  if (!cond) { console.error(`FAIL - ${msg}`); failures++; }
  else console.log(`ok - ${msg}`);
}
const read = (p) => fs.readFileSync(path.join(repo, p), 'utf8');

const stages = read('src/features/homework/components/HomeworkStages.jsx');
assert(
  stages.includes('locked={Boolean(finalResult) && stage.is_required !== false}'),
  'HomeworkStages locks only required stages after finalization'
);
assert(
  !stages.includes('locked={Boolean(finalResult)}'),
  'HomeworkStages no longer locks optional Review after finalization'
);

const myHomework = read('src/features/homework/pages/MyHomework.jsx');
assert(
  !/for \(const item of unifiedItems\) \{\s*counts\.all\+\+;/.test(myHomework),
  'MyHomework statusCounts no longer double-counts the All chip'
);
assert(
  /const counts = \{ all: unifiedItems\.length,/.test(myHomework),
  'MyHomework seeds all with unifiedItems.length once'
);

const migrationPath = 'supabase/migrations/20261225000000_homework_optional_review_after_finalization.sql';
const migration = read(migrationPath);
assert(
  migration.includes('and coalesce(s.is_required, true)'),
  'M5 makes homework_question_finalized stage-aware (required stages only)'
);
assert(
  migration.includes('homework_answers_student_insert') &&
    migration.includes('and is_correct is null') &&
    migration.includes('and auto_graded = false') &&
    migration.includes('and points_earned = 0') &&
    migration.includes('and graded_at is null') &&
    migration.includes('and graded_by is null'),
  'M5 tightens the student insert policy to grade-neutral rows'
);
assert(
  migration.includes('revoke execute on function public.homework_question_finalized(bigint, bigint) from anon'),
  'M5 keeps anon execute revoked on the finalization helper'
);
assert(
  fs.existsSync(path.join(repo, 'supabase/migrations/rollback/20261225000000_rollback_homework_optional_review_after_finalization.sql')),
  'M5 rollback file exists'
);

console.log(`\n=== ${failures === 0 ? 'ALL CHECKS PASS' : `${failures} FAILURES`} ===`);
process.exit(failures === 0 ? 0 : 1);
