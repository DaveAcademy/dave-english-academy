// LessonCard.jsx
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { BookOpen, Check, ChevronRight, FileText, Languages, MessageSquare, Play, Circle } from 'lucide-react';
import { LevelBadge } from '../../../components/Badge';
import { translatedLessonTitle } from '../../../lib/lessonLogic';

const STATUS_STYLES = {
  completed: 'bg-active/10 text-active border-active/15',
  in_progress: 'bg-brand-50 text-brand-700 border-brand-100',
  not_started: 'bg-ink/[0.04] text-ink/60 border-ink/10',
};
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
    <div className="flex items-stretch overflow-hidden rounded-2xl border border-ink/[0.06] bg-white/80 shadow-card backdrop-blur-sm transition-all hover:shadow-md">
      <Link
        to={openHref}
        className="flex min-w-0 flex-1 items-start gap-3 p-4 sm:items-center sm:p-4"
        aria-label={t('openLesson') + ': ' + title}
      >
        <span className={`relative mt-0.5 flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl text-sm font-bold sm:mt-0 ${chipStyle}`}>
          {number != null ? number : <BookOpen size={16} />}
          {status === 'completed' && (
            <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-white text-active shadow-sm ring-1 ring-active/10" aria-hidden="true">
              <Check size={11} strokeWidth={3.5} />
            </span>
          )}
        </span>

        <span className="min-w-0 flex-1">
          <span className="block text-[15px] font-semibold leading-snug text-ink sm:truncate">{title}</span>
          <span className="mt-2 flex flex-wrap items-center gap-1.5 text-xs text-ink/55">
            {lesson.level && <LevelBadge level={lesson.level} />}
            {typeKey && typeKey !== 'typeNormal' && (
              <span className={`rounded-full px-2 py-1 font-semibold ${lessonType === 'review' ? 'bg-levelB/10 text-levelB' : 'bg-levelC/10 text-levelC'}`}>
                {t(typeKey)}
              </span>
            )}
            {vocabCount > 0 && (
              <span className="inline-flex items-center gap-1 rounded-full bg-ink/[0.04] px-2 py-1 font-semibold text-ink/60">
                <Languages size={11} /> {vocabCount}
              </span>
            )}
            {lesson.pdf_path && (
              <span className="inline-flex items-center gap-1 rounded-full bg-ink/[0.04] px-2 py-1 font-semibold text-ink/60" title={t('portal:mpLessonPdfHint', { topic: rawTitle })}>
                <FileText size={11} /> PDF
              </span>
            )}
          </span>
        </span>

        <span className={`hidden min-h-[36px] flex-shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold sm:inline-flex ${STATUS_STYLES[status] || STATUS_STYLES.not_started}`}>
          <StatusIcon status={status} />
          <span><StatusLabel status={status} /></span>
        </span>
        <ChevronRight size={18} className="mt-1 flex-shrink-0 text-ink/35 sm:mt-0" aria-hidden="true" />
      </Link>

      <div className="hidden flex-shrink-0 flex-col justify-center gap-2 border-l border-ink/[0.06] px-2.5 sm:flex">
        {lesson.pdf_path && onViewPdf && (
          <button type="button" onClick={() => onViewPdf(lesson)} title={t('viewPdf')} aria-label={t('viewPdf')} className="flex h-11 w-11 items-center justify-center rounded-xl border border-ink/10 bg-white/70 text-ink/60 hover:bg-brand-50 hover:text-brand-600">
            <FileText size={17} />
          </button>
        )}
        {vocabHref && (
          <Link to={vocabHref} title={t('vocabulary')} aria-label={t('vocabulary')} className="flex h-11 w-11 items-center justify-center rounded-xl border border-ink/10 bg-white/70 text-ink/60 hover:bg-brand-50 hover:text-brand-600">
            <Languages size={17} />
          </Link>
        )}
        {discussHref && (
          <Link to={discussHref} title={t('discuss')} aria-label={t('discuss')} className="hidden h-11 w-11 items-center justify-center rounded-xl border border-ink/10 bg-white/70 text-ink/60 hover:bg-brand-50 hover:text-brand-600 lg:flex">
            <MessageSquare size={17} />
          </Link>
        )}
      </div>
    </div>
  );
}
