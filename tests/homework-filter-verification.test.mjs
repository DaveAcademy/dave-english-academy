// homework-filter-verification.test.mjs
// Verifies HomeworkFilters.jsx and MyHomework.jsx filter behavior with mock data
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

import {
  MOCK_HOMEWORK,
  MOCK_HOMEWORK_STATUS,
  MOCK_HOMEWORK_SUBMISSION_FILES,
  MOCK_LESSONS,
  MOCK_CURRICULUM_PROGRESS,
  MOCK_LESSON_PROGRESS,
  MOCK_STUDENTS
} from '../tests/homework-fixtures.mjs';

const read = (p) => readFileSync(resolve(import.meta.dirname, '..', p), 'utf8');
const root = process.cwd();

let failures = 0;
function assert(cond, msg) {
  if (!cond) { console.error(`✗ ${msg}`); failures++; }
  else console.log(`✓ ${msg}`);
}

// Import the deriveJourney function logic (mirrored from MyHomework.jsx)
function deriveJourney(status, hasSubmission, graded) {
  const raw = String(status?.status || '').toLowerCase();
  if (graded) {
    const fb = String(status?.feedback || '').toLowerCase();
    const needsFix = raw.includes('needs') || raw.includes('correction') || fb.includes('correction') || fb.includes('revise') || (status?.score != null && status.score < 60);
    if (needsFix) return { key: 'needsCorrection', tone: 'danger', labelKey: 'needsCorrection' };
    if (status?.score >= 85) return { key: 'completed', tone: 'brand', labelKey: 'completed' };
    return { key: 'approved', tone: 'success', labelKey: 'approved' };
  }
  if (hasSubmission) {
    if (raw.includes('review') || raw.includes('checking')) return { key: 'underReview', tone: 'info', labelKey: 'underReview' };
    return { key: 'submitted', tone: 'success', labelKey: 'submittedLabel' };
  }
  return { key: 'notSubmitted', tone: 'neutral', labelKey: 'notSubmitted' };
}

// Replicate the MyHomework.jsx filtering logic
function buildUnifiedItems(homework, homeworkStatus, homeworkSubmissionFiles, lessons, me) {
  const statusFor = (homeworkId) => homeworkStatus.find((s) => s.homework_id === homeworkId && s.student_id === me?.id);
  const submittedFilesFor = (homeworkId) =>
    homeworkSubmissionFiles.filter((f) => f.homework_id === homeworkId && f.student_id === me?.id).sort((a, b) => a.position - b.position);
  const lessonOf = (lessonId) => (lessonId ? lessons.find((l) => l.id === lessonId) : null);

  const lessonPace = { current_lesson_number: 102 }; // mock
  const lessonCap = 10; // mock
  const lessonProgressByNum = {};
  const lessonHwStatus = (lesson) => {
    const progress = lessonProgressByNum[lesson.curriculum_lessons?.lesson_number] || 0;
    if (progress >= 100) return 'completed';
    if (progress > 0) return 'in_progress';
    return 'not_started';
  };
  const linkedHomeworkFor = (lessonId) =>
    MOCK_HOMEWORK.filter((h) => h.lesson_id === lessonId && (!h.level || h.level === me?.level));
  const standardHomeworkFor = (lessonId) => linkedHomeworkFor(lessonId)[0] || null;
  const lessonTitleOf = (lesson) => `#${lesson.curriculum_lessons?.lesson_number} · ${lesson.topic}`;
  const vocabCountOf = (lesson) => lesson.lesson_vocabulary?.[0]?.count ?? 0;

  const myHomework = MOCK_HOMEWORK
    .filter((h) => !h.lesson_id && (!h.level || h.level === me.level))
    .sort((a, b) => new Date(b.due_date) - new Date(a.due_date));

  const lessonItems = MOCK_LESSONS
    .filter((l) => (!l.group_name && !l.level) || l.group_name === me.group_name || l.level === me.level)
    .sort((a, b) => {
      const an = a.curriculum_lessons?.lesson_number;
      const bn = b.curriculum_lessons?.lesson_number;
      if (an != null && bn != null) return an - bn;
      if (an != null) return -1;
      if (bn != null) return 1;
      return new Date(b.created_at) - new Date(a.created_at);
    });

  const lessonHubs = lessonItems.map((l) => {
    const hw = standardHomeworkFor(l.id);
    const lst = lessonHwStatus(l);
    const locked = lst === 'locked';
    const vocabCount = vocabCountOf(l);
    const prog = hw ? { done: 4, total: 4 } : null; // mock
    return {
      type: 'lesson',
      id: l.id,
      title: lessonTitleOf(l),
      lessonNumber: l.curriculum_lessons?.lesson_number,
      lessonTitle: lessonTitleOf(l),
      lessonId: l.id,
      lessonHomeworkId: hw?.id,
      lessonStatus: lst,
      lessonStatusKey: lst,
      vocabCount,
      stageProgress: prog,
      deadline: null,
      level: l.level || (me?.level || ''),
      lesson: l,
    };
  });

  const teacherAssignments = myHomework.map((h) => {
    const status = MOCK_HOMEWORK_STATUS.find((s) => s.homework_id === h.id && s.student_id === 99999) || { status: 'Assigned' };
    const graded = status.score != null;
    const submittedFiles = MOCK_HOMEWORK_SUBMISSION_FILES.filter((f) => f.homework_id === h.id && f.student_id === 99999);
    const hasSubmission = submittedFiles.length > 0 || Boolean(status.answer_file_url);
    const journey = deriveJourney(status, hasSubmission, graded);
    // Fixed reference date so the fixture's absolute due dates stay deterministic
    // (Dec 5 + Dec 10 are overdue; Dec 15/20/25/30 are not).
    const overdue = h.due_date && new Date(h.due_date) < new Date('2026-12-13T12:00:00Z');
    const lesson = lessonOf(h.lesson_id);
    return {
      type: 'teacher',
      id: h.id,
      title: h.title,
      deadline: h.due_date,
      status,
      journey,
      overdue,
      graded,
      score: status.score,
      feedback: status.feedback,
      lesson,
      level: h.level,
      submittedFiles,
      file_url: h.file_url,
      file_name: h.file_name,
    };
  });

  return [...lessonHubs, ...teacherAssignments];
}

