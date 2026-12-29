import { useCallback, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Clock, Layers, Sparkles, TrendingUp } from 'lucide-react';
import { useAcademy } from '../../../lib/AcademyDataContext';
import ErrorBanner from '../../../components/ErrorBanner';
import { SkeletonList } from '../../../components/Skeleton';
import LevelBadge from '../components/LevelBadge';
import { getReadingLibrary } from '../lib/readingApi';
import {
  groupLibrary,
  formatPercent,
  recommendationKey,
  statusKey,
  statusTone,
} from '../lib/readingModel';

export default function ReadingLibrary() {
  const { t } = useTranslation(['reading', 'common']);
  const { me } = useAcademy();
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setError(null);
    try {
      setData(await getReadingLibrary());
    } catch {
      setError(t('loadFailed'));
      setData({ exercises: [], level_stats: {} });
    }
  }, [t]);

  useEffect(() => {
    if (me) load();
  }, [me, load]);

  const levels = useMemo(
    () => groupLibrary(data?.exercises, data?.level_stats),
    [data],
  );

  const totals = useMemo(() => {
    const all = data?.exercises || [];
    const completed = all.filter((e) => e.my_status === 'completed').length;
    return { available: all.length, completed };
  }, [data]);

  if (!me) {
    return (
      <div className="rounded-xl border border-ink/[0.06] bg-white p-10 text-center shadow-card">
        <p className="font-display text-lg font-semibold text-ink">{t('notLinkedYet')}</p>
      </div>
    );
  }

  return (
    <div className="min-w-0">
      <header className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h1 className="font-display text-2xl font-bold tracking-tight text-ink">{t('title')}</h1>
          <p className="mt-1 max-w-[60ch] text-sm leading-relaxed text-ink/55">{t('subtitle')}</p>
        </div>
        {totals.available > 0 && (
          <div className="rounded-xl border border-ink/[0.06] bg-white px-4 py-2.5 shadow-card">
            <p className="text-[11px] font-bold uppercase tracking-wide text-ink/40">{t('overallProgress')}</p>
            <p className="font-display text-lg font-bold tabular-nums text-brand-600">
              {totals.completed} <span className="text-sm font-semibold text-ink/40">/ {totals.available}</span>
            </p>
          </div>
        )}
      </header>

      <ErrorBanner>{error}</ErrorBanner>

      {data === null ? (
        <SkeletonList count={3} />
      ) : (data.exercises || []).length === 0 ? (
        <div className="overflow-hidden rounded-2xl border border-ink/[0.06] bg-white p-10 text-center shadow-card">
          <BookOpen className="mx-auto text-brand-500" size={22} aria-hidden />
          <h2 className="mt-4 font-display text-xl font-bold text-ink">{t('emptyTitle')}</h2>
          <p className="mx-auto mt-2 max-w-[42ch] text-sm text-ink/55">{t('emptyBody')}</p>
        </div>
      ) : (
        <div className="space-y-6">
          {levels.map((level) => (
            <LevelSection key={level.key} level={level} recommended={data?.recommended_level === level.key} />
          ))}
        </div>
      )}

      <p className="mt-6 rounded-xl bg-ink/[0.04] px-4 py-3 text-xs leading-relaxed text-ink/50">
        {t('levelDisclaimer')}
      </p>
    </div>
  );
}

function LevelSection({ level, recommended }) {
  const { t } = useTranslation(['reading', 'common']);
  const { stats, exercises } = level;
  const remaining = Math.max(0, Number(stats.available || 0) - Number(stats.completed || 0));
  const progress = Math.min(100, Math.max(0, Number(stats.progress_pct || 0)));
  const recKey = stats.completed > 0 ? recommendationKey(stats.avg_best_pct) : null;

  return (
    <section aria-label={t(level.nameKey)} className="overflow-hidden rounded-2xl border border-ink/[0.06] bg-white shadow-card">
      <div className="border-b border-ink/[0.06] px-4 py-4 sm:px-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex min-w-0 items-start gap-3">
            <LevelBadge level={level.key} label={level.label} />
            <div className="min-w-0">
              <h2 className="font-display text-base font-bold text-ink">{t(level.nameKey)}</h2>
              <p className="mt-0.5 text-xs text-ink/50">
                {t('levelSummary', {
                  available: stats.available,
                  completed: stats.completed,
                  remaining,
                })}
              </p>
              {recommended && (
                <p className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-brand-50 px-2 py-0.5 text-[11px] font-bold text-brand-700">
                  <Sparkles size={11} aria-hidden /> {t('recommendedForYou')}
                </p>
              )}
            </div>
          </div>
          <div className="text-right">
            <p className="font-display text-lg font-bold tabular-nums text-ink">
              {stats.avg_best_pct != null ? `${formatPercent(stats.avg_best_pct)}%` : t('noScoreYet')}
            </p>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-ink/40">{t('averageScore')}</p>
          </div>
        </div>

        <div className="mt-3.5">
          <div className="flex items-center justify-between text-[11px] font-bold text-ink/45">
            <span>{t('progressLabel')}</span>
            <span className="tabular-nums">{progress}%</span>
          </div>
          <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-ink/[0.07]">
            <div className="h-full rounded-full bg-brand-500 transition-all" style={{ width: `${progress}%` }} />
          </div>
        </div>

        {recKey && (
          <p className="mt-2.5 flex items-start gap-1.5 text-xs leading-relaxed text-ink/55">
            <TrendingUp size={13} className="mt-0.5 shrink-0 text-brand-500" aria-hidden />
            {t(recKey)}
          </p>
        )}
      </div>

      <ul className="divide-y divide-ink/[0.06]">
        {exercises.map((exercise) => (
          <li key={exercise.id}>
            <Link
              to={`/reading/${exercise.id}`}
              className="flex min-h-[64px] items-center justify-between gap-3 px-4 py-3.5 transition-colors hover:bg-brand-50/40 sm:px-5"
            >
              <div className="min-w-0">
                <p className="truncate font-display text-sm font-bold text-ink">{exercise.title}</p>
                <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-ink/45">
                  <span className="inline-flex items-center gap-1">
                    <Layers size={11} aria-hidden /> {t('wordCount', { n: exercise.word_count })}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock size={11} aria-hidden /> {t('minutes', { n: exercise.reading_minutes })}
                  </span>
                  <span>{t('questionCount', { n: exercise.question_count })}</span>
                  {exercise.my_best_pct != null && (
                    <span className="font-bold text-brand-600">{t('bestPercent', { pct: formatPercent(exercise.my_best_pct) })}</span>
                  )}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ring-1 ${statusTone(exercise.my_status)}`}>
                  {t(statusKey(exercise.my_status))}
                </span>
                <ArrowRight size={15} className="text-ink/30" aria-hidden />
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
