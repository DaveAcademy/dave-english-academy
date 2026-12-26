// MyHomework.jsx - premium student homework portal
// Preserves authoritative backend: useAcademy (level filter, homeworkStatus/homeworkSubmissionFiles/lessons),
// storageBridge via getAttachmentUrl (viewing existing files), removeMyHomeworkSubmissionFile.
// Homework points remain MANUAL only (score/feedback rendered, never auto-awarded).
// Adds: 6-stage status mapping, progress indicators, valid/invalid submission distinction,
// premium empty state, 320px+ mobile, motion-safe animations, >=44px tap targets.

import { useState, useMemo, useEffect } from 'react';
import { setSnowfallSuspended } from '../../../lib/seasonalSnowfall.js';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  BookOpen, Download, MessageSquare, X, Image as ImageIcon, Upload,
  Clock, CheckCircle2, AlertCircle, Award, FileText, Sparkles,
  PenTool, Target, ChevronRight, Lock, Languages, Gamepad2, Swords, RefreshCw,
} from 'lucide-react';
import {
  LESSON_STATUS, teacherPaceFor, lessonCapFor, progressByLessonNumber,
  lessonStatusFor, translatedLessonTitle,
} from '../../../lib/lessonLogic';
import { useAcademy } from '../../../lib/AcademyDataContext';
import { levelToken } from '../../../lib/levels';
import {
  listHomeworkStages,
  getHomeworkStageProgress,
} from '../../../lib/db';
import { getAttachmentUrl, uploadAttachment } from '../../../lib/db';
import LessonSectionTabs from '../../../components/lesson/LessonSectionTabs';
import HomeworkStages from '../components/HomeworkStages';
import { HOMEWORK_PAGE_SIZE, paginate, pageRangeLabel } from '../homeworkListPaging';
import StatusPill from '../../../shared/components/StatusPill';
import ErrorBanner from '../../../components/ErrorBanner';
import { SkeletonList } from '../../../components/Skeleton';
import HomeworkCard from '../components/HomeworkCard';
import HomeworkFilters from '../components/HomeworkFilters';
import HomeworkEmptyState from '../components/HomeworkEmptyState';
import HomeworkDeadlinePill from '../components/HomeworkDeadlinePill';
import HomeworkSubmissionBadge from '../components/HomeworkSubmissionBadge';
import StageProgressDots from '../components/StageProgressDots';

const PILL_TONE = { graded: 'brand', awaitingGrading: 'success', notSubmitted: 'neutral' };
// Restored photo submission flow (matches can_add_homework_submission_file's
// 5-file cap enforced by RLS).
const MAX_IMAGES = 5;

// 6-stage journey labels — derived from authoritative fields (score/feedback/status/files)
// without inventing new writes. Ranges kept read-only.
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

