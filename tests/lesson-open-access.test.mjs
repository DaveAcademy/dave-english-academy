// lesson-open-access.test.mjs — unit checks for the open-access lesson rules
// (src/lib/lessonLogic.js, migration 20261130000000). Run:
//   node tests/lesson-open-access.test.mjs
import {
  LESSON_STATUS, isLessonUnlocked, lockReasonFor, lessonStatusFor, nextUnfinishedLesson,
} from '../src/lib/lessonLogic.js';

let failures = 0;
function assert(cond, msg) {
  if (!cond) { console.error(`FAIL ${msg}`); failures++; }
  else console.log(`ok   ${msg}`);
}

const cl = (n) => ({ lesson_number: n, title: `Lesson ${n}` });
const lesson = (n, level) => ({ id: n, level, curriculum_lessons: n == null ? null : cl(n) });

// Realistic curriculum_progress: Level A pace 14 cap 20, Level C pace 45 cap 60.
const progress = [{ level: 'A', current_lesson_number: 14, max_available_lesson: 20 },
                  { level: 'C', current_lesson_number: 45, max_available_lesson: 60 }];

// 1. Every lesson is unlocked, regardless of level, pace, cap or curriculum link.
assert(isLessonUnlocked(lesson(1, 'A'), 14, {}, 20) === true, 'lesson 1 unlocked');
assert(isLessonUnlocked(lesson(15, 'A'), 14, {}, 20) === true, 'beyond pace unlocked (no schedule gate)');
assert(isLessonUnlocked(lesson(55, 'A'), 14, {}, 20) === true, 'beyond cap unlocked (no cap gate)');
assert(isLessonUnlocked(lesson(80, 'B'), 14, {}, 20) === true, 'another level unlocked (no level gate)');
assert(isLessonUnlocked(lesson(null, 'A'), 14, {}, 20) === true, 'legacy (no curriculum link) unlocked');
assert(isLessonUnlocked(lesson(100), 0, {}, undefined) === true, 'no progress row at all: still unlocked');

// 2. No lock reason exists anymore.
assert(lockReasonFor(lesson(55, 'A'), 14, 20) === null, 'no lock reason beyond cap');
assert(lockReasonFor(lesson(15, 'A'), 14, 20) === null, 'no lock reason beyond pace');
assert(lockReasonFor(lesson(80, 'B'), 14, 20) === null, 'no lock reason for other level');

// 3. Status is the student's stored status; 'locked' can never be returned.
const byNum = { 3: { status: 'completed' }, 4: { status: 'in_progress' } };
assert(lessonStatusFor(lesson(3, 'A'), 14, byNum, 20) === LESSON_STATUS.COMPLETED, 'completed status preserved');
assert(lessonStatusFor(lesson(4, 'A'), 14, byNum, 20) === LESSON_STATUS.IN_PROGRESS, 'in_progress status preserved');
assert(lessonStatusFor(lesson(5, 'A'), 14, byNum, 20) === LESSON_STATUS.NOT_STARTED, 'unstarted stays not_started');
assert(lessonStatusFor(lesson(90, 'C'), 14, byNum, 20) === LESSON_STATUS.NOT_STARTED, 'far-future lesson is not "locked"');

// 4. Any lesson can be the next lesson to study - order only, no unlock filter.
const lessons = [lesson(55, 'A'), lesson(1, 'A'), lesson(30, 'C')];
const next = nextUnfinishedLesson(lessons, 14, { 1: { status: 'completed' } }, undefined, 20);
assert(next?.curriculum_lessons?.lesson_number === 30, 'next unfinished skips completed lesson 1, reaches 30 across levels');
const allDone = nextUnfinishedLesson([lesson(2, 'A')], 14, { 2: { status: 'completed' } }, undefined, 20);
assert(allDone === null, 'returns null when everything is done');

if (failures > 0) { console.error(`\n${failures} failure(s)`); process.exit(1); }
console.log('\nAll open-access lesson checks passed.');
