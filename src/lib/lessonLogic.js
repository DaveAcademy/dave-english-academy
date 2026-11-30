// lessonLogic.js
// Shared, pure helpers for Lesson Hub V2's progress model. Kept in one place
// so MyLessons.jsx, LessonHub.jsx and the portal home all derive the same
// unlock/status from the same rules - see migration 20261130000000 for the
// SQL side.
//
// Open-access rule (migration 20261130000000 mirrors this file):
//   * every lesson is open to every student - no level/group gate, no
//     teacher-pace gate, no per-level cap, no completion-order gate,
//   * students may study lessons in any order and revisit completed ones,
//   * the storage RLS policy (can_read_lesson_pdf) is the real boundary
//     and now grants the same open access server-side.
// teacherPaceFor/lessonCapFor remain exported because the teacher's pace
// and the per-level cap are still real curriculum data consumed elsewhere
// (game/dictionary content pools server-side; progress dashboards), but
// they no longer restrict lesson access anywhere.

export const LESSON_STATUS = {
  NOT_STARTED: 'not_started',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
};

// Curriculum lesson titles are free-text English content (e.g. "My
// Family"), not a fixed UI vocabulary, so they can't live as a normal
// locale string per key. Instead the 'lessons' namespace carries an
// optional lessonTitles.<lesson_number> override per language - only
// Uzbek defines any (English UI shows the raw curriculum_lessons.title
// as-is, so it never needs an override). Lessons without a translated
// title (not yet seeded, or missing an entry) fall back to the same raw
// English title every language already showed before this existed.
export function translatedLessonTitle(t, lessonNumber, rawTitle) {
  if (lessonNumber == null || !rawTitle) return rawTitle;
  return t(`lessonTitles.${lessonNumber}`, { ns: 'lessons', defaultValue: rawTitle });
}

// Teacher's whole-class coverage for a level (0 when no row exists yet).
// Informational only since open access (20261130000000) - no longer gates
// anything in the Lesson Hub.
export function teacherPaceFor(curriculumProgress, level) {
  return curriculumProgress.find((p) => p.level === level)?.current_lesson_number ?? 0;
}

// Hard per-level ceiling value from curriculum_progress.max_available_lesson.
// Informational only since open access (20261130000000) - game/dictionary
// content pools still read this server-side, but it no longer gates lesson
// access in the UI or in can_read_lesson_pdf.
export function lessonCapFor(curriculumProgress, level) {
  return curriculumProgress?.find((p) => p.level === level)?.max_available_lesson ?? 100000;
}

// Map lesson_number -> progress row for the curriculum lessons the student
// has any progress on. Non-curriculum lessons are skipped (they have no
// stable position to key progression by).
export function progressByLessonNumber(lessonProgress, lessons) {
  const map = {};
  for (const l of lessons) {
    const n = l.curriculum_lessons?.lesson_number;
    if (n == null) continue;
    const row = lessonProgress.find((p) => p.lesson_id === l.id);
    if (row) map[n] = row;
  }
  return map;
}

// Open access (20261130000000): every lesson is unlocked for every student.
// The pace/progress/cap parameters are kept for call-site compatibility and
// intentionally ignored.
export function isLessonUnlocked() {
  return true;
}

// Kept for call-site compatibility. No lesson can be locked anymore, so this
// always returns null (no lock reason).
export function lockReasonFor() {
  return null;
}

// UI status for a lesson: the student's stored status
// (not_started / in_progress / completed). The 'locked' state no longer
// exists. pace/cap parameters are accepted and ignored (open access).
export function lessonStatusFor(lesson, _pace, progressByNum, _cap) {
  const n = lesson?.curriculum_lessons?.lesson_number;
  return progressByNum[n]?.status ?? LESSON_STATUS.NOT_STARTED;
}

// The next lesson the student should open: the first curriculum-ordered
// lesson that is not completed. Returns the lesson row or null when
// everything is done. pace/cap parameters are accepted and ignored.
export function nextUnfinishedLesson(lessons, _pace, progressByNum, filter, _cap) {
  const ordered = [...lessons]
    .filter(filter || (() => true))
    .sort((a, b) => {
      const an = a.curriculum_lessons?.lesson_number;
      const bn = b.curriculum_lessons?.lesson_number;
      if (an != null && bn != null) return an - bn;
      if (an != null) return -1;
      if (bn != null) return 1;
      return new Date(b.created_at) - new Date(a.created_at);
    });
  return ordered.find((l) => progressByNum[l.curriculum_lessons?.lesson_number]?.status !== LESSON_STATUS.COMPLETED) || null;
}

// Lesson streak from completion timestamps: consecutive calendar days with
// at least one completed lesson, counted backward from today (a streak is
// kept alive if the most recent completion was today or yesterday).
export function completionStreak(progressRows) {
  const days = new Set(
    progressRows
      .filter((r) => r.status === LESSON_STATUS.COMPLETED && r.completed_at)
      .map((r) => new Date(r.completed_at).toISOString().slice(0, 10))
  );
  if (days.size === 0) return 0;
  const dayKey = (d) => d.toISOString().slice(0, 10);
  let cursor = new Date();
  if (!days.has(dayKey(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
    if (!days.has(dayKey(cursor))) return 0; // streak already broken
  }
  let streak = 0;
  while (days.has(dayKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}