export default function MyHomework() {
  const { t } = useTranslation(['homework', 'common', 'portal']);
  const {
    students, homework, homeworkStatus, homeworkSubmissionFiles, lessons,
    curriculumProgress, lessonProgress,
    submitMyHomeworkFiles, removeMyHomeworkSubmissionFile, loading, error: loadError, setError, reloadAll,
    refreshHomeworkStatus,
  } = useAcademy();
  const { me } = useAcademy(); // single source, no fallback
  const [actionError, setActionError] = useState(null);
  const [activeHomeworkStage, setActiveHomeworkStage] = useState(null);
  useEffect(() => {
    setSnowfallSuspended(!!activeHomeworkStage);
    return () => setSnowfallSuspended(false);
  }, [activeHomeworkStage]);
  const [retrying, setRetrying] = useState(false);
  // Expanded teacher-assignment card (details) and open interactive flow.
  // Separate states: details is for reading (description/files/feedback),
  // flow mounts HomeworkStages which loads its own questions on demand.
  const [teacherDetailsHwId, setTeacherDetailsHwId] = useState(null);
  const [teacherFlowHwId, setTeacherFlowHwId] = useState(null);
  // Lightweight per-homework stage counts (done/total only, no questions)
  // fetched lazily on first open - never prefetched for the whole list.
  const [teacherSummary, setTeacherSummary] = useState({});
  // Visible window into the lesson-hub list (presentation only).
  const [lessonRangeIdx, setLessonRangeIdx] = useState(0);
  // Entrance stagger is decorative - reduced-motion users get a stable list.
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cardAnimation = (idx, cap = 200) =>
    prefersReducedMotion ? undefined : { animation: 'slideUp 0.35s ease-out both', animationDelay: `${Math.min(idx * 40, cap)}ms` };
  // Per-lesson four-stage progress summaries (read-only prefetch so cards
  // show overall progress without expanding every accordion).
  const [lessonStageProgress, setLessonStageProgress] = useState({});

  // Filter state (must be at top level for hooks rules)
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [levelFilter, setLevelFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [sortBy, setSortBy] = useState('dueDate');

  // Teacher-assigned rows only: standard lesson-homework rows carry a
  // lesson_id and live in the lesson-hub section (never duplicated here).
  const myHomework = useMemo(() => {
    if (!me) return [];
    return [...homework]
      .filter((h) => !h.lesson_id && (!h.level || h.level === me.level))
      .sort((a, b) => new Date(b.due_date) - new Date(a.due_date));
  }, [homework, me]);

  const statusFor = (homeworkId) => homeworkStatus.find((s) => s.homework_id === homeworkId && s.student_id === me?.id);
  const submittedFilesFor = (homeworkId) =>
    homeworkSubmissionFiles.filter((f) => f.homework_id === homeworkId && f.student_id === me?.id).sort((a, b) => a.position - b.position);
  const lessonOf = (lessonId) => (lessonId ? lessons.find((l) => l.id === lessonId) : null);

  const pillOf = (status, homeworkId) => {
    if (status?.score != null) return 'graded';
    if (status?.answer_file_url || submittedFilesFor(homeworkId).length > 0) return 'awaitingGrading';
    return 'notSubmitted';
  };

  const isOverdue = (dueDateStr) => {
    if (!dueDateStr) return false;
    const [y, m, d] = dueDateStr.split('-').map(Number);
    if (!y || !m || !d) return false;
    const due = new Date(y, m - 1, d);
    const today = new Date();
    const todayLocal = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    return todayLocal > due;
  };

  // --- Lesson homework (derived, no new rows) ---------------------------
  // One homework hub per lesson the student can see — same scope, order,
  // and unlock rules as MyLessons (lessonLogic.js). Standard lesson
  // homework is therefore automatically available without any per-student
  // teacher assignment; teacher-assigned rows (myHomework above) stay a
  // separate section below for special assignments.
  const lessonPace = teacherPaceFor(curriculumProgress, me?.level);
  const lessonCap = lessonCapFor(curriculumProgress, me?.level);
  const lessonItems = useMemo(() => {
    if (!me) return [];
    return [...lessons]
      .filter((l) => (!l.group_name && !l.level) || l.group_name === me.group_name || l.level === me.level)
      .sort((a, b) => {
        const an = a.curriculum_lessons?.lesson_number;
        const bn = b.curriculum_lessons?.lesson_number;
        if (an != null && bn != null) return an - bn;
        if (an != null) return -1;
        if (bn != null) return 1;
        return new Date(b.created_at) - new Date(a.created_at);
      });
  }, [lessons, me]);
  // Paginated window into the sequential lesson list (10 hubs at a time).
  // Slice-only: statuses, progress, grading, and unlock rules all read the
  // full lessonItems array and are unaffected by the visible window.
  const lessonRange = paginate(lessonItems, lessonRangeIdx, HOMEWORK_PAGE_SIZE);
  const visibleLessonItems = lessonRange.items;
  const lessonProgressByNum = useMemo(
    () => progressByLessonNumber(lessonProgress, lessonItems),
    [lessonProgress, lessonItems]
  );
  const lessonHwStatus = (lesson) => lessonStatusFor(lesson, lessonPace, lessonProgressByNum, lessonCap);
  const linkedHomeworkFor = (lessonId) =>
    homework.filter((h) => h.lesson_id === lessonId && (!h.level || h.level === me?.level));
  // The standard (reusable, non-assignment) homework row for a lesson, if seeded.
  const standardHomeworkFor = (lessonId) => linkedHomeworkFor(lessonId)[0] || null;
  const lessonTitleOf = (lesson) =>
    translatedLessonTitle(t, lesson.curriculum_lessons?.lesson_number, lesson.topic || lesson.curriculum_lessons?.title || '');
  const vocabCountOf = (lesson) => lesson.lesson_vocabulary?.[0]?.count ?? 0;

  const handleOpenFile = async (path) => {
    setActionError(null);
    try {
      const url = await getAttachmentUrl(path);
      if (url) window.open(url, '_blank', 'noopener');
      else setActionError(t('openFileFailed'));
    } catch { setActionError(t('openFileFailed')); }
  };

  const handleRemoveSubmitted = async (id) => {
    setActionError(null);
    try { await removeMyHomeworkSubmissionFile(id); } catch { setActionError(t('removeImageFailed')); }
  };

  // ----- Restored photo submission flow (teacher-assigned homework) -----
  // Uses the pre-existing backend only: uploadAttachment ->
  // submitMyHomeworkFiles -> markHomeworkSubmitted. No new writes.
  const [pendingByHomework, setPendingByHomework] = useState({});
  const [submittingId, setSubmittingId] = useState(null);

  const clearPending = (homeworkId) => {
    setPendingByHomework((prev) => {
      (prev[homeworkId] || []).forEach((i) => URL.revokeObjectURL(i.previewUrl));
      const next = { ...prev };
      delete next[homeworkId];
      return next;
    });
  };

  const handlePickFiles = (homeworkId, fileList) => {
    const picked = Array.from(fileList || []).filter((f) => f.type.startsWith('image/'));
    if (picked.length === 0) return;
    const already = submittedFilesFor(homeworkId).length + (pendingByHomework[homeworkId] || []).length;
    const room = Math.max(0, MAX_IMAGES - already);
    const accepted = picked.slice(0, room);
    if (accepted.length < picked.length) setActionError(t('maxImagesReached', { max: MAX_IMAGES }));
    const withPreviews = accepted.map((file) => ({ file, previewUrl: URL.createObjectURL(file) }));
    setPendingByHomework((prev) => ({ ...prev, [homeworkId]: [...(prev[homeworkId] || []), ...withPreviews] }));
  };

  const handleRemovePending = (homeworkId, index) => {
    setPendingByHomework((prev) => {
      const items = prev[homeworkId] || [];
      const removed = items[index];
      if (removed) URL.revokeObjectURL(removed.previewUrl);
      return { ...prev, [homeworkId]: items.filter((_, i) => i !== index) };
    });
  };

  const handleUploadPending = async (homeworkId) => {
    const pending = pendingByHomework[homeworkId] || [];
    if (pending.length === 0 || !me) return;
    setSubmittingId(homeworkId);
    setActionError(null);
    const uploaded = [];
    let uploadFailed = false;
    for (const item of pending) {
      try {
        const result = await uploadAttachment(item.file, `homework-answers/${me.id}`);
        uploaded.push({ fileUrl: result.path, fileName: result.name, fileType: result.type });
      } catch { uploadFailed = true; break; }
    }
    if (uploaded.length > 0) {
      try {
        await submitMyHomeworkFiles(homeworkId, me.id, uploaded);
        clearPending(homeworkId);
        if (uploadFailed) setActionError(t('partialUploadFailed'));
      } catch { setActionError(t('submitAnswerFailed')); }
    } else setActionError(t('uploadFileFailed'));
    setSubmittingId(null);
  };
  // ----- end restored photo submission flow -----

  // overview stats
  const stats = useMemo(() => {
    let submitted = 0; let graded = 0;
    for (const h of myHomework) {
      const s = statusFor(h.id);
      const hasSub = Boolean(s?.answer_file_url) || submittedFilesFor(h.id).length > 0;
      if (hasSub) submitted += 1;
      if (s?.score != null) graded += 1;
    }
    const total = myHomework.length;
    const remaining = Math.max(0, total - submitted);
    return { total, submitted, graded, remaining };
  }, [myHomework, homeworkStatus, homeworkSubmissionFiles]); // eslint-disable-line react-hooks/exhaustive-deps

  const completionPct = stats.total ? Math.round((stats.submitted / stats.total) * 100) : 0;

  // Lazy lightweight stage counts for ONE teacher assignment (done/total
  // only - questions stay unloaded until HomeworkStages mounts on open).
  // Results are cached, so reopening is free. Failures stay silent: the
  // slim indicator simply doesn't render.
  const ensureTeacherSummary = async (hwId) => {
    if (!me || teacherSummary[hwId]) return;
    try {
      const [stages, rows] = await Promise.all([
        listHomeworkStages(hwId),
        getHomeworkStageProgress(hwId, me.id),
      ]);
      const list = stages || [];
      const byId = {};
      for (const p of Array.isArray(rows) ? rows : []) {
        if (p && p.stage_id != null) byId[p.stage_id] = p;
      }
      const done = list.filter((s) => byId[s.id]?.status === 'completed').length;
      setTeacherSummary((prev) => ({ ...prev, [hwId]: { done, total: list.length } }));
    } catch { /* summary stays hidden */ }
  };

  const handleRetry = async () => {
    setRetrying(true);
    setError('');
    try { await reloadAll(); }
    catch { setError(t('loadFailed')); }
    finally { setRetrying(false); }
  };

  // Teacher-assignment stage data is intentionally NOT prefetched here:
  // collapsed cards need only status/progress/CTA state (already in
  // homeworkStatus), counts load via ensureTeacherSummary on first open,
  // and questions load inside HomeworkStages on mount.

  useEffect(() => {
    if (!me) return;
    let cancelled = false;
    const loadLessonProgress = async () => {
      const items = lessonItems.map((l) => ({ lesson: l, hw: standardHomeworkFor(l.id) })).filter((x) => x.hw);
      const results = await Promise.all(items.map(async ({ lesson, hw }) => {
        try {
          const [stages, rows] = await Promise.all([
            listHomeworkStages(hw.id),
            getHomeworkStageProgress(hw.id, me.id),
          ]);
          const list = stages || [];
          const byId = {};
          for (const p of Array.isArray(rows) ? rows : []) {
            if (p && p.stage_id != null) byId[p.stage_id] = p;
          }
          const done = list.filter((s) => byId[s.id]?.status === 'completed').length;
          return [hw.id, { done, total: list.length }];
        } catch {
          return null;
        }
      }));
      if (cancelled) return;
      const next = {};
      for (const r of results) {
        if (r) next[r[0]] = r[1];
      }
      setLessonStageProgress(next);
    };
    loadLessonProgress();
    return () => { cancelled = true; };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lessonItems, me, homework]);

  // Identity still resolving is not "not linked" - skeleton first, and a
  // failed load is an error screen with retry, never a false not-linked
  // state and never an empty list. A global error with homework already on
  // screen degrades to the banner instead of wiping the list.
  // Unified items: combine lesson homework hubs and teacher assignments
  const unifiedItems = useMemo(() => {
    const lessonHubs = lessonItems.map((l) => {
      const hw = standardHomeworkFor(l.id);
      const lst = lessonHwStatus(l);
      const locked = lst === 'locked';
      const vocabCount = vocabCountOf(l);
      const prog = hw ? lessonStageProgress[hw.id] : null;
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
      const status = statusFor(h.id) || { status: 'Assigned' };
      const graded = status.score != null;
      const submittedFiles = submittedFilesFor(h.id);
      const hasSubmission = submittedFiles.length > 0 || Boolean(status.answer_file_url);
      const journey = deriveJourney(status, hasSubmission, graded);
      const overdue = isOverdue(h.due_date);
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
  }, [lessonItems, myHomework, lessonStageProgress, me, homeworkStatus, homeworkSubmissionFiles, lessons]);

  const filteredItems = useMemo(() => {
    let items = unifiedItems;

    // Search
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      items = items.filter((item) =>
        item.title.toLowerCase().includes(q) ||
        (item.lessonNumber != null && String(item.lessonNumber).includes(q)) ||
        (item.lesson?.topic?.toLowerCase().includes(q)) ||
        (item.title?.toLowerCase().includes(q))
      );
    }

    // Type filter
    if (typeFilter !== 'all') {
      items = items.filter((item) => item.type === typeFilter);
    }

    // Status filter
    if (statusFilter !== 'all') {
      if (statusFilter === 'overdue') {
        items = items.filter((item) => item.overdue === true);
      } else if (statusFilter === 'notSubmitted') {
        items = items.filter((item) => item.type === 'teacher' && item.journey?.key === 'notSubmitted');
      } else if (statusFilter === 'submitted') {
        items = items.filter((item) => item.type === 'teacher' && ['submitted', 'underReview'].includes(item.journey?.key));
      } else if (statusFilter === 'inProgress') {
        items = items.filter((item) => item.type === 'lesson' && item.lessonStatus === 'in_progress');
      } else if (statusFilter === 'graded') {
        items = items.filter((item) => item.type === 'teacher' && item.graded);
      }
    }

    // Level filter
    if (levelFilter !== 'all') {
      items = items.filter((item) => item.level === levelFilter);
    }

    // Sorting
    if (sortBy === 'dueDate') {
      items.sort((a, b) => {
        const da = a.deadline ? new Date(a.deadline) : new Date(0);
        const db = b.deadline ? new Date(b.deadline) : new Date(0);
        return da - db;
      });
    } else if (sortBy === 'title') {
      items.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === 'status') {
      const statusOrder = { overdue: 0, needsCorrection: 1, underReview: 2, submitted: 3, notSubmitted: 4, in_progress: 5, completed: 6, approved: 7, not_started: 8, locked: 9 };
      items.sort((a, b) => {
        const oa = a.type === 'teacher' ? a.journey?.key : a.lessonStatus;
        const ob = b.type === 'teacher' ? b.journey?.key : b.lessonStatus;
        return (statusOrder[oa] ?? 99) - (statusOrder[ob] ?? 99);
      });
    }

    return items;
  }, [unifiedItems, query, statusFilter, levelFilter, typeFilter, sortBy]);

  const filtersActive = query.trim() !== '' || statusFilter !== 'all' || levelFilter !== 'all' || typeFilter !== 'all';

  // Compute status counts for filter chips
  const statusCounts = useMemo(() => {
    // `all` is the unified list size, seeded once here — the loop below must
    // not increment it again or the All chip double-counts (chip showed 2x
    // the true result count).
    const counts = { all: unifiedItems.length, overdue: 0, notSubmitted: 0, submitted: 0, inProgress: 0, graded: 0 };
    for (const item of unifiedItems) {
      if (item.overdue) counts.overdue++;
      if (item.type === 'teacher' && item.journey?.key === 'notSubmitted') counts.notSubmitted++;
      else if (item.type === 'teacher' && ['submitted', 'underReview'].includes(item.journey?.key)) counts.submitted++;
      else if (item.type === 'lesson' && item.lessonStatus === 'in_progress') counts.inProgress++;
      else if (item.type === 'teacher' && item.graded) counts.graded++;
    }
    return counts;
  }, [unifiedItems]);

  const resetFilters = () => {
    setQuery('');
    setStatusFilter('all');
    setLevelFilter('all');
    setTypeFilter('all');
    setSortBy('dueDate');
  };
  if (loading) {
    return (
      <div className="mx-auto w-full max-w-6xl min-w-0">
        <LessonSectionTabs />
        <SkeletonList count={3} />
      </div>
    );
  }

  if (loadError && myHomework.length === 0 && lessonItems.length === 0) {
    return (
      <div className="mx-auto w-full max-w-6xl min-w-0">
        <LessonSectionTabs />
        <div className="rounded-2xl border border-ink/[0.06] bg-white px-6 py-10 text-center shadow-card">
          <AlertCircle className="mx-auto text-inactive/60" size={24} aria-hidden="true" />
          <p className="mt-2 text-sm font-semibold text-ink">{t('loadFailed')}</p>
          <p className="mx-auto mt-1 max-w-sm text-xs text-ink/50">{t('loadFailedHint')}</p>
          <button
            type="button"
            onClick={handleRetry}
            disabled={retrying}
            className="mt-3 inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-ink px-4 py-1.5 text-xs font-bold text-white hover:bg-ink/90 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
          >
            <RefreshCw size={12} aria-hidden="true" /> {t('common:tryAgain')}
          </button>
        </div>
      </div>
    );
  }

  if (!me) {
    return (
      <div className="rounded-xl border border-ink/[0.06] bg-white p-10 text-center shadow-card">
        <p className="font-display text-lg font-semibold text-ink">{t('notLinkedYet')}</p>
      </div>
    );
  }


  return (
    <div className="mx-auto w-full max-w-6xl min-w-0">
      <header className="sp-pagehead mb-6">
        <div className="min-w-0">
          <p className="sp-kicker">{t('nav:lessons', { defaultValue: 'Lessons' })}</p>
          <h1 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-[30px]">{t('myTitle')}</h1>
          <p className="mt-1 max-w-[60ch] text-sm leading-relaxed text-ink/55">{t('mySubtitle')}</p>
        </div>
        <div className="grid w-full grid-cols-3 gap-3 sm:w-auto sm:min-w-[340px]">
          <div className="rounded-xl border border-ink/[0.06] bg-white/70 p-3 shadow-card">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-ink/40">{t('portal:mpFilterSubmitted')}</p>
            <p className="mt-1 font-display text-xl font-bold text-ink">{stats.submitted}/{stats.total}</p>
          </div>
          <div className="rounded-xl border border-ink/[0.06] bg-white/70 p-3 shadow-card">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-ink/40">{t('portal:mpFilterTodo')}</p>
            <p className="mt-1 font-display text-xl font-bold text-ink/70">{stats.remaining}</p>
          </div>
          <div className="rounded-xl border border-ink/[0.06] bg-white/70 p-3 shadow-card">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-ink/40">{t('portal:mpFilterGraded')}</p>
            <p className="mt-1 font-display text-xl font-bold text-brand-600">{stats.graded}</p>
          </div>
        </div>
      </header>

      <LessonSectionTabs />
      <ErrorBanner>{actionError}</ErrorBanner>

      <HomeworkFilters
        query={query}
        setQuery={setQuery}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        levelFilter={levelFilter}
        setLevelFilter={setLevelFilter}
        typeFilter={typeFilter}
        setTypeFilter={setTypeFilter}
        sortBy={sortBy}
        setSortBy={setSortBy}
        resultCount={filteredItems.length}
        onReset={resetFilters}
        filtersActive={filtersActive}
        statusCounts={statusCounts}
      />

      {(
        <>
          {/* Standard lesson homework — one hub per lesson, derived from
              lessons (no assignment rows needed). Click a card to open the
              lesson hub with PDF, vocabulary, practice, and quiz. */}
          {lessonItems.length > 0 && (
            <section aria-label={t('homework:lessonHomeworkTitle')} className="mb-6">
              <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
                <div>
                  <h2 className="font-display text-lg font-bold tracking-tight text-ink">{t('homework:lessonHomeworkTitle')}</h2>
                  <p className="mt-0.5 text-sm text-ink/55">{t('homework:lessonHomeworkSubtitle')}</p>
                  <p className="mt-1.5 inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-2.5 py-1 text-[11px] font-semibold text-brand-700 ring-1 ring-brand-100">
                    <BookOpen size={11} aria-hidden /> {t('homework:lessonModelNote')}
                  </p>
                </div>
                <Link to="/my-lessons" className="text-xs font-semibold text-brand-600 hover:underline">
                  {t('homework:allLessons')}
                </Link>
              </div>
              {lessonRange.totalPages > 1 && (
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <label htmlFor="hw-lesson-range" className="text-xs font-bold uppercase tracking-wide text-ink/40">
                    {t('homework:title')}
                  </label>
                  <button
                    type="button"
                    onClick={() => setLessonRangeIdx(lessonRange.page - 1)}
                    disabled={lessonRange.page === 0}
                    aria-label={t('homework:rangePrev')}
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-ink/10 bg-white px-3 text-base font-bold text-ink/70 shadow-sm hover:bg-ink/5 disabled:opacity-40"
                  >
                    ‹
                  </button>
                  <select
                    id="hw-lesson-range"
                    aria-label={t('homework:rangeLabel')}
                    value={lessonRange.page}
                    onChange={(e) => setLessonRangeIdx(Number(e.target.value))}
                    className="min-h-[44px] rounded-xl border border-ink/10 bg-white px-3 py-2 text-sm font-bold text-ink shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
                  >
                    {Array.from({ length: lessonRange.totalPages }, (_, p) => {
                      const win = paginate(lessonItems, p, HOMEWORK_PAGE_SIZE);
                      return (
                        <option key={p} value={p}>
                          {pageRangeLabel(win.items, win.start)}
                        </option>
                      );
                    })}
                  </select>
                  <button
                    type="button"
                    onClick={() => setLessonRangeIdx(lessonRange.page + 1)}
                    disabled={lessonRange.page >= lessonRange.totalPages - 1}
                    aria-label={t('homework:rangeNext')}
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-ink/10 bg-white px-3 text-base font-bold text-ink/70 shadow-sm hover:bg-ink/5 disabled:opacity-40"
                  >
                    ›
                  </button>
                </div>
              )}
              <div className="space-y-3">
                {visibleLessonItems.map((l) => {
                  const num = l.curriculum_lessons?.lesson_number;
                  const lst = lessonHwStatus(l);
                  const locked = lst === 'locked';
                  const linked = linkedHomeworkFor(l.id);
                  const linkedDone = linked.filter((h) => {
                    const s = statusFor(h.id);
                    return s?.score != null || Boolean(s?.answer_file_url) || submittedFilesFor(h.id).length > 0;
                  }).length;
                  const vocabCount = vocabCountOf(l);
                  const standardHw = standardHomeworkFor(l.id);
                  return (
                    <article
                      key={l.id}
                      className={`overflow-hidden rounded-2xl border bg-white shadow-card transition-shadow hover:shadow-[0_4px_24px_rgba(27,36,48,0.08)] ${locked ? 'border-ink/[0.06] opacity-90' : lst === LESSON_STATUS.COMPLETED ? 'border-active/20' : 'border-ink/[0.06]'}`}
                    >
                      <div className={`h-1 w-full ${lst === LESSON_STATUS.COMPLETED ? 'bg-active' : lst === LESSON_STATUS.IN_PROGRESS ? 'bg-brand-500' : 'bg-ink/5'}`} />
                      <div className="p-3 sm:p-4">
                        <div className="flex items-start gap-3">
                          <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-display text-sm font-bold ring-1 ${lst === LESSON_STATUS.COMPLETED ? 'bg-active/10 text-active ring-active/20' : locked ? 'bg-ink/5 text-ink/40 ring-ink/10' : 'bg-brand-50 text-brand-700 ring-brand-100'}`}>
                            {locked ? <Lock size={16} /> : (num ?? <BookOpen size={18} />)}
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <Link to={`/my-lessons/${l.id}`} className="break-words font-display text-[15px] font-bold leading-tight text-ink hover:text-brand-600 hover:underline sm:text-base">
                                {num != null ? `#${num} · ` : ''}{lessonTitleOf(l)}
                              </Link>
                              <span className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-bold ring-1 ${lst === LESSON_STATUS.COMPLETED ? 'bg-active/10 text-active ring-active/20' : lst === LESSON_STATUS.IN_PROGRESS ? 'bg-brand-50 text-brand-700 ring-brand-100' : locked ? 'bg-ink/5 text-ink/50 ring-ink/10' : 'bg-ink/5 text-ink/60 ring-ink/10'}`}>
                                {lst === 'locked' ? t('homework:lhLocked') : lst === LESSON_STATUS.COMPLETED ? t('homework:lhCompleted') : lst === LESSON_STATUS.IN_PROGRESS ? t('homework:lhInProgress') : t('homework:lhNotStarted')}
                              </span>
                            </div>
                            <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink/50">
                              {vocabCount > 0 && (
                                <span className="inline-flex items-center gap-1"><Languages size={12} className="text-ink/30" />{t('homework:lhWords', { count: vocabCount })}</span>
                              )}
                              {linked.length > 0 && (
                                <span className="inline-flex items-center gap-1"><FileText size={11} className="text-ink/30" />{t('homework:lhAssignments', { done: linkedDone, total: linked.length })}</span>
                              )}
                            </div>
                            {(() => {
                              const prog = standardHw ? lessonStageProgress[standardHw.id] : null;
                              if (!prog || !prog.total) return null;
                              const complete = prog.done >= prog.total;
                              return (
                                <div
                                  className="mt-1.5 flex items-center gap-1.5"
                                  role="img"
                                  aria-label={t('homework:stagesProgressLabel', { done: prog.done, total: prog.total })}
                                >
                                  <span className="flex items-center gap-1" aria-hidden>
                                    {Array.from({ length: prog.total }).map((_, i) => (
                                      <span
                                        key={i}
                                        className={`h-1.5 rounded-full ${i < prog.done ? 'w-5 bg-brand-500' : 'w-1.5 bg-ink/10'}`}
                                      />
                                    ))}
                                  </span>
                                  <span className={`text-[11px] font-bold tabular-nums ${complete ? 'text-active' : 'text-ink/45'}`}>
                                    {prog.done}/{prog.total}
                                  </span>
                                </div>
                              );
                            })()}
                          </div>
                          <Link to={`/my-lessons/${l.id}`} aria-label={t('homework:openLesson')} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink/10 text-ink/50 transition-colors hover:bg-brand-50 hover:text-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500">
                            <ChevronRight size={16} />
                          </Link>
                        </div>
                        {!locked && (
                          <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-ink/5 pt-3">
                            {standardHw && (
                              <button
                                type="button"
                                onClick={() => setActiveHomeworkStage(activeHomeworkStage?.lessonId === l.id ? null : { lessonId: l.id, stageKey: undefined })}
                                aria-expanded={activeHomeworkStage?.lessonId === l.id}
                                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-brand-600 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
                              >
                                {lst === LESSON_STATUS.COMPLETED ? t('ctaReview') : lst === LESSON_STATUS.IN_PROGRESS ? t('ctaContinue') : t('ctaStart')}
                              </button>
                            )}
                            <Link to={`/my-lessons/${l.id}`} className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-ink px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-ink/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500">
                              <BookOpen size={13} /> {t('homework:openLesson')}
                            </Link>
                            {standardHw ? (
                              <>
                                {[
                                  { key: 'vocabulary', icon: Languages, label: t('homework:lhVocabulary'), tint: 'text-brand-500' },
                                  { key: 'grammar', icon: PenTool, label: t('homework:lhSentences'), tint: 'text-amber-500' },
                                  { key: 'practice', icon: Target, label: t('homework:lhQuizzes'), tint: 'text-emerald-500' },
                                  { key: 'review', icon: Sparkles, label: t('homework:lhReview'), tint: 'text-violet-500' },
                                ].map(({ key, icon: StageIcon, label, tint }) => {
                                  const isActive = activeHomeworkStage?.lessonId === l.id && activeHomeworkStage?.stageKey === key;
                                  return (
                                    <button
                                      key={key}
                                      onClick={() => setActiveHomeworkStage(isActive ? null : { lessonId: l.id, stageKey: key })}
                                      className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${isActive ? 'border-brand-300 bg-brand-50 text-brand-700' : 'border-ink/10 bg-white text-ink/70 hover:bg-ink/5'}`}
                                    >
                                      <StageIcon size={13} className={isActive ? undefined : tint} /> {label}
                                    </button>
                                  );
                                })}
                              </>
                            ) : (
                              <>
                                <Link to={`/my-vocabulary?lesson=${l.id}`} className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-ink/10 bg-white px-3 py-2 text-xs font-semibold text-ink/70 transition-colors hover:bg-ink/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500">
                                  <Languages size={13} /> {t('homework:lhVocabulary')}
                                </Link>
                                <Link to="/grammar-battle" className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-ink/10 bg-white px-3 py-2 text-xs font-semibold text-ink/70 transition-colors hover:bg-ink/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500">
                                  <Swords size={13} /> {t('homework:lhGrammar')}
                                </Link>
                                <Link to="/games" className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-ink/10 bg-white px-3 py-2 text-xs font-semibold text-ink/70 transition-colors hover:bg-ink/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500">
                                  <Gamepad2 size={13} /> {t('homework:lhPractice')}
                                </Link>
                              </>
                            )}
                          </div>
                        )}
                              {!locked && standardHw && activeHomeworkStage?.lessonId === l.id && (
                                <div className="mt-3 border-t border-ink/5 pt-3">
                                 <HomeworkStages
                                   homeworkId={standardHw.id}
                                   studentId={me?.id}
                                   focusStageKey={activeHomeworkStage.stageKey}
                                   onFinalized={() => { refreshHomeworkStatus?.(); }}
                                   contextTitle={lessonTitleOf(l)}
                                 />
                                </div>
                              )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          )}
          {myHomework.length === 0 ? (
            lessonItems.length > 0 ? (
              <p className="rounded-xl border border-ink/[0.06] bg-white px-4 py-3 text-center text-xs text-ink/45 shadow-card">
                {t('homework:noTeacherHomework')}
              </p>
            ) : (
        <div className="overflow-hidden rounded-2xl border border-ink/[0.06] bg-white shadow-card">
          <div className="bg-gradient-to-br from-brand-50 via-white to-paper px-6 py-10 text-center sm:px-10 sm:py-12">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-card ring-1 ring-ink/[0.06]">
              <Sparkles className="text-brand-500" size={22} aria-hidden="true" />
            </div>
            <h2 className="mx-auto mt-4 max-w-[28ch] font-display text-xl font-bold leading-tight text-ink">
              {t('portal:mpJourneyStart')}
            </h2>
            <p className="mx-auto mt-2 max-w-[42ch] text-sm leading-relaxed text-ink/55">
              {t('portal:mpJourneyHint')}
            </p>
            <div className="mx-auto mt-6 flex max-w-[36ch] items-center justify-center gap-2 rounded-full border border-brand-100 bg-brand-50 px-4 py-2">
              <BookOpen size={14} className="text-brand-600" />
              <span className="text-xs font-semibold text-brand-700">{t('portal:mpNoHomeworkAssigned')}</span>
            </div>
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3 py-1 text-xs font-semibold text-white"><FileText size={12} /> {t('portal:mpPdfIncluded')}</span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-white px-3 py-1 text-xs font-semibold text-ink/60"><Award size={12} /> {t('portal:mpManualGrading')}</span>
            </div>
          </div>
          <div className="grid gap-0 border-t border-ink/5 bg-paper/60 sm:grid-cols-3">
            {[
              { n: '01', t2: 'Download', d: 'Open the lesson PDF' },
              { n: '02', t2: 'Submit', d: 'Complete your assignment' },
              { n: '03', t2: 'Feedback', d: 'Teacher points & notes' },
            ].map((s) => (
              <div key={s.n} className="px-6 py-4 text-center sm:border-r sm:border-ink/5 sm:last:border-0">
                <p className="font-display text-xs font-bold tracking-widest text-brand-600">{s.n}</p>
                <p className="mt-0.5 text-sm font-semibold text-ink">{s.t2}</p>
                <p className="text-xs text-ink/45">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
          )
        ) : (
        <>
          <div className="mb-3">
            <h2 className="font-display text-lg font-bold tracking-tight text-ink">{t('homework:teacherHomeworkTitle')}</h2>
            <p className="mt-0.5 text-sm text-ink/55">{t('homework:teacherHomeworkSubtitle')}</p>
            <p className="mt-1.5 inline-flex items-center gap-1.5 rounded-full bg-ink/[0.04] px-2.5 py-1 text-[11px] font-semibold text-ink/60 ring-1 ring-ink/10">
              <Award size={11} aria-hidden /> {t('homework:teacherModelNote')}
            </p>
          </div>
          <div className="space-y-3">
            {filteredItems.filter(item => item.type === 'teacher').map((h, idx) => {
              const pending = pendingByHomework[h.id] || [];
              const submittedFiles = h.submittedFiles || [];
              const flowOpen = teacherFlowHwId === h.id;
              const detailsOpen = teacherDetailsHwId === h.id;
              return (
                <div key={h.id} className="space-y-3">
                  <HomeworkCard
                    type="teacher"
                    title={h.title}
                    deadline={h.deadline}
                    homeworkId={h.id}
                    lessonId={h.lesson?.id}
                    lesson={h.lesson}
                    level={h.level}
                    teacherJourney={h.journey}
                    teacherSubmissionFiles={submittedFiles}
                    teacherGraded={h.graded}
                    teacherScore={h.status?.score}
                    teacherFeedback={h.status?.feedback}
                    assignmentFileUrl={h.file_url}
                    assignmentFileName={h.file_name}
                    overdue={h.overdue}
                    onOpenFlow={(id) => {
                      const open = teacherFlowHwId !== id;
                      setTeacherFlowHwId(open ? id : null);
                      if (open) ensureTeacherSummary(id);
                    }}
                    onOpenDetails={(id) => {
                      const open = teacherDetailsHwId !== id;
                      setTeacherDetailsHwId(open ? id : null);
                      if (open) ensureTeacherSummary(id);
                    }}
                  />
                  {detailsOpen && (
                    <div className="rounded-2xl border border-ink/[0.06] bg-white p-4 shadow-card">
                      {h.description && (
                        <div>
                          <p className="text-[11px] font-bold uppercase tracking-wide text-ink/45">{t('descriptionLabel')}</p>
                          <p className="mt-1 whitespace-pre-wrap text-sm leading-relaxed text-ink/80">{h.description}</p>
                        </div>
                      )}
                      {h.file_url && (
                        <button
                          type="button"
                          onClick={() => handleOpenFile(h.file_url)}
                          className="mt-3 inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-brand-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-brand-700 shadow-sm transition-colors hover:bg-brand-50"
                        >
                          <Download size={14} className="shrink-0" />
                          <span className="min-w-0 max-w-[52vw] truncate sm:max-w-[240px]">{h.file_name || t('homeworkFileDefault')}</span>
                        </button>
                      )}
                      {h.graded && (
                        <div className="mt-3 rounded-xl border border-brand-100 bg-brand-50 px-3 py-3">
                          <p className="text-[11px] font-bold uppercase tracking-wide text-brand-700/70">{t('portal:teacherFeedbackLabel')}</p>
                          <p className="mt-1 whitespace-pre-wrap text-sm leading-relaxed text-brand-800">{h.status?.feedback}</p>
                          <p className="mt-2 text-[11px] font-medium text-brand-600/70">{t('portal:mpTeacherFeedbackHint')}</p>
                        </div>
                      )}
                      {!h.graded && (
                        <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-ink/50">
                          {submittedFiles.length > 0
                            ? <><CheckCircle2 size={13} className="text-emerald-500" /> {t('portal:mpImagesSubmitted', { count: submittedFiles.length })}</>
                            : <><Clock size={13} /> {t('portal:mpNoSubmissionYet')}</>}
                        </p>
                      )}
                    </div>
                  )}
                  {flowOpen && !h.graded && (
                    <div className="rounded-2xl border border-ink/[0.06] bg-white p-4 shadow-card">
                      {submittedFiles.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {submittedFiles.map((f, i) => (
                            <span key={f.id} className="inline-flex items-center gap-1 rounded-xl border border-ink/10 bg-white px-2.5 py-1.5 text-xs font-medium text-ink/70 shadow-sm">
                              <button onClick={() => handleOpenFile(f.file_url)} className="inline-flex items-center gap-1 hover:text-brand-600 hover:underline">
                                <ImageIcon size={12} /> {t('imageN', { n: i + 1 })}
                              </button>
                              <button onClick={() => handleRemoveSubmitted(f.id)} aria-label={t('removeImage')} className="ml-1 inline-flex h-6 w-6 items-center justify-center rounded-full text-ink/40 hover:bg-ink/5 hover:text-inactive">
                                <X size={12} />
                              </button>
                            </span>
                          ))}
                        </div>
                      )}
                      {pending.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-2">
                          {pending.map((item, i) => (
                            <div key={item.previewUrl} className="relative h-20 w-20 overflow-hidden rounded-xl border border-ink/10 bg-white shadow-sm">
                              <img src={item.previewUrl} alt="" className="h-full w-full object-cover" />
                              <button
                                onClick={() => handleRemovePending(h.id, i)}
                                aria-label={t('removeImage')}
                                className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-black/70 text-white backdrop-blur hover:bg-black/80"
                              >
                                <X size={11} />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        {submittedFiles.length + pending.length < MAX_IMAGES && (
                          <label className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-xl border-2 border-dashed border-brand-300 bg-brand-50 px-4 py-3 text-sm font-bold text-brand-700 shadow-sm transition-colors hover:border-brand-400 hover:bg-brand-100 focus-within:ring-2 focus-within:ring-brand-500">
                            <Upload size={16} className="shrink-0" />
                            Take photo / Choose images
                            <span className="hidden text-xs font-medium text-brand-600 sm:inline">— up to {MAX_IMAGES - submittedFiles.length - pending.length} more</span>
                            <input
                              type="file"
                              accept="image/*"
                              capture="environment"
                              multiple
                              className="hidden"
                              disabled={submittingId === h.id}
                              onChange={(e) => { handlePickFiles(h.id, e.target.files); e.target.value = ''; }}
                            />
                          </label>
                        )}
                        {pending.length > 0 && (
                          <button
                            onClick={() => handleUploadPending(h.id)}
                            disabled={submittingId === h.id}
                            className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-ink px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-ink/90 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
                          >
                            <Upload size={14} />
                            {submittingId === h.id ? t('uploading') : t('uploadImagesCount', { count: pending.length })}
                            <span className="hidden text-xs font-normal text-white/70 sm:inline">— will be visible to teacher</span>
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </>
      )}
    </>
  )}
</div>
  );
}