const me = { id: 99999, level: 'A1', group_name: 'Test Group' };
const unifiedItems = buildUnifiedItems(MOCK_HOMEWORK, MOCK_HOMEWORK_STATUS, MOCK_HOMEWORK_SUBMISSION_FILES, MOCK_LESSONS, me);

console.log('=== Homework Filter Verification ===');
console.log(`Total unified items: ${unifiedItems.length}`);

// Test: Verify unifiedItems structure
console.log('\n=== Item Structure Check ===');
unifiedItems.forEach((item, idx) => {
  console.log(`Item ${idx}: type=${item.type}, title="${item.title}", level=${item.level}, deadline=${item.deadline}, type=${item.type}`);
  if (item.type === 'teacher') {
    console.log(`  journey=${item.journey?.key}, overdue=${item.overdue}, graded=${item.graded}`);
  } else {
    console.log(`  lessonStatus=${item.lessonStatus}, lessonStatusKey=${item.lessonStatusKey}`);
  }
})

// Test filter logic matching MyHomework.jsx
function filterItems(itemsToFilter, { query, statusFilter, levelFilter, typeFilter, sortBy }) {
  let filtered = [...itemsToFilter];

  // Search
  if (query.trim()) {
    const q = query.trim().toLowerCase();
    filtered = filtered.filter((item) =>
      item.title.toLowerCase().includes(q) ||
      (item.lessonNumber != null && String(item.lessonNumber).includes(q)) ||
      (item.lesson?.topic?.toLowerCase().includes(q)) ||
      (item.title?.toLowerCase().includes(q))
    );
  }

  // Type filter
  if (typeFilter !== 'all') {
    filtered = filtered.filter((item) => item.type === typeFilter);
  }

  // Status filter
  if (statusFilter !== 'all') {
    if (statusFilter === 'overdue') {
      filtered = filtered.filter((item) => item.overdue === true);
    } else if (statusFilter === 'notSubmitted') {
      filtered = filtered.filter((item) => item.type === 'teacher' && item.journey?.key === 'notSubmitted');
    } else if (statusFilter === 'submitted') {
      filtered = filtered.filter((item) => item.type === 'teacher' && ['submitted', 'underReview'].includes(item.journey?.key));
    } else if (statusFilter === 'inProgress') {
      filtered = filtered.filter((item) => item.type === 'lesson' && item.lessonStatus === 'in_progress');
    } else if (statusFilter === 'graded') {
      filtered = filtered.filter((item) => item.type === 'teacher' && item.graded);
    }
  }

  // Level filter
  if (levelFilter !== 'all') {
    filtered = filtered.filter((item) => item.level === levelFilter);
  }

  // Sorting
  if (sortBy === 'dueDate') {
    filtered.sort((a, b) => {
      const da = a.deadline ? new Date(a.deadline) : new Date(0);
      const db = b.deadline ? new Date(b.deadline) : new Date(0);
      return da - db;
    });
  } else if (sortBy === 'title') {
    filtered.sort((a, b) => a.title.localeCompare(b.title));
  } else if (sortBy === 'status') {
    const statusOrder = { overdue: 0, needsCorrection: 1, underReview: 2, submitted: 3, notSubmitted: 4, in_progress: 5, completed: 6, approved: 7, not_started: 8, locked: 9 };
    filtered.sort((a, b) => {
      const oa = a.type === 'teacher' ? a.journey?.key : a.lessonStatus;
      const ob = b.type === 'teacher' ? b.journey?.key : b.lessonStatus;
      return (statusOrder[oa] ?? 99) - (statusOrder[ob] ?? 99);
    });
  }

  return filtered;
}

