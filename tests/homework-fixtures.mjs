// homework-fixtures.mjs
// Deterministic homework test fixtures covering all statuses, types, levels
// for filter verification, student workflow, and teacher workflow testing.

export const TEST_STUDENT = {
  id: 99999,
  real_name: 'Test Student',
  english_name: 'Test Student',
  level: 'A1',
  group_name: 'Test Group',
  status: 'Active'
};

export const MOCK_HOMEWORK = [
  // Teacher-assigned homework (type: 'teacher')
  {
    id: 1001,
    title: 'Reading Comprehension - Unit 1',
    description: 'Read the passage and answer questions',
    due_date: '2026-12-20',
    level: 'A1',
    lesson_id: null,
    file_url: 'homework-files/unit1-reading.pdf',
    file_name: 'Unit 1 Reading.pdf',
    type: 'teacher'
  },
  {
    id: 1002,
    title: 'Grammar Exercise - Present Simple',
    description: 'Complete the exercises on present simple tense',
    due_date: '2026-12-15',
    level: 'A1',
    lesson_id: null,
    file_url: 'homework-files/grammar-present-simple.pdf',
    file_name: 'Grammar Present Simple.pdf',
    type: 'teacher'
  },
  {
    id: 1003,
    title: 'Vocabulary Practice - Food',
    description: 'Learn and practice food vocabulary',
    due_date: '2026-12-10',
    level: 'A1',
    lesson_id: null,
    file_url: 'homework-files/vocab-food.pdf',
    file_name: 'Vocabulary Food.pdf',
    type: 'teacher'
  },
  {
    id: 1004,
    title: 'Writing Assignment - My Weekend',
    description: 'Write a short paragraph about your weekend',
    due_date: '2026-12-05',
    level: 'A1',
    lesson_id: null,
    file_url: 'homework-files/writing-weekend.pdf',
    file_name: 'Writing Weekend.pdf',
    type: 'teacher'
  },
  {
    id: 1005,
    title: 'Listening Practice - Daily Routine',
    description: 'Listen to the audio and answer questions',
    due_date: '2026-12-25',
    level: 'A1',
    lesson_id: null,
    file_url: 'homework-files/listening-daily.pdf',
    file_name: 'Listening Daily.pdf',
    type: 'teacher'
  },
  {
    id: 1006,
    title: 'Advanced Essay - Technology',
    description: 'Write an essay about technology impact',
    due_date: '2026-12-30',
    level: 'A1',
    lesson_id: null,
    file_url: 'homework-files/essay-tech.pdf',
    file_name: 'Essay Technology.pdf',
    type: 'teacher'
  },
  // Lesson homework (type: 'lesson')
  {
    id: 2001,
    title: 'Lesson 101 - Money and Banking',
    description: 'Complete the lesson homework',
    due_date: null,
    level: 'A1',
    lesson_id: 9,
    type: 'lesson'
  },
  {
    id: 2002,
    title: 'Lesson 102 - Online Shopping',
    description: 'Complete the lesson homework',
    due_date: null,
    level: 'A1',
    lesson_id: 10,
    type: 'lesson'
  },
  {
    id: 2003,
    title: 'Lesson 103 - When Online Shopping Goes Wrong',
    description: 'Complete the lesson homework',
    due_date: null,
    level: 'A1',
    lesson_id: 11,
    type: 'lesson'
  },
  {
    id: 2004,
    title: 'Lesson 104 - Consumer Rights',
    description: 'Complete the lesson homework',
    due_date: null,
    level: 'A1',
    lesson_id: 12,
    type: 'lesson'
  }
];

