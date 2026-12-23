import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, BookOpen, CheckCircle2, Clock, Layers, RotateCcw, XCircle } from 'lucide-react';
import { useAcademy } from '../../../lib/AcademyDataContext';
import ErrorBanner from '../../../components/ErrorBanner';
import { SkeletonList } from '../../../components/Skeleton';
import ConfirmDialog from '../../../shared/components/ConfirmDialog';
import LevelBadge from '../components/LevelBadge';
import ReadingPassage from '../components/ReadingPassage';
import QuestionInput from '../components/QuestionInput';
import {
  getReadingExercise,
  getReadingAttempt,
  startReadingAttempt,
  saveReadingAnswer,
  submitReadingAttempt,
} from '../lib/readingApi';
import {
  answeredCount,
  answerText,
  expectedText,
  formatDate,
  formatPercent,
  isQuestionAnswered,
  recommendationKey,
} from '../lib/readingModel';

function draftFromPayload(payload) {
  const draft = {};
  const answers = payload?.answers && typeof payload.answers === 'object' ? payload.answers : {};
  Object.entries(answers).forEach(([questionId, entry]) => {
    if (entry?.answer && typeof entry.answer === 'object') draft[questionId] = entry.answer;
  });
  return draft;
}

export default function ReadingExercise() {
  const { t, i18n } = useTranslation(['reading', 'common']);
  const { exerciseId } = useParams();
  const { me } = useAcademy();
  const [content, setContent] = useState(null);
  const [attempt, setAttempt] = useState(null);
  const [reviewPayload, setReviewPayload] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [draft, setDraft] = useState({});
  const [saveState, setSaveState] = useState('idle');
  const [submitting, setSubmitting] = useState(false);
  const [confirming, setConfirming] = useState(false);

  const attemptIdRef = useRef(null);
  const timersRef = useRef({});
  const pendingRef = useRef({});

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    setContent(null);
    setAttempt(null);
    setReviewPayload(null);
    setDraft({});
    setSaveState('idle');
    try {
      const payload = await getReadingExercise(Number(exerciseId));
      setContent({
        exercise: payload.exercise,
        vocab: payload.vocab || [],
        questions: payload.questions || [],
        attempts: payload.attempts || [],
      });
      const live = (payload.attempts || []).find((a) => a.status === 'in_progress');
      let attemptPayload;
      if (live) {
        attemptPayload = await getReadingAttempt(live.id);
      } else {
        const started = await startReadingAttempt(payload.exercise.id);
        attemptPayload = await getReadingAttempt(started.attempt_id);
      }
      attemptIdRef.current = attemptPayload.attempt.id;
      setAttempt(attemptPayload);
      setDraft(draftFromPayload(attemptPayload));
    } catch (e) {
      setError(e?.message === 'exercise not available' ? t('exerciseUnavailable') : t('loadFailed'));
    } finally {
      setLoading(false);
    }
  }, [exerciseId, t]);

  useEffect(() => {
    if (me) load();
  }, [me, load]);

  useEffect(() => () => {
    Object.values(timersRef.current).forEach((timer) => clearTimeout(timer));
  }, []);

  const questions = content?.questions || attempt?.questions || [];
  const totalAnswered = useMemo(() => answeredCount(questions, draft), [questions, draft]);

  const flushOne = useCallback(async (questionId) => {
    const answer = pendingRef.current[questionId];
    if (answer === undefined) return;
    try {
      await saveReadingAnswer(attemptIdRef.current, Number(questionId), answer);
      // Keep a newer answer queued while this request was in flight.
      if (pendingRef.current[questionId] === answer) delete pendingRef.current[questionId];
      setSaveState('saved');
    } catch {
      setSaveState('failed');
      throw new Error('save failed');
    }
  }, []);

  const queueSave = useCallback((questionId, answer) => {
    setDraft((prev) => ({ ...prev, [questionId]: answer }));
    pendingRef.current[questionId] = answer;
    clearTimeout(timersRef.current[questionId]);
    setSaveState('saving');
    timersRef.current[questionId] = setTimeout(() => {
      flushOne(questionId).catch(() => {});
    }, 600);
  }, [flushOne]);

  const flushAll = useCallback(async () => {
    Object.values(timersRef.current).forEach((timer) => clearTimeout(timer));
    const ids = Object.keys(pendingRef.current);
    const results = await Promise.all(
      ids.map((questionId) => flushOne(questionId).then(() => true).catch(() => false)),
    );
    // Never submit while a saved answer is still only in memory: a transient
    // autosave failure must surface, not silently grade the question blank.
    if (results.some((ok) => !ok)) throw new Error('save failed');
  }, [flushOne]);

  const doSubmit = useCallback(async () => {
    setSubmitting(true);
    setError(null);
    try {
      await flushAll();
      const result = await submitReadingAttempt(attemptIdRef.current);
      setAttempt(result);
      setConfirming(false);
      setSaveState('idle');
      try {
        const refreshed = await getReadingExercise(Number(exerciseId));
        setContent((prev) => (prev ? { ...prev, attempts: refreshed.attempts || [] } : prev));
      } catch {
        /* history refresh is non-critical */
      }
    } catch (e) {
      setError(e?.message === 'save failed' ? t('saveFailed') : t('submitFailed'));
      setConfirming(false);
    } finally {
      setSubmitting(false);
    }
  }, [exerciseId, flushAll, t]);

  const openReview = useCallback(async (attemptId) => {
    setError(null);
    try {
      setReviewPayload(await getReadingAttempt(attemptId));
    } catch {
      setError(t('loadFailed'));
    }
  }, [t]);

  if (!me) {
    return (
      <div className="rounded-xl border border-ink/[0.06] bg-white p-10 text-center shadow-card">
        <p className="font-display text-lg font-semibold text-ink">{t('notLinkedYet')}</p>
      </div>
    );
  }

  if (loading) return <SkeletonList count={4} />;

  if (error && !attempt && !reviewPayload) {
    return (
      <div className="min-w-0">
        <ErrorBanner>{error}</ErrorBanner>
        <Link to="/reading" className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand-600 hover:underline">
          <ArrowLeft size={14} aria-hidden /> {t('backToLibrary')}
        </Link>
      </div>
    );
  }

  if (reviewPayload) {
    return (
      <ResultView
        payload={reviewPayload}
        attempts={content?.attempts || []}
        t={t}
        language={i18n.language}
        onBack={() => setReviewPayload(null)}
        backLabel={t('backToExercise')}
        onReview={openReview}
        onRetake={load}
      />
    );
  }

  if (attempt && attempt.attempt.status !== 'in_progress') {
    return (
      <ResultView
        payload={attempt}
        attempts={content?.attempts || []}
        t={t}
        language={i18n.language}
        onReview={openReview}
        onRetake={load}
      />
    );
  }

  const exercise = content?.exercise || attempt?.exercise;
  if (!exercise) return <SkeletonList count={3} />;

  const unanswered = questions.length - totalAnswered;

  return (
    <div className="min-w-0">
      <header className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <Link to="/reading" className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-600 hover:underline">
            <ArrowLeft size={13} aria-hidden /> {t('backToLibrary')}
          </Link>
          <div className="mt-2 flex items-center gap-2">
            <LevelBadge level={exercise.level} label={String(exercise.level).toUpperCase()} />
            <h1 className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">{exercise.title}</h1>
          </div>
          <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink/50">
            <span className="inline-flex items-center gap-1"><Layers size={12} aria-hidden /> {t('wordCount', { n: exercise.word_count })}</span>
            <span className="inline-flex items-center gap-1"><Clock size={12} aria-hidden /> {t('minutes', { n: exercise.reading_minutes })}</span>
            <span>{t('questionCount', { n: questions.length })}</span>
          </p>
        </div>
        <div className="flex flex-col items-end gap-1">
          <span className={`text-[11px] font-bold ${saveState === 'failed' ? 'text-inactive' : 'text-ink/40'}`}>
            {saveState === 'saving' ? t('saving') : saveState === 'failed' ? t('saveFailed') : t('autosaved')}
          </span>
        </div>
      </header>

      <ErrorBanner>{error}</ErrorBanner>

      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)]">
        <div className="lg:sticky lg:top-4 lg:max-h-[calc(100vh-2rem)] lg:overflow-y-auto lg:pr-1">
          <ReadingPassage passage={exercise.passage} vocab={content?.vocab || []} />
          <p className="mt-2 px-1 text-[11px] leading-relaxed text-ink/40">{t('highlightHint')}</p>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between rounded-xl bg-ink/[0.04] px-3.5 py-2.5">
            <span className="text-xs font-bold text-ink/60">
              {t('answeredProgress', { answered: totalAnswered, total: questions.length })}
            </span>
            <span className="text-[11px] font-semibold text-ink/40">{t('answersSaveHint')}</span>
          </div>

          {questions.map((question, index) => {
            const answered = isQuestionAnswered(question, draft[question.id]);
            return (
              <section
                key={question.id}
                aria-label={t('questionN', { n: index + 1 })}
                className="rounded-2xl border border-ink/[0.06] bg-white p-4 shadow-card"
              >
                <div className="mb-2 flex items-start justify-between gap-2">
                  <p className="text-sm font-semibold leading-relaxed text-ink">
                    <span className={`mr-1.5 inline-flex h-5 min-w-[20px] items-center justify-center rounded px-1 text-[11px] font-bold ${answered ? 'bg-brand-600 text-white' : 'bg-ink/[0.06] text-ink/50'}`}>
                      {index + 1}
                    </span>
                    {question.prompt}
                  </p>
                  <span className="shrink-0 rounded bg-ink/[0.04] px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-ink/40">
                    {t(`qtype.${question.q_type}`)}
                  </span>
                </div>
                <QuestionInput
                  question={question}
                  value={draft[question.id]}
                  disabled={submitting}
                  onChange={(answer) => queueSave(question.id, answer)}
                />
              </section>
            );
          })}

          <div className="rounded-2xl border border-ink/[0.06] bg-white p-4 shadow-card">
            <button
              type="button"
              disabled={submitting}
              onClick={() => {
                if (unanswered > 0) setConfirming(true);
                else doSubmit();
              }}
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-1.5 rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <CheckCircle2 size={16} aria-hidden />
              {submitting ? t('submitting') : t('submitAnswers')}
            </button>
            <p className="mt-2 text-center text-[11px] text-ink/40">{t('submitNote')}</p>
          </div>

          {(content?.attempts || []).some((a) => a.status === 'submitted') && (
            <AttemptList attempts={content.attempts} t={t} language={i18n.language} onReview={openReview} />
          )}
        </div>
      </div>

      {confirming && (
        <ConfirmDialog
          title={t('confirmSubmitTitle')}
          message={t('confirmSubmitMessage', { n: unanswered })}
          confirmLabel={t('submitAnyway')}
          busy={submitting}
          onConfirm={doSubmit}
          onCancel={() => setConfirming(false)}
        />
      )}
    </div>
  );
}