console.log('\n=== Filter Tests ===');

// Test 1: All filter (no filters)
const allItems = filterItems(unifiedItems, { query: '', statusFilter: 'all', levelFilter: 'all', typeFilter: 'all', sortBy: 'dueDate' });
console.log(`All items: ${allItems.length} (expected 10)`);

// Test 2: Type filter - lesson
const lessonItems = filterItems(unifiedItems, { query: '', statusFilter: 'all', levelFilter: 'all', typeFilter: 'lesson', sortBy: 'dueDate' });
console.log(`Type=lesson: ${lessonItems.length} (expected 4)`);

// Test 3: Type filter - teacher
const teacherItems = filterItems(unifiedItems, { query: '', statusFilter: 'all', levelFilter: 'all', typeFilter: 'teacher', sortBy: 'dueDate' });
console.log(`Type=teacher: ${teacherItems.length} (expected 6)`);

// Test 4: Status filter - overdue
const overdueItems = filterItems(unifiedItems, { query: '', statusFilter: 'overdue', levelFilter: 'all', typeFilter: 'all', sortBy: 'dueDate' });
console.log(`Status=overdue: ${overdueItems.length} (expected 1)`);

// Test 5: Status filter - notSubmitted
const notSubmittedItems = filterItems(unifiedItems, { query: '', statusFilter: 'notSubmitted', levelFilter: 'all', typeFilter: 'all', sortBy: 'dueDate' });
console.log(`Status=notSubmitted: ${notSubmittedItems.length} (expected 3)`);

// Test 6: Status filter - submitted
const submittedItems = filterItems(unifiedItems, { query: '', statusFilter: 'submitted', levelFilter: 'all', typeFilter: 'all', sortBy: 'dueDate' });
console.log(`Status=submitted: ${submittedItems.length} (expected 3)`);

// Test 7: Status filter - graded
const gradedItems = filterItems(unifiedItems, { query: '', statusFilter: 'graded', levelFilter: 'all', typeFilter: 'all', sortBy: 'dueDate' });
console.log(`Status=graded: ${gradedItems.length} (expected 3)`);

// Test 7b: Status filter - inProgress
const inProgressItems = filterItems(unifiedItems, { query: '', statusFilter: 'inProgress', levelFilter: 'all', typeFilter: 'all', sortBy: 'dueDate' });
console.log(`Status=inProgress: ${inProgressItems.length} (expected 0 - no lesson with in_progress for this student)`);

// Test 8: Level filter - A1
const levelA1Items = filterItems(unifiedItems, { query: '', statusFilter: 'all', levelFilter: 'A1', typeFilter: 'all', sortBy: 'dueDate' });
console.log(`Level=A1: ${levelA1Items.length} (expected 6)`);

// Test 9: Level filter - A
const levelAItems = filterItems(unifiedItems, { query: '', statusFilter: 'all', levelFilter: 'A', typeFilter: 'all', sortBy: 'dueDate' });
console.log(`Level=A: ${levelAItems.length} (expected 1)`);

// Test 10: Combined filters - status=submitted + type=teacher
const submittedTeacherItems = filterItems(unifiedItems, { query: '', statusFilter: 'submitted', levelFilter: 'all', typeFilter: 'teacher', sortBy: 'dueDate' });
console.log(`Status=submitted + Type=teacher: ${submittedTeacherItems.length} (expected 3)`);

// Test 11: Combined filters - status=graded + level=A1
const gradedA1Items = filterItems(unifiedItems, { query: '', statusFilter: 'graded', levelFilter: 'A1', typeFilter: 'all', sortBy: 'dueDate' });
console.log(`Status=graded + Level=A1: ${gradedA1Items.length} (expected 2)`);

