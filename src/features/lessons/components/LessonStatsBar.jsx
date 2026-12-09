// LessonStatsBar.jsx
// Compact progress summary for the Lesson Hub V2 lesson list: a single row
// with progress ring + "34/200 · 17%" + streak + words covered. Purely
// presentational - the parent computes every value from lessonLogic.js +
// student_lesson_progress.
import { useTranslation } from 'react-i18next';
import { CheckCircle2, Flame, Languages } from 'lucide-react';

export default function LessonStatsBar({ total, completed, inProgress, remaining, streak, vocabCount }) {
  const { t } = useTranslation('lessons');
  const percent = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="rounded-xl border border-ink/[0.06] bg-white p-3 shadow-card sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Progress ring + headline stats */}
        <div className="flex items-center gap-3">
          <svg className="flex-shrink-0 h-10 w-10" viewBox="0 0 36 36" role="img" aria-label={`${percent}% complete`}>
            <circle className="text-ink/10" cx="18" cy="18" r="15.5" strokeWidth="5" fill="none" />
            <circle
              className="text-brand-500"
              cx="18"
              cy="18"
              r="15.5"
              strokeWidth="5"
              strokeDasharray={`${percent * 31.4 / 100} 31.4`}
              strokeDashoffset="0"
              strokeLinecap="round"
              fill="none"
              style={{ transform: 'rotate(-90deg)', transformOrigin: 'center' }}
            />
            <text x="18" y="20" className="text-ink font-display font-bold text-[10px]" textAnchor="middle" dominantBaseline="middle">{percent}%</text>
          </svg>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-ink">{completed} / {total}</p>
            <p className="text-xs font-medium text-ink/50">{t('progressPercent', { percent })}</p>
          </div>
        </div>

        {/* Secondary stats: streak + words */}
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span className="flex items-center gap-1.5 font-semibold text-ink">
            <Flame size={14} className="text-levelB" aria-hidden="true" />
            {t('streakLabel')}: {streak}
          </span>
          <span className="flex items-center gap-1.5 font-semibold text-ink">
            <Languages size={14} className="text-levelA" aria-hidden="true" />
            {t('vocabLearnedLabel')}: {vocabCount}
          </span>
        </div>
      </div>
    </div>
  );
}