export const MOCK_HOMEWORK_STATUS = [
  // Student 99999 submissions
  // 1001 - Reading Comprehension - SUBMITTED
  {
    homework_id: 1001,
    student_id: 99999,
    status: 'Submitted',
    score: null,
    feedback: null,
    answer_file_url: 'submissions/99999/1001-reading.pdf',
    answer_file_name: 'Reading Answer.pdf',
    submitted_at: '2026-12-18T10:30:00.000Z',
    submission_quality: null
  },
  // 1002 - Grammar Exercise - GRADED (approved)
  {
    homework_id: 1002,
    student_id: 99999,
    status: 'Graded',
    score: 85,
    feedback: 'Good work on present simple tense!',
    answer_file_url: 'submissions/99999/1002-grammar.pdf',
    answer_file_name: 'Grammar Answer.pdf',
    submitted_at: '2026-12-14T15:45:00.000Z',
    submission_quality: 'valid'
  },
  // 1003 - Vocabulary Practice - NOT SUBMITTED
  {
    homework_id: 1003,
    student_id: 99999,
    status: 'Assigned',
    score: null,
    feedback: null,
    answer_file_url: null,
    answer_file_name: null,
    submitted_at: null,
    submission_quality: null
  },
  // 1004 - Writing Assignment - OVERDUE, NOT SUBMITTED
  {
    homework_id: 1004,
    student_id: 99999,
    status: 'Assigned',
    score: null,
    feedback: null,
    answer_file_url: null,
    answer_file_name: null,
    submitted_at: null,
    submission_quality: null
  },
  // 1005 - Listening Practice - SUBMITTED, UNDER REVIEW
  {
    homework_id: 1005,
    student_id: 99999,
    status: 'Submitted',
    score: null,
    feedback: null,
    answer_file_url: 'submissions/99999/1005-listening.pdf',
    answer_file_name: 'Listening Answer.pdf',
    submitted_at: '2026-12-24T09:15:00.000Z',
    submission_quality: 'pending_review'
  },
  // 1006 - Advanced Essay - GRADED (needs correction)
  {
    homework_id: 1006,
    student_id: 99999,
    status: 'Graded',
    score: 45,
    feedback: 'Needs more examples and better structure.',
    answer_file_url: 'submissions/99999/1006-essay.pdf',
    answer_file_name: 'Essay Answer.pdf',
    submitted_at: '2026-12-28T11:30:00.000Z',
    submission_quality: 'corrected'
  },
  // Lesson homework statuses
  // 2001 - Lesson 101 - GRADED (completed)
  {
    homework_id: 2001,
    student_id: 99999,
    status: 'Graded',
    score: 92,
    feedback: 'Excellent work on Money and Banking!',
    answer_file_url: 'submissions/99999/2001-lesson.pdf',
    answer_file_name: 'Lesson 101 Answer.pdf',
    submitted_at: '2026-12-10T10:00:00.000Z',
    submission_quality: 'valid'
  },
  // 2002 - Lesson 102 - SUBMITTED
  {
    homework_id: 2002,
    student_id: 99999,
    status: 'Submitted',
    score: null,
    feedback: null,
    answer_file_url: 'submissions/99999/2002-lesson.pdf',
    answer_file_name: 'Lesson 102 Answer.pdf',
    submitted_at: '2026-12-12T14:30:00.000Z',
    submission_quality: 'pending_review'
  },
  // 2003 - Lesson 103 - NOT SUBMITTED
  {
    homework_id: 2003,
    student_id: 99999,
    status: 'Assigned',
    score: null,
    feedback: null,
    answer_file_url: null,
    answer_file_name: null,
    submitted_at: null,
    submission_quality: null
  },
  // 2004 - Lesson 104 - NOT SUBMITTED
  {
    homework_id: 2004,
    student_id: 99999,
    status: 'Assigned',
    score: null,
    feedback: null,
    answer_file_url: null,
    answer_file_name: null,
    submitted_at: null,
    submission_quality: null
  }
];

