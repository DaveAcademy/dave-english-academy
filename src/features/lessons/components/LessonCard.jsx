// LessonCard.jsx
// One row in the Lesson Hub V2 lesson list. Shows everything a student
// needs to pick their next lesson at a glance: number, title, level/type,
// vocabulary count and PDF availability, plus the student's own status
// (not started / in progress / completed). The whole main row is a link to
// the lesson page; compact quick actions on the right (desktop only) open
// the PDF and vocabulary directly. Status is computed by the parent (via
// lessonLogic.js) and passed in - this card never re-derives rules, so
// MyLessons and LessonHub stay consistent. Open access (20261130000000):
// no lock states exist anymore.
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { BookOpen, Check, ChevronRight, FileText, Languages, MessageSquare, Play, Circle } from 'lucide-react';
import { LevelBadge } from '../../../components/Badge';
import { translatedLessonTitle } from '../../../lib/lessonLogic';

const STATUS_STYLES = {
  completed: 'bg-active/10 text-active',
  in_progress: 'bg-brand-50 text-brand-600',
  not_started: 'bg-ink/5 text-ink/60',
};

// Number chip carries the status color, so the number itself doubles as
// the status indicator (check/play glyphs layered on top where they fit).
const NUMBER_STYLES = {
  completed: 'bg-active text-white',
  in_progress: 'bg-brand-600 text-white',
  not_started: 'border border-ink/15 bg-white text-ink/70',
};

function StatusIcon({ status }) {
  if (status === 'completed') return <Check size={13} strokeWidth={3} />;
  if (status === 'in_progress') return <Play size={13} fill="currentColor" />;
  return <Circle size={13} />;
}

function StatusLabel({ status }) {
  const { t } = useTranslation('lessons');
  const key = { completed: 'statusCompleted', in_progress: 'statusInProgress', not_started: 'statusNotStarted' }[status] || 'statusNotStarted';
  return t(key);
}

export default function LessonCard({ lesson, status, openHref, onViewPdf, vocabHref, discussHref }) {
  const { t } = useTranslation(['lessons', 'portal']);
  const number = lesson.curriculum_lessons?.lesson_number;
  const lessonType = lesson.curriculum_lessons?.lesson_type;
  const vocabCount = lesson.lesson_vocabulary?.[0]?.count;
  const rawTitle = lesson.topic || lesson.curriculum_lessons?.title;
  const title = translatedLessonTitle(t, number, rawTitle);
  const typeKey = { normal: 'typeNormal', review: 'typeReview', test: 'typeTest', activity: 'typeActivity', final_exam: 'typeFinalExam' }[lessonType];
  const chipStyle = NUMBER_STYLES[status] || NUMBER_STYLES.not_started;

  return (
    <div className="flex items-stretch overflow-hidden rounded-xl border border-ink/5 bg-white shadow-card transition-shadow hover:shadow-md">
      <Link
        to={openHref}
        className="flex min-w-0 flex-1 items-center gap-3 p-3"
        aria-label={t('openLesson') + ': ' + title}
      >
        {/* Number chip doubles as the status indicator */}
        <span className={`relative flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full text-sm font-bold ${chipStyle}`}>
          {number != null ? number : <BookOpen size={16} />}
          {status === 'completed' && (
            <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-white text-active shadow-sm" aria-hidden="true">
              <Check size={11} strokeWidth={3.5} />
            </span>
          )}
        </span>

        <span className="min-w-0 flex-1">
          <span className="block truncate font-semibold text-ink">{title}</span>
          <span className="mt-1 flex flex-wrap items-center gap-1.5 text-xs text-ink/50">
            {lesson.level && <LevelBadge level={lesson.level} />}
            {typeKey && typeKey !== 'typeNormal' && (
              <span className={`rounded-full px-2 py-0.5 font-semibold ${lessonType === 'review' ? 'bg-levelB/10 text-levelB' : 'bg-levelC/10 text-levelC'}`}>
                {t(typeKey)}
              </span>
            )}
            {vocabCount > 0 && (
              <span className="flex items-center gap-0.5 rounded-full bg-ink/5 px-2 py-0.5 font-semibold text-ink/60">
                <Languages size={11} /> {vocabCount}
              </span>
            )}
            {lesson.pdf_path && (
              <span
                className="flex items-center gap-0.5 rounded-full bg-ink/5 px-2 py-0.5 font-semibold text-ink/60"
                title={t('portal:mpLessonPdfHint', { topic: rawTitle })}
              >
                <FileText size={11} /> PDF
              </span>
            )}
          </span>
        </span>

        {/* Status pill - icon-only on small screens, label from md up */}
        <span className={`flex flex-shrink-0 items-center gap-1 rounded-full px-2.5 py-1.5 text-xs font-semibold ${STATUS_STYLES[status] || STATUS_STYLES.not_started}`}>
          <StatusIcon status={status} />
          <span className="hidden md:inline"><StatusLabel status={status} /></span>
        </span>

        <ChevronRight size={16} className="flex-shrink-0 text-ink/40" aria-hidden="true" />
      </Link>

      {/* Quick actions - desktop only; on mobile the same actions live on
          the lesson page, keeping the row comfortable on narrow screens.
          Siblings to the Link, so no interactive-inside-a. */}
      <div className="hidden flex-shrink-0 flex-col justify-center gap-1 border-l border-ink/5 px-2 sm:flex">
        {lesson.pdf_path && onViewPdf && (
          <button
            type="button"
            onClick={() => onViewPdf(lesson)}
            title={t('viewPdf')}
            aria-label={t('viewPdf')}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-ink/10 text-ink/60 hover:bg-brand-50 hover:text-brand-600"
          >
            <FileText size={16} />
          </button>
        )}
        {vocabHref && (
          <Link
            to={vocabHref}
            title={t('vocabulary')}
            aria-label={t('vocabulary')}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-ink/10 text-ink/60 hover:bg-brand-50 hover:text-brand-600"
          >
            <Languages size={16} />
          </Link>
        )}
        {discussHref && (
          <Link
            to={discussHref}
            title={t('discuss')}
            aria-label={t('discuss')}
            className="hidden h-10 w-10 items-center justify-center rounded-lg border border-ink/10 text-ink/60 hover:bg-brand-50 hover:text-brand-600 lg:flex"
          >
            <MessageSquare size={16} />
          </Link>
        )}
      </div>
    </div>
  );
}
