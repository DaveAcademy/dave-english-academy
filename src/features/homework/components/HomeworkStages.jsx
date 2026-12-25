// HomeworkStages.jsx
// Interactive four-stage homework (Vocabulary, Grammar, Practice, Review)
// for ONE standard lesson-homework row. Per-question submit still
// autosaves/grades locally for immediate feedback; when every required
// question is answered the client requests server finalization
// (submit_homework_attempt), which is authoritative: it re-grades, stores
// the single 1-100 result, and locks answers via RLS.

import { useState, useEffect, useCallback, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { CheckCircle2, BookOpen, PenTool, Target, Sparkles, Lock, Award } from 'lucide-react';
import {
  listHomeworkStages,
  listHomeworkQuestions,
  listHomeworkAnswers,
  submitHomeworkAnswer,
  getHomeworkStageProgress,
  ensureHomeworkStageProgress,
  checkHomeworkStageCompletion,
  autoGradeHomeworkAnswerById,
  submitHomeworkAttempt,
} from '../../../lib/db';
import QuestionRenderer from './QuestionRenderer';
import { initialActiveStageId } from '../../../lib/homeworkStageSelect';

const STAGE_META = {
  vocabulary: { icon: BookOpen, iconClass: 'text-brand-500', label: 'Vocabulary' },
  grammar: { icon: PenTool, iconClass: 'text-amber-500', label: 'Grammar' },
  practice: { icon: Target, iconClass: 'text-emerald-500', label: 'Practice' },
  review: { icon: Sparkles, iconClass: 'text-violet-500', label: 'Review' },
};

// Types the server auto-resolves. Deterministic types grade on keys;
// score-neutral production (short_answer without targets,
// sentence_creation, reading_comprehension) finalizes with 0 points and
// never blocks submission. No manual review.
const DETERMINISTIC_TYPES = new Set([
  'multiple_choice',
  'fill_blank',
  'translation',
  'matching',
  'ordering',
  'short_answer',
  'sentence_creation',
  'reading_comprehension',
]);

export function HomeworkStages({ homeworkId, studentId, focusStageKey, onFinalized, contextTitle }) {
  const { t } = useTranslation(['homework']);
  const [stages, setStages] = useState([]);
  const [stageProgress, setStageProgress] = useState({});
  const [questions, setQuestions] = useState({});
  const [answers, setAnswers] = useState({});
  const [activeStage, setActiveStage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [finalResult, setFinalResult] = useState(null);
  const [finalizing, setFinalizing] = useState(false);
  const [finalizeNote, setFinalizeNote] = useState(null);

  // Scroll/focus bookkeeping for stage transitions. The expanded questions
  // render below the previously active stage, so without this the student is
  // left staring at the old position and must hunt for the new questions.
  // - Initial mount never scrolls (the panel was just tapped open).
  // - Later changes scroll block:'nearest' (no-op when already visible).
  // - Auto-advance after completion also moves screen-reader focus to the
  //   new stage; manual tile taps keep the focus the user already has.
  // - Respects prefers-reduced-motion (instant jump, no smooth animation).
  const stageRefs = useRef({});
  const mountedStageRef = useRef(null);
  const advanceRef = useRef(false);
  const reduceMotion =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  useEffect(() => {
    if (!activeStage) return;
    if (mountedStageRef.current === null) {
      mountedStageRef.current = activeStage;
      return;
    }
    if (mountedStageRef.current === activeStage) return;
    mountedStageRef.current = activeStage;
    const el = stageRefs.current[activeStage];
    if (!el) return;
    try {
      el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'nearest' });
      if (advanceRef.current) el.focus({ preventScroll: true });
    } catch {
      /* scroll/focus is enhancement-only */
    } finally {
      advanceRef.current = false;
    }
  }, [activeStage, reduceMotion]);
  // Read (not a dep) so a stage-button click never triggers a full reload —
  // the focus effect handles post-load activation without refetching.
  // Latest requested focus stage, mirrored for the async loader below.
  // Read (not a dep) so a stage-button click never triggers a full reload —
  // the focus effect handles post-load activation without refetching.
  const focusKeyRef = useRef(focusStageKey);
  useEffect(() => {
    focusKeyRef.current = focusStageKey;
  }, [focusStageKey]);

  const loadData = useCallback(async () => {
    if (!homeworkId || !studentId) return;
    setLoading(true);
    setError(null);
    try {
      // Progress rows must exist before get/check can work.
      await ensureHomeworkStageProgress(homeworkId, studentId);
      const [stagesData, progressData] = await Promise.all([
        listHomeworkStages(homeworkId),
        getHomeworkStageProgress(homeworkId, studentId),
      ]);
      const list = stagesData || [];
      setStages(list);
      const progressMap = {};
      for (const p of Array.isArray(progressData) ? progressData : []) {
        if (p && p.stage_id != null) progressMap[p.stage_id] = p;
      }
      setStageProgress(progressMap);

      const qMap = {};
      for (const s of list) {
        try {
          qMap[s.id] = await listHomeworkQuestions(s.id);
        } catch {
          qMap[s.id] = [];
        }
      }
      setQuestions(qMap);

      const aMap = {};
      for (const s of list) {
        for (const q of qMap[s.id] || []) {
          try {
            const rows = await listHomeworkAnswers(studentId, q.id);
            if (rows && rows.length > 0) aMap[q.id] = rows[0];
          } catch {
            /* leave unanswered */
          }
        }
      }
      setAnswers(aMap);

      // Initial selection honors the requested focus stage when usable;
      // otherwise first unlocked incomplete, else first incomplete.
      // (A bare firstIncomplete pick could land on a locked stage and leave
      // the just-opened panel collapsed with no visible questions.)
      setActiveStage(initialActiveStageId(list, progressMap, focusKeyRef.current));
    } catch (e) {
      setError('Could not load practice questions.');
    } finally {
      setLoading(false);
    }
  }, [homeworkId, studentId]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (!cancelled) await loadData();
    })();
    return () => {
      cancelled = true;
    };
  }, [loadData]);

  // When the parent asks to focus a specific stage (e.g. a "Quizzes" button
  // clicked on the lesson card), activate it once its data is loaded — but
  // respect locking; a locked stage is never opened early. Each key is applied
  // once, so later user-driven stage changes are not overridden on re-render.
  const appliedFocusRef = useRef(null);
  // A different homework row is a fresh context — allow its focus key to
  // apply even if an identical key was consumed for the previous homework.
  useEffect(() => {
    appliedFocusRef.current = null;
    mountedStageRef.current = null;
  }, [homeworkId]);
  useEffect(() => {
    if (!focusStageKey || stages.length === 0 || appliedFocusRef.current === focusStageKey) return;
    const target = stages.find((s) => s.stage_key === focusStageKey);
    if (target && stageProgress[target.id]?.status !== 'locked') {
      setActiveStage(target.id);
    }
    appliedFocusRef.current = focusStageKey;
  }, [focusStageKey, stages, stageProgress]);

  const handleAnswer = useCallback(
    async (questionId, answerData) => {
      if (!studentId) return;
      setSubmitting(true);
      setError(null);
      try {
        const saved = await submitHomeworkAnswer(studentId, questionId, answerData);
        setAnswers((prev) => ({ ...prev, [questionId]: saved }));
        try {
          await autoGradeHomeworkAnswerById(saved.id);
        } catch {
          /* manual-grade types return false — keep submitted state */
        }
        try {
          const rows = await listHomeworkAnswers(studentId, questionId);
          if (rows && rows.length > 0) setAnswers((prev) => ({ ...prev, [questionId]: rows[0] }));
        } catch {
          /* keep optimistic row */
        }
        const question = Object.values(questions).flat().find((q) => q.id === questionId);
        if (question) {
          const completed = await checkHomeworkStageCompletion(homeworkId, studentId, question.stage_id);
          const progress = await getHomeworkStageProgress(homeworkId, studentId);
          const progressMap = {};
          for (const p of Array.isArray(progress) ? progress : []) {
            if (p && p.stage_id != null) progressMap[p.stage_id] = p;
          }
          setStageProgress(progressMap);
          if (completed) {
            const current = stages.find((s) => s.id === question.stage_id);
            const next = stages.find((s) => s.stage_number === (current?.stage_number ?? 0) + 1);
            if (next) {
              // Mark as programmatic advance so the transition effect moves
              // focus (manual tile taps keep the user's existing focus).
              advanceRef.current = true;
              setActiveStage(next.id);
            }
          }
        }
      } catch (e) {
        setError('Could not save your answer. Please try again.');
      } finally {
        setSubmitting(false);
      }
    },
    [studentId, homeworkId, questions, stages]
  );

  // Derive whether every required question is answered (from loaded state).
  // Used both as the auto-finalize trigger and as the reconcile-on-load path
  // so a browser that closed between RPCs can still finalize on next open.
  const requiredQuestions = stages
    .filter((s) => s.is_required !== false)
    .flatMap((s) => questions[s.id] || []);
  const allRequiredAnswered =
    requiredQuestions.length > 0 &&
    requiredQuestions.every((q) => answers[q.id] != null);
  const hasKeylessRequired = requiredQuestions.some(
    (q) => !DETERMINISTIC_TYPES.has(q.question_type)
  );

  // Server-authoritative finalization. The client only *requests* it; the
  // RPC verifies completeness/keys and stores the single grade. Runs after
  // load (reconciliation) and after each answer once the set is complete.
  const finalizeAttempt = useCallback(async () => {
    if (!homeworkId || finalResult || finalizing) return;
    if (hasKeylessRequired || !allRequiredAnswered) return;
    setFinalizing(true);
    setFinalizeNote(null);
    try {
      const result = await submitHomeworkAttempt(homeworkId);
      setFinalResult(result);
      try {
        onFinalized?.(result);
      } catch {
        /* status refresh is best-effort */
      }
    } catch (e) {
      const msg = String(e?.message || '');
      // Keyless / incomplete / already-manual are honest terminal states —
      // surface them instead of retrying forever.
      if (
        msg.includes('teacher review') ||
        msg.includes('not complete') ||
        msg.includes('already graded') ||
        msg.includes('no gradable')
      ) {
        setFinalizeNote(msg);
      }
      // Other transient errors: leave finalResult null so a later answer or
      // reload can retry (server stays authoritative either way).
    } finally {
      setFinalizing(false);
    }
  }, [homeworkId, finalResult, finalizing, hasKeylessRequired, allRequiredAnswered, onFinalized]);

  // Auto-finalize when the required set becomes complete (covers both the
  // last answer and the load/reconcile path — no background jobs).
  useEffect(() => {
    if (loading) return;
    if (!allRequiredAnswered || finalResult || finalizing) return;
    if (hasKeylessRequired) {
      setFinalizeNote(t('needsTeacherReview', { defaultValue: 'This homework needs teacher review and cannot be auto-graded.' }));
      return;
    }
    let cancelled = false;
    (async () => {
      if (!cancelled) await finalizeAttempt();
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loading, allRequiredAnswered, finalResult, finalizing, hasKeylessRequired, finalizeAttempt]);

  if (loading) return <p className="py-4 text-center text-sm text-ink/40">Loading practice questions…</p>;
  if (error && stages.length === 0) return <p className="py-4 text-center text-sm text-ink/40">{error}</p>;
  if (stages.length === 0) return <p className="py-4 text-center text-sm text-ink/40">No homework stages for this lesson yet.</p>;

  // Non-required stages with no questions carry no content — hide them
  // instead of showing a dead tile. Required-but-empty stages stay visible
  // with an honest empty state.
  const visibleStages = stages.filter((s) => (questions[s.id] || []).length > 0 || s.is_required !== false);
  const allCompleted =
    visibleStages.length > 0 && visibleStages.every((s) => stageProgress[s.id]?.status === 'completed');
  // Completion summary counts REQUIRED questions only - the optional Review
  // stage is participation, not part of the graded summary.
  const requiredStages = visibleStages.filter((s) => s.is_required !== false);
  const answeredTotal = requiredStages.reduce((n, s) => n + (questions[s.id] || []).length, 0);
  const answeredCount = requiredStages.reduce(
    (n, s) => n + (questions[s.id] || []).filter((q) => answers[q.id]).length, 0);
  const awaitingCount = requiredStages.reduce(
    (n, s) => n + (questions[s.id] || []).filter((q) => answers[q.id] && answers[q.id].is_correct == null).length, 0);
  const correctCount = requiredStages.reduce(
    (n, s) => n + (questions[s.id] || []).filter((q) => answers[q.id]?.is_correct === true).length, 0);

  return (
    <div className="space-y-3">
      {error && <p className="text-xs font-semibold text-inactive">{error}</p>}
      {/* Homework context: title + position + stepper. The tiles below stay
          the primary controls; this bar keeps the student oriented about
          which homework and stage they are in and what comes next. */}
      {(contextTitle || visibleStages.length > 0) && (
        <div className="rounded-xl border border-ink/[0.06] bg-paper/60 px-3 py-2.5">
          {contextTitle && (
            <p className="break-words font-display text-sm font-bold text-ink">{contextTitle}</p>
          )}
          {activeStage != null && visibleStages.some((s) => s.id === activeStage) && (
            <p className="mt-0.5 text-[11px] font-semibold text-ink/45">
              {t('stageOfTotal', {
                current: visibleStages.findIndex((s) => s.id === activeStage) + 1,
                total: visibleStages.length,
              })}
            </p>
          )}
          <div className="mt-2 flex flex-wrap items-center gap-1.5" role="list" aria-label={t('stageStepperLabel', { defaultValue: 'Homework stages' })}>
            {visibleStages.map((s, idx) => {
              const st = stageProgress[s.id]?.status || 'not_started';
              const locked = st === 'locked';
              const done = st === 'completed';
              const current = s.id === activeStage;
              const n = (questions[s.id] || []).length;
              return (
                <span key={s.id} role="listitem" className="inline-flex min-w-0 max-w-full">
                <button
                  type="button"
                  disabled={locked}
                  onClick={() => !locked && setActiveStage(current ? null : s.id)}
                  aria-current={current ? 'step' : undefined}
                  aria-label={`${idx + 1}. ${s.title || s.stage_key}${n > 0 ? `, ${n}` : ''} — ${done ? t('lhCompleted', { defaultValue: 'Completed' }) : locked ? t('lhLocked', { defaultValue: 'Locked' }) : t('lhNotStarted', { defaultValue: 'Not started' })}`}
                  title={s.title || s.stage_key}
                  className={`inline-flex min-h-[36px] max-w-full items-center gap-1 rounded-full px-2 py-1 text-[11px] font-bold ring-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 disabled:opacity-60 ${
                    current
                      ? 'bg-brand-600 text-white ring-brand-600'
                      : done
                        ? 'bg-active/10 text-active ring-active/20'
                        : locked
                          ? 'bg-ink/5 text-ink/40 ring-ink/10'
                          : 'bg-white text-ink/60 ring-ink/10 hover:bg-brand-50'
                  }`}
                >
                  <span aria-hidden="true" className="tabular-nums">{idx + 1}</span>
                  <span className="max-w-[90px] truncate">{s.title || s.stage_key}</span>
                  {done && <CheckCircle2 size={11} aria-hidden="true" />}
                </button>
                </span>
              );
            })}
          </div>
        </div>
      )}
      {visibleStages.map((stage) => {
        const meta = STAGE_META[stage.stage_key] || { icon: BookOpen, iconClass: 'text-ink/40', label: stage.title };
        // Prefer the DB display title (Vocabulary → Sentences → Quizzes → Review); key map is fallback only.
        const stageLabel = stage.title || meta.label;
        const StageIcon = meta.icon;
        const progress = stageProgress[stage.id] || {};
        const status = progress.status || 'not_started';
        const stageQuestions = questions[stage.id] || [];
        const isActive = activeStage === stage.id;
        const isLocked = status === 'locked';
        const isCompleted = status === 'completed';
        const isReview = stage.stage_key === 'review';
        const answeredCount = stageQuestions.filter((q) => answers[q.id]).length;
        // An optional Review answer graded incorrect must read as retryable,
        // never as a correctly completed step.
        const incorrectCount = stageQuestions.filter((q) => answers[q.id]?.is_correct === false).length;
        return (
          <div
            key={stage.id}
            ref={(el) => {
              if (el) stageRefs.current[stage.id] = el;
              else delete stageRefs.current[stage.id];
            }}
            tabIndex={-1}
            className={`rounded-xl border bg-white p-3 shadow-card focus:outline-none sm:p-4 ${
              isActive
                ? isReview
                  ? 'border-violet-300 ring-2 ring-violet-100'
                  : 'border-brand-300 ring-2 ring-brand-100'
                : isCompleted
                  ? 'border-active/20'
                  : 'border-ink/10'
            } ${isLocked ? 'opacity-70' : ''}`}
          >
            <button
              onClick={() => !isLocked && setActiveStage(isActive ? null : stage.id)}
              disabled={isLocked}
              className="flex w-full items-center justify-between gap-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-1"
            >
              <span className="flex min-w-0 items-center gap-2">
                {isLocked ? <Lock size={16} className="shrink-0 text-ink/30" /> : <StageIcon size={18} className={`shrink-0 ${meta.iconClass}`} />}
                <span className="min-w-0">
                  <span className="block truncate font-display text-[15px] font-bold text-ink">{stageLabel}</span>
                  <span className="block text-xs text-ink/45">
                    {isLocked ? t('lhLocked', { defaultValue: 'Locked' }) : isCompleted ? (incorrectCount > 0 ? t('stageCompletedIncorrect', { incorrect: incorrectCount }) : t('lhCompleted', { defaultValue: 'Completed' })) : t('stageAnswered', { answered: answeredCount, total: stageQuestions.length })}
                  </span>
                </span>
              </span>
              <span className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-bold ring-1 ${
                isCompleted ? 'bg-active/10 text-active ring-active/20'
                : isLocked ? 'bg-ink/5 text-ink/40 ring-ink/10'
                : 'bg-brand-50 text-brand-700 ring-brand-100'
              }`}>
                {isCompleted && incorrectCount === 0 && <CheckCircle2 size={11} />}
                {isLocked
                  ? t('lhLocked', { defaultValue: 'Locked' })
                  : isCompleted
                    ? (incorrectCount > 0 ? t('stageNeedsRetry') : t('stageDone'))
                    : status === 'in_progress' ? t('stageInProgress') : t('stageStart')}
              </span>
            </button>
            {isReview && !isCompleted && (
              <p className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-violet-600">
                <Sparkles size={12} aria-hidden /> {t('reviewFinalNote')}
              </p>
            )}
            {!isLocked && isActive && (
              <div className="mt-3 space-y-4 border-t border-ink/5 pt-3">
                {stageQuestions.length === 0 ? (
                  <p className="py-2 text-center text-sm text-ink/40">Questions for this stage are coming soon.</p>
                ) : (
                  stageQuestions.map((q) => (
                    <div key={q.id} className="rounded-lg border border-ink/[0.06] bg-paper/40 p-3">
                      <p className="mb-2 whitespace-pre-wrap text-sm font-semibold leading-relaxed text-ink">{q.question_text}</p>
                      {/* After finalization only REQUIRED stages stay locked.
                          Optional (is_required = false) stages — the Review
                          stage — remain submittable: the server contract keeps
                          them outside the finalized grade
                          (submit_homework_attempt scopes grading, completeness
                          and points to coalesce(is_required, true)), so
                          answering Review afterwards records progress without
                          touching the stored 1-100 result or awarding duplicate
                          points. */}
                      <QuestionRenderer
                        question={q}
                        savedAnswer={answers[q.id] || null}
                        onSubmit={handleAnswer}
                        submitting={submitting}
                        locked={Boolean(finalResult) && stage.is_required !== false}
                      />
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        );
      })}
      {visibleStages.length === 1 && visibleStages[0].stage_key === 'vocabulary' && (
        <p className="text-center text-xs text-ink/45">Sentences, Quizzes, and Review are not available for this lesson yet.</p>
      )}
      {allCompleted && (
        <div className="rounded-xl border border-active/20 bg-active/5 p-4 text-center">
          <CheckCircle2 size={22} className="mx-auto text-active" />
          <p className="mt-1 font-display text-base font-bold text-ink">{t('practiceComplete', { defaultValue: 'Lesson practice complete!' })}</p>
          <p className="mt-0.5 text-xs font-semibold tabular-nums text-ink/60">
            {t('completedDetail', { correct: correctCount, answered: answeredCount })}
            {answeredTotal > 0 ? ` · ${answeredCount}/${answeredTotal}` : ''}
            {awaitingCount > 0 ? ' · ' + t('awaitingReviewCount', { count: awaitingCount, defaultValue: awaitingCount + ' awaiting teacher review' }) : ''}
          </p>
          {finalResult && (
            <div className="mt-3 rounded-xl border border-brand-200 bg-brand-50 p-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-600 px-3 py-1 text-sm font-bold text-white">
                <Award size={14} aria-hidden /> {finalResult.max_points === 0 ? t('scoreNeutralShort', { defaultValue: 'Submitted' }) : finalResult.percentage + '/100'}
              </span>
              <p className="mt-1.5 text-xs font-semibold text-brand-800">
                {finalResult.resubmitted ? t('resultUnchanged', { defaultValue: 'Already submitted - result unchanged.' }) : t('autoGraded', { defaultValue: 'Homework submitted & graded automatically.' })}
              </p>
              <p className="mt-0.5 text-[11px] text-brand-700/70">
                {finalResult.max_points === 0
                ? t('scoreNeutralFinalNote', { defaultValue: 'Written answers (sentences, short answers, reading) await teacher review.' })
                : finalResult.correct_points != null && finalResult.max_points != null
                  ? t('gradeFinalPoints', { correct: finalResult.correct_points, max: finalResult.max_points, defaultValue: finalResult.correct_points + '/' + finalResult.max_points + ' points - grade is final' })
                  : t('gradeFinal', { defaultValue: 'grade is final' })}
              </p>
            </div>
          )}
          {finalizing && (
            <p className="mt-2 text-xs font-semibold text-ink/50">Submitting homework…</p>
          )}
          {!finalResult && !finalizing && finalizeNote && (
            <p className="mt-2 text-xs font-semibold text-amber-700">{finalizeNote}</p>
          )}
          {!finalResult && !finalizing && !finalizeNote && (
            <p className="mt-1 text-xs text-ink/55">{t('completedNext')}</p>
          )}
        </div>
      )}
      {!allCompleted && hasKeylessRequired && finalizeNote && (
        <p className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-center text-xs font-semibold text-amber-800">
          {finalizeNote}
        </p>
      )}
      {!allCompleted && allRequiredAnswered && finalizing && (
        <p className="text-center text-xs font-semibold text-ink/50">Submitting homework…</p>
      )}
      {!allCompleted && finalResult && (
        <div className="rounded-xl border border-brand-200 bg-brand-50 p-3 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-600 px-3 py-1 text-sm font-bold text-white">
            <Award size={14} aria-hidden /> Grade {finalResult.percentage}/100
          </span>
          <p className="mt-1 text-xs font-semibold text-brand-800">Homework submitted — result is final.</p>
        </div>
      )}
    </div>
  );
}

export default HomeworkStages;
