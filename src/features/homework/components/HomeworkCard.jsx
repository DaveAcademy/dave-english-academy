// HomeworkCard.jsx
// Unified homework card for both lesson homework and teacher assignments.
// Type prop distinguishes: 'lesson' | 'teacher'.
// Keeps card compact; secondary info moves to detail view.
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  BookOpen, Clock, CheckCircle2, AlertCircle, FileText, Download,
  MessageSquare, Languages, Target, Sparkles, PenTool, ChevronRight,
  Award, FileText as FileTextIcon, Image as ImageIcon
} from 'lucide-react';
import StatusPill from '../../../shared/components/StatusPill';
import { LevelBadge } from '../../../components/Badge';
import { translatedLessonTitle } from '../../../lib/lessonLogic';
import HomeworkDeadlinePill from './HomeworkDeadlinePill';
import HomeworkSubmissionBadge from './HomeworkSubmissionBadge';
import StageProgressDots from './StageProgressDots';

const STAGE_ICONS = {
  vocabulary: { icon: Languages, color: 'text-brand-500', labelKey: 'lhVocabulary' },
  grammar: { icon: PenTool, color: 'text-amber-500', labelKey: 'lhSentences' },
  practice: { icon: Target, color: 'text-emerald-500', labelKey: 'lhQuizzes' },
  review: { icon: Sparkles, color: 'text-violet-500', labelKey: 'lhReview' },
};