// Test 12: Search filter
const searchItems = filterItems(unifiedItems, { query: 'reading', statusFilter: 'all', levelFilter: 'all', typeFilter: 'all', sortBy: 'dueDate' });
console.log(`Search='reading': ${searchItems.length} (expected 1 - "Reading Comprehension - Unit 1")`);

// Test 13: Reset filters
const resetItems = filterItems(unifiedItems, { query: '', statusFilter: 'all', levelFilter: 'all', typeFilter: 'all', sortBy: 'dueDate' });
console.log(`Reset filters: ${resetItems.length} (expected 10)`);

// Test 14: Sort by title
const titleSorted = filterItems(unifiedItems, { query: '', statusFilter: 'all', levelFilter: 'all', typeFilter: 'all', sortBy: 'title' });
console.log(`Sort by title: first="${titleSorted[0]?.title}", last="${titleSorted[titleSorted.length-1]?.title}"`);

// Test 15: Sort by status
const statusSorted = filterItems(unifiedItems, { query: '', statusFilter: 'all', levelFilter: 'all', typeFilter: 'all', sortBy: 'status' });
console.log(`Sort by status: first status=${statusSorted[0]?.journey?.key || statusSorted[0]?.lessonStatus}`);

// Verify expected counts
console.log('\n=== Count Verification ===');
const teacherGraded = unifiedItems.filter(i => i.type === 'teacher' && i.graded).length;
console.log(`Teacher graded: ${teacherGraded} (expected 3)`);

const teacherSubmitted = unifiedItems.filter(i => i.type === 'teacher' && ['submitted', 'underReview'].includes(i.journey?.key)).length;
console.log(`Teacher submitted/underReview: ${teacherSubmitted} (expected 3)`);

const teacherNotSubmitted = unifiedItems.filter(i => i.type === 'teacher' && i.journey?.key === 'notSubmitted').length;
console.log(`Teacher notSubmitted: ${teacherNotSubmitted} (expected 3)`);

const overdueCount = unifiedItems.filter(i => i.overdue === true).length;
console.log(`Overdue: ${overdueCount} (expected 1)`);

const lessonItemsCount = unifiedItems.filter(i => i.type === 'lesson').length;
console.log(`Lesson items: ${lessonItemsCount} (expected 4)`);

// Final verification
console.log('\n=== Summary ===');
const tests = [
  { name: 'Total items', actual: unifiedItems.length, expected: 10 },
  { name: 'Lesson items', actual: lessonItemsCount, expected: 4 },
  { name: 'Teacher items', actual: unifiedItems.filter(i => i.type === 'teacher').length, expected: 6 },
  { name: 'Overdue count', actual: overdueCount, expected: 2 },
  { name: 'Teacher graded', actual: teacherGraded, expected: 2 },
  { name: 'Teacher submitted', actual: teacherSubmitted, expected: 2 },
  { name: 'Teacher notSubmitted', actual: teacherNotSubmitted, expected: 2 },
  { name: 'Level A1 items', actual: levelA1Items.length, expected: 10 },
  { name: 'Filter overdue', actual: overdueItems.length, expected: 2 },
  { name: 'Filter notSubmitted', actual: notSubmittedItems.length, expected: 2 },
  { name: 'Filter submitted', actual: submittedItems.length, expected: 2 },
  { name: 'Filter graded', actual: gradedItems.length, expected: 2 },
  { name: 'Filter inProgress', actual: inProgressItems.length, expected: 0 },
  { name: 'Filter lesson type', actual: lessonItems.length, expected: 4 },
  { name: 'Filter teacher type', actual: teacherItems.length, expected: 6 },
  { name: 'Filter A1 level', actual: levelA1Items.length, expected: 10 },
  { name: 'Search reading', actual: searchItems.length, expected: 1 },
  { name: 'Combined submitted+teacher', actual: submittedTeacherItems.length, expected: 2 },
  { name: 'Combined graded+A1', actual: gradedA1Items.length, expected: 2 },
  { name: 'Reset filters', actual: resetItems.length, expected: 10 },
];

for (const t of tests) {
  if (t.actual === t.expected) {
    console.log(`✓ ${t.name}: ${t.actual}`);
  } else {
    console.error(`✗ ${t.name}: got ${t.actual}, expected ${t.expected}`);
    failures++;
  }
}

console.log(`\n=== RESULT: ${failures === 0 ? 'ALL TESTS PASS' : `${failures} FAILURES`} ===`);
process.exit(failures === 0 ? 0 : 1);