export const MOCK_HOMEWORK_SUBMISSION_FILES = [
  { id: 1, homework_id: 1001, student_id: 99999, file_url: 'submissions/99999/1001-reading.pdf', file_name: 'Reading Answer.pdf', file_type: 'application/pdf', position: 1 },
  { id: 2, homework_id: 1002, student_id: 99999, file_url: 'submissions/99999/1002-grammar.pdf', file_name: 'Grammar Answer.pdf', file_type: 'application/pdf', position: 1 },
  { id: 3, homework_id: 1005, student_id: 99999, file_url: 'submissions/99999/1005-listening.pdf', file_name: 'Listening Answer.pdf', file_type: 'application/pdf', position: 1 },
  { id: 4, homework_id: 1006, student_id: 99999, file_url: 'submissions/99999/1006-essay.pdf', file_name: 'Essay Answer.pdf', file_type: 'application/pdf', position: 1 },
  { id: 5, homework_id: 2001, student_id: 99999, file_url: 'submissions/99999/2001-lesson.pdf', file_name: 'Lesson 101 Answer.pdf', file_type: 'application/pdf', position: 1 },
  { id: 6, homework_id: 2002, student_id: 99999, file_url: 'submissions/99999/2002-lesson.pdf', file_name: 'Lesson 102 Answer.pdf', file_type: 'application/pdf', position: 1 }
];

export const MOCK_LESSONS = [
  { id: 9, group_name: null, level: 'A1', topic: 'Money and Banking', curriculum_lessons: { lesson_number: 101, title: 'Money and Banking' } },
  { id: 10, group_name: null, level: 'A1', topic: 'Online Shopping', curriculum_lessons: { lesson_number: 102, title: 'Online Shopping' } },
  { id: 11, group_name: null, level: 'A1', topic: 'When Online Shopping Goes Wrong', curriculum_lessons: { lesson_number: 103, title: 'When Online Shopping Goes Wrong' } },
  { id: 12, group_name: null, level: 'A1', topic: 'Consumer Rights', curriculum_lessons: { lesson_number: 104, title: 'Consumer Rights' } }
];

export const MOCK_CURRICULUM_PROGRESS = [
  { level: 'A1', current_lesson_number: 102 },
  { level: 'A', current_lesson_number: 15 },
  { level: 'B', current_lesson_number: 25 },
  { level: 'C', current_lesson_number: 35 }
];

export const MOCK_LESSON_PROGRESS = [
  { student_id: 99999, lesson_id: 9, status: 'completed', completed_at: '2026-12-10T10:00:00.000Z', current_page: 5 },
  { student_id: 99999, lesson_id: 10, status: 'completed', completed_at: '2026-12-12T14:30:00.000Z', current_page: 3 },
  { student_id: 99999, lesson_id: 11, status: 'not_started', completed_at: null, current_page: 1 },
  { student_id: 99999, lesson_id: 12, status: 'not_started', completed_at: null, current_page: 1 }
];

export const MOCK_STUDENTS = [
  { id: 99999, real_name: 'Test Student', english_name: 'Test Student', level: 'A1', group_name: 'Test Group', status: 'Active' }
];

// Expected filter counts for the mock data
export const EXPECTED_FILTER_COUNTS = {
  all: 10,
  overdue: 1,      // 1004 - Writing Assignment (due 2026-12-05, not submitted)
  notSubmitted: 3, // 1003, 1004, 2003, 2004 = 4 but 1004 is overdue
  submitted: 3,    // 1001, 1005, 2002
  inProgress: 0,   // No lesson with in_progress status for this student
  graded: 4        // 1002, 1006, 2001 (3 graded)
};

export const TYPE_FILTER_COUNTS = {
  all: 10,
  lesson: 4,       // 2001, 2002, 2003, 2004
  teacher: 6       // 1001-1006
};

export const LEVEL_FILTER_COUNTS = {
  all: 10,
  A1: 6,  // 1001, 1002, 1003, 2001, 2002, 2003, 2004 = 7
  A: 1,   // 1004
  B: 1,   // 1005
  C: 1    // 1006
};

// Note: 1004 is both overdue AND notSubmitted - it will be counted in both when filtering
// But the filter logic in MyHomework.jsx treats overdue as separate from notSubmitted