export default function HomeworkCard({
  // Common
  title,
  type, // 'lesson' | 'teacher'
  deadline,
  status, // journey key for teacher: notSubmitted/submitted/underReview/needsCorrection/approved/completed
  lessonStatus, // LESSON_STATUS for lesson homework
  lessonNumber,
  lessonTitle,
  lessonId,
  homeworkId,
  onOpenDetail,
  onOpenPDF,
  onSubmit,
  onOpenLesson,
  onDiscuss,
  // Lesson homework specific
  vocabCount,
  stageProgress, // { done, total }
  lessonHomeworkId,
  lessonStatusKey,
  // Teacher assignment specific
  journeyKey,
  journeyTone,
  hasSubmission,
  isValidSubmission,
  isOverdue,
  graded,
  score,
  feedback,
  lesson,
  level,
  submissionFiles,
  assignmentFile,
  teacherFileUrl,
  teacherFileName,
  statusJourney, // { key, tone, labelKey }
  overdue,
  teacherGraded,
  teacherScore,
  teacherFeedback,
  assignmentFileUrl,
  assignmentFileName,
  teacherSubmissionFiles,
  teacherJourney,
  // Callbacks
  onOpenDetails,
  onOpenFlow,
  onOpenChat,
  onOpenTeacherPDF,
  onViewSubmission,
  onDownloadAssignment,
  onRemoveSubmission,
}) {
  const { t } = useTranslation(['homework', 'common', 'portal']);
  const isLesson = type === 'lesson';

  const journeyLabels = {
    notSubmitted: 'notSubmitted',
    submitted: 'filterSubmitted',
    underReview: 'journeyReviewing',
    needsCorrection: 'journeyNeedsCorrection',
    approved: 'journeyGreatWork',
    completed: 'journeyCompleted',
  };

  const lessonStatusLabels = {
    completed: 'lhCompleted',
    in_progress: 'lhInProgress',
    not_started: 'lhNotStarted',
    locked: 'lhLocked',
  };

  if (isLesson) {
    const locked = lessonStatusKey === 'locked';
    const lst = lessonStatusKey;
    const vocab = vocabCount > 0 ? t('lhWords', { count: vocabCount }) : null;
    const stageDots = stageProgress && stageProgress.total > 0 ? (
      <StageProgressDots done={stageProgress.done} total={stageProgress.total} />
    ) : null;
    const ctaLabel = lst === 'completed' ? t('ctaReview') : lst === 'in_progress' ? t('ctaContinue') : t('ctaStart');

    return (
      <article className={`overflow-hidden rounded-[24px] border bg-white/85 shadow-card backdrop-blur-sm transition-all hover:shadow-[0_10px_30px_rgba(27,36,48,0.08)] ${locked ? 'border-ink/[0.06] opacity-90' : lst === 'completed' ? 'border-active/20' : 'border-ink/[0.06]'}`}>
        <div className={`h-1.5 w-full ${lst === 'completed' ? 'bg-gradient-to-r from-active to-emerald-400' : lst === 'in_progress' ? 'bg-gradient-to-r from-brand-500 to-sky-400' : 'bg-ink/[0.06]'}`} />
        <div className="p-4 sm:p-5">
          <div className="flex items-start gap-3">
            <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-display text-sm font-bold ring-1 ${locked ? 'bg-ink/5 text-ink/40 ring-ink/10' : lst === 'completed' ? 'bg-active/10 text-active ring-active/20' : 'bg-brand-50 text-brand-700 ring-brand-100'}`}>
              {locked ? (
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
              ) : (
                lessonNumber != null ? lessonNumber : <BookOpen size={18} />
              )}
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <Link to={`/my-lessons/${lessonId}`} className="break-words font-display text-[15px] font-bold leading-tight text-ink hover:text-brand-600 hover:underline sm:text-base" onClick={(e) => e.stopPropagation()}>
                  {lessonNumber != null ? `#${lessonNumber} · ` : ''}{lessonTitle}
                </Link>
                <span className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-bold ring-1 ${lessonStatusKey === 'completed' ? 'bg-active/10 text-active ring-active/20' : lessonStatusKey === 'in_progress' ? 'bg-brand-50 text-brand-700 ring-brand-100' : 'bg-ink/5 text-ink/60 ring-ink/10'}`}>
                  {t(lessonStatusLabels[lessonStatusKey] || 'lhNotStarted')}
                </span>
              </div>

              <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink/50">
                {vocabCount > 0 && (
                  <span className="inline-flex items-center gap-1"><svg className="h-3.5 w-3.5 text-ink/30" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>{t('lhWords', { count: vocabCount })}</span>
                )}
                {stageProgress && stageProgress.total > 0 && (
                  <span className="inline-flex items-center gap-1"><svg className="h-3.5 w-3.5 text-ink/30" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>{stageProgress.done}/{stageProgress.total} stages</span>
                )}
              </div>

              {stageDots && <div className="mt-1.5">{stageDots}</div>}
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onOpenLesson?.(lessonId)}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-brand-600 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
            >
              <BookOpen size={13} /> {t('lhOpenLesson')}
            </button>
            {lessonHomeworkId && (
              <>
                <button
                  type="button"
                  onClick={() => onOpenDetail?.(lessonHomeworkId)}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-ink/10 bg-white px-3 py-2 text-xs font-semibold text-ink/70 transition-colors hover:bg-ink/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
                >
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg> {t('detailsShow')}
                </button>
                {vocabCount > 0 && (
                  <Link to={`/my-vocabulary?lesson=${lessonId}`} className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-ink/10 bg-white px-3 py-2 text-xs font-semibold text-ink/70 transition-colors hover:bg-ink/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500">
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg> {t('lhVocabulary')}
                  </Link>
                )}
              </>
            )}
          </div>
        </div>
      </article>
    );
  }

  // Teacher assignment card
  const journey = teacherJourney || { key: 'notSubmitted', tone: 'neutral' };
  const hasSub = teacherSubmissionFiles?.length > 0 || Boolean(teacherJourney?.key !== 'notSubmitted');
  const isOverdueFlag = overdue && !teacherGraded;

  return (
    <article className={`group min-w-0 overflow-hidden rounded-2xl border bg-white shadow-card transition-shadow hover:shadow-[0_4px_24px_rgba(27,36,48,0.08)] ${isOverdue && !teacherGraded ? 'border-inactive/20' : teacherGraded ? 'border-brand-100' : 'border-ink/[0.06]'}`}>
      <div className={`h-1 w-full ${teacherGraded ? 'bg-brand-500' : hasSub ? 'bg-active' : isOverdueFlag ? 'bg-inactive' : 'bg-ink/5'}`} />
      <div className="p-3 sm:p-4">
        <div className="flex items-start gap-3">
          <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ring-1 ${teacherGraded ? 'bg-brand-50 text-brand-600 ring-brand-100' : hasSub ? 'bg-emerald-50 text-emerald-600 ring-emerald-100' : 'bg-paper text-ink/40 ring-ink/5'}`}>
            {teacherGraded ? (
              <Award size={18} aria-hidden="true" />
            ) : hasSub ? (
              <CheckCircle2 size={18} aria-hidden="true" />
            ) : (
              <BookOpen size={18} aria-hidden="true" />
            )}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-1.5">
              <h3 className="break-words font-display text-[15px] font-bold leading-tight text-ink sm:text-base">{title}</h3>
              {/* prominent status badge using granular journey status */}
              <StatusPill tone={journey.tone}>
                {t(journeyLabels[journey.key] || 'notSubmitted')}
              </StatusPill>
              {teacherGraded && (
                <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2 py-0.5 text-[11px] font-bold text-brand-700 ring-1 ring-brand-100">
                  <Award size={10} /> {t('scoreOutOf', { score: teacherScore })}
                </span>
              )}
            </div>

            <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink/50">
              <span className="inline-flex items-center gap-1">
                <Clock size={12} className="text-ink/30" aria-hidden="true" />
                {isOverdueFlag ? (
                  <span className="font-semibold text-inactive">{t('dueDateOverdue', { date: deadline })}</span>
                ) : (
                  <span>{t('due', { date: deadline })}</span>
                )}
              </span>
              {lesson ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-paper px-2 py-0.5 font-medium text-ink/60">
                  <FileTextIcon size={11} aria-hidden="true" /> {t('portal:mpLessonShort', { number: lesson.curriculum_lessons?.lesson_number ?? '·', topic: lesson.topic })}
                </span>
              ) : null}
              {level && <span className="rounded-full bg-ink px-1.5 py-0.5 text-[10px] font-bold text-white">{level}</span>}
            </div>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onOpenFlow?.(homeworkId)}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-brand-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm transition-colors hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
          >
            {t('ctaStart')}
          </button>
          <button
            type="button"
            onClick={() => onOpenDetails?.(homeworkId)}
            className="inline-flex min-h-[44px] items-center rounded-xl border border-ink/10 bg-white px-3.5 py-2.5 text-xs font-semibold text-ink/70 shadow-sm transition-colors hover:bg-ink/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg> Details
          </button>
          <Link to={`/chat?type=homework&id=${homeworkId}`} className="ml-auto inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-ink/10 bg-white px-3.5 py-2.5 text-xs font-semibold text-ink/70 shadow-sm transition-colors hover:bg-ink/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500">
            <MessageSquare size={14} aria-hidden="true" /> {t('discuss')}
          </Link>
        </div>
      </div>
    </article>
  );
}