function AttemptList({ attempts, t, language, onReview }) {
  const submitted = (attempts || []).filter((a) => a.status === 'submitted');
  if (submitted.length === 0) return null;
  return (
    <section className="rounded-2xl border border-ink/[0.06] bg-white p-4 shadow-card">
      <h2 className="mb-2 text-xs font-bold uppercase tracking-wide text-ink/40">{t('previousAttempts')}</h2>
      <ul className="space-y-1.5">
        {submitted.map((a) => (
          <li key={a.id} className="flex items-center justify-between gap-2 text-xs">
            <span className="text-ink/55">{formatDate(a.submitted_at, language)}</span>
            <span className="flex items-center gap-2">
              <span className="font-bold text-brand-600">{formatPercent(a.percentage)}%</span>
              <button
                type="button"
                onClick={() => onReview(a.id)}
                className="font-bold text-brand-600 hover:underline"
              >
                {t('review')}
              </button>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function ResultView({ payload, attempts, t, language, onBack, backLabel, onReview, onRetake }) {
  const exercise = payload?.exercise;
  const attempt = payload?.attempt;
  const questions = payload?.questions || [];
  const answers = payload?.answers && typeof payload.answers === 'object' ? payload.answers : {};
  const review = payload?.review && typeof payload.review === 'object' ? payload.review : {};
  if (!exercise || !attempt) return <SkeletonList count={3} />;

  const pct = formatPercent(attempt.percentage);

  return (
    <div className="min-w-0 space-y-4">
      <header>
        <Link
          to="/reading"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-600 hover:underline"
        >
          <ArrowLeft size={13} aria-hidden /> {t('backToLibrary')}
        </Link>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <LevelBadge level={exercise.level} label={String(exercise.level).toUpperCase()} />
          <h1 className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">{exercise.title}</h1>
        </div>
        {onBack && (
          <button type="button" onClick={onBack} className="mt-1.5 text-xs font-bold text-brand-600 hover:underline">
            {backLabel || t('backToExercise')}
          </button>
        )}
      </header>

      <section className="rounded-2xl border border-ink/[0.06] bg-white p-5 shadow-card sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wide text-ink/40">{t('resultScore')}</p>
            <p className="mt-1 font-display text-4xl font-bold tabular-nums text-brand-600">
              {pct}
              <span className="text-xl font-semibold text-ink/40">%</span>
            </p>
            <p className="mt-1 text-sm font-bold text-ink/60">
              {t('resultCorrect', { correct: attempt.correct_count, total: questions.length })}
            </p>
          </div>
          <div className="max-w-[34ch] rounded-xl bg-brand-50 px-3.5 py-3">
            <p className="text-xs font-bold text-brand-800">{t(recommendationKey(pct))}</p>
            <p className="mt-1 text-[11px] leading-relaxed text-brand-800/70">{t('recommendationNote')}</p>
          </div>
        </div>
        {attempt.submitted_at && (
          <p className="mt-3 text-[11px] text-ink/40">
            {t('submittedOn', { date: formatDate(attempt.submitted_at, language) })}
          </p>
        )}
      </section>

      <section className="rounded-2xl border border-ink/[0.06] bg-white p-4 shadow-card sm:p-5">
        <h2 className="mb-3 font-display text-base font-bold text-ink">{t('reviewTitle')}</h2>
        <ol className="space-y-3">
          {questions.map((question, index) => {
            const entry = answers[question.id] || {};
            const key = review[question.id] || {};
            const correct = entry.is_correct === true;
            return (
              <li key={question.id} className="rounded-xl border border-ink/[0.06] p-3.5">
                <div className="flex items-start gap-2.5">
                  {correct
                    ? <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-emerald-600" aria-hidden />
                    : <XCircle size={17} className="mt-0.5 shrink-0 text-rose-600" aria-hidden />}
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold leading-relaxed text-ink">
                      {index + 1}. {question.prompt}
                    </p>
                    <dl className="mt-1.5 space-y-1 text-xs">
                      <div className="flex gap-1.5">
                        <dt className="shrink-0 font-bold text-ink/45">{t('yourAnswer')}</dt>
                        <dd className={correct ? 'font-semibold text-emerald-700' : 'font-semibold text-rose-700'}>
                          {answerText(question, entry.answer, t)}
                        </dd>
                      </div>
                      {!correct && (
                        <div className="flex gap-1.5">
                          <dt className="shrink-0 font-bold text-ink/45">{t('correctAnswer')}</dt>
                          <dd className="font-semibold text-emerald-700">
                            {expectedText(question, key, t)}
                            {key.accepted?.length > 0 && (
                              <span className="font-normal text-ink/40">
                                {' '}
                                ({t('alsoAccepted', { list: key.accepted.join(', ') })})
                              </span>
                            )}
                          </dd>
                        </div>
                      )}
                    </dl>
                    {key.explanation && (
                      <p className="mt-1.5 rounded-lg bg-brand-50 px-2.5 py-2 text-xs leading-relaxed text-brand-800">
                        {key.explanation}
                      </p>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      <AttemptList attempts={attempts} t={t} language={language} onReview={onReview} />

      <div className="flex flex-wrap gap-2.5">
        <Link
          to="/reading"
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-brand-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-brand-700"
        >
          <BookOpen size={14} aria-hidden /> {t('backToLibrary')}
        </Link>
        <button
          type="button"
          onClick={onRetake}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-ink/[0.08] bg-white px-4 py-2.5 text-xs font-bold text-ink/70 hover:border-brand-300 hover:text-brand-700"
        >
          <RotateCcw size={14} aria-hidden /> {t('practiceAgain')}
        </button>
      </div>
    </div>
  );
}
