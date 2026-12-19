import { useCallback, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AlertTriangle, BarChart3, BookOpen, ChevronRight, Users, X } from 'lucide-react';
import ErrorBanner from '../../../components/ErrorBanner';
import { SkeletonList } from '../../../components/Skeleton';
import LevelBadge from '../components/LevelBadge';
import { listReadingStaffOverview, listReadingStaffResults } from '../lib/readingApi';
import {
  formatDate,
  formatPercent,
  statusKey,
  statusTone,
} from '../lib/readingModel';

const TABS = ['exercises', 'students', 'groups'];

export default function ReadingAnalytics() {
  const { t, i18n } = useTranslation(['reading', 'common']);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [tab, setTab] = useState('exercises');
  const [selected, setSelected] = useState(null);
  const [roster, setRoster] = useState(null);
  const [rosterError, setRosterError] = useState(null);

  const load = useCallback(async () => {
    setError(null);
    try {
      setData(await listReadingStaffOverview());
    } catch (e) {
      setError(e?.message === 'staff only' ? t('staffOnly') : t('loadFailed'));
      setData({ is_admin: false, exercises: [], students: [], groups: [] });
    }
  }, [t]);

  useEffect(() => { load(); }, [load]);

  const openRoster = useCallback(async (exercise) => {
    setSelected(exercise);
    setRoster(null);
    setRosterError(null);
    try {
      setRoster(await listReadingStaffResults(exercise.id));
    } catch {
      setRosterError(t('loadFailed'));
    }
  }, [t]);

  const summary = useMemo(() => {
    if (!data) return null;
    const exercises = data.exercises || [];
    const withResults = exercises.filter((e) => Number(e.completions) > 0);
    const avg = withResults.length
      ? withResults.reduce((sum, e) => sum + Number(e.avg_best_pct || 0), 0) / withResults.length
      : null;
    const completions = exercises.reduce((sum, e) => sum + Number(e.completions || 0), 0);
    const activeStudents = (data.students || []).filter((s) => Number(s.completed) > 0).length;
    return { exercises: exercises.length, completions, avg, activeStudents };
  }, [data]);

  const difficult = useMemo(() => {
    if (!data) return [];
    return (data.exercises || [])
      .filter((e) => Number(e.completions) > 0 && Number(e.avg_best_pct) < 60)
      .sort((a, b) => Number(a.avg_best_pct) - Number(b.avg_best_pct))
      .slice(0, 4);
  }, [data]);

  return (
    <div className="min-w-0">
      <header className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h1 className="font-display text-2xl font-bold tracking-tight text-ink">{t('staffTitle')}</h1>
          <p className="mt-1 max-w-[64ch] text-sm leading-relaxed text-ink/55">{t('staffSubtitle')}</p>
        </div>
        {data?.generated_at && (
          <p className="text-[11px] text-ink/40">{t('generatedAt', { date: formatDate(data.generated_at, i18n.language) })}</p>
        )}
      </header>

      <ErrorBanner>{error}</ErrorBanner>

      {data === null ? (
        <SkeletonList count={3} />
      ) : (
        <div className="space-y-4">
          {summary && (
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              <StatCard icon={BookOpen} label={t('statExercises')} value={summary.exercises} />
              <StatCard icon={BarChart3} label={t('statCompletions')} value={summary.completions} />
              <StatCard icon={Users} label={t('statActiveStudents')} value={summary.activeStudents} />
              <StatCard
                icon={BarChart3}
                label={t('statAverage')}
                value={summary.avg != null ? `${formatPercent(summary.avg)}%` : t('noData')}
              />
            </div>
          )}

          {difficult.length > 0 && (
            <section className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
              <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-amber-800">
                <AlertTriangle size={13} aria-hidden /> {t('needsAttention')}
              </p>
              <ul className="mt-2 space-y-1">
                {difficult.map((e) => (
                  <li key={e.id}>
                    <button
                      type="button"
                      onClick={() => openRoster(e)}
                      className="flex w-full items-center justify-between gap-2 rounded-lg px-1 py-1 text-left text-xs text-amber-900 hover:bg-amber-100"
                    >
                      <span className="min-w-0 truncate font-semibold">{e.title}</span>
                      <span className="shrink-0 tabular-nums">
                        {formatPercent(e.avg_best_pct)}% · {t('completionsCount', { n: e.completions })}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <div className="flex flex-wrap gap-1.5">
            {TABS.map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setTab(key)}
                className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-bold transition-colors ${
                  tab === key ? 'bg-brand-600 text-white' : 'bg-white text-ink/60 ring-1 ring-ink/[0.08] hover:text-brand-700'
                }`}
              >
                {t(`tab.${key}`)}
              </button>
            ))}
          </div>

          {tab === 'exercises' && (
            <TableShell headers={[t('colExercise'), t('colLevel'), t('colCompletions'), t('colAverage'), t('colStruggling'), t('colRange'), '']}>
              {(data.exercises || []).map((e) => (
                <tr key={e.id} className="border-t border-ink/[0.06]">
                  <td className="px-3 py-2.5">
                    <button type="button" onClick={() => openRoster(e)} className="text-left text-sm font-semibold text-ink hover:text-brand-700">
                      {e.title}
                    </button>
                  </td>
                  <td className="px-3 py-2.5"><LevelBadge level={e.level} label={String(e.level).toUpperCase()} /></td>
                  <td className="px-3 py-2.5 tabular-nums text-sm text-ink/70">{e.completions}</td>
                  <td className={`px-3 py-2.5 tabular-nums text-sm font-semibold ${Number(e.avg_best_pct) < 60 && Number(e.completions) > 0 ? 'text-rose-600' : 'text-ink/70'}`}>
                    {e.avg_best_pct != null ? `${formatPercent(e.avg_best_pct)}%` : '-'}
                  </td>
                  <td className="px-3 py-2.5 tabular-nums text-sm text-ink/70">{e.struggling || 0}</td>
                  <td className="px-3 py-2.5 whitespace-nowrap tabular-nums text-xs text-ink/45">
                    {e.min_best_pct != null ? `${formatPercent(e.min_best_pct)}–${formatPercent(e.max_best_pct)}%` : '-'}
                  </td>
                  <td className="px-3 py-2.5 text-right">
                    <button type="button" onClick={() => openRoster(e)} aria-label={t('openRoster')} className="rounded-lg p-1 text-ink/35 hover:bg-brand-50 hover:text-brand-700">
                      <ChevronRight size={15} aria-hidden />
                    </button>
                  </td>
                </tr>
              ))}
            </TableShell>
          )}

          {tab === 'students' && (
            <TableShell headers={[t('colStudent'), t('colLevel'), t('colGroup'), t('colCompleted'), t('colAverage'), t('colStruggling'), t('colLastActivity')]}>
              {(data.students || []).map((s) => (
                <tr key={s.student_id} className="border-t border-ink/[0.06]">
                  <td className="px-3 py-2.5 text-sm font-semibold text-ink">{s.name}</td>
                  <td className="px-3 py-2.5 text-xs font-bold text-ink/55">{s.academy_level}</td>
                  <td className="px-3 py-2.5 text-xs text-ink/55">{s.group_name || '-'}</td>
                  <td className="px-3 py-2.5 tabular-nums text-sm text-ink/70">{s.completed || 0}</td>
                  <td className={`px-3 py-2.5 tabular-nums text-sm font-semibold ${Number(s.avg_pct) < 60 && Number(s.completed) > 0 ? 'text-rose-600' : 'text-ink/70'}`}>
                    {s.avg_pct != null ? `${formatPercent(s.avg_pct)}%` : '-'}
                  </td>
                  <td className="px-3 py-2.5 tabular-nums text-sm text-ink/70">{s.struggling_count || 0}</td>
                  <td className="px-3 py-2.5 whitespace-nowrap text-xs text-ink/45">
                    {s.last_activity ? formatDate(s.last_activity, i18n.language) : t('never')}
                  </td>
                </tr>
              ))}
            </TableShell>
          )}

          {tab === 'groups' && (
            <TableShell headers={[t('colLevel'), t('colGroup'), t('colStudents'), t('colActive'), t('colAverage')]}>
              {(data.groups || []).map((g) => (
                <tr key={`${g.level}-${g.group_name || 'none'}`} className="border-t border-ink/[0.06]">
                  <td className="px-3 py-2.5 text-xs font-bold text-ink/55">{g.level}</td>
                  <td className="px-3 py-2.5 text-sm text-ink/70">{g.group_name || t('noGroup')}</td>
                  <td className="px-3 py-2.5 tabular-nums text-sm text-ink/70">{g.students}</td>
                  <td className="px-3 py-2.5 tabular-nums text-sm text-ink/70">{g.active_students}</td>
                  <td className="px-3 py-2.5 tabular-nums text-sm font-semibold text-ink/70">
                    {g.avg_pct != null ? `${formatPercent(g.avg_pct)}%` : '-'}
                  </td>
                </tr>
              ))}
            </TableShell>
          )}
        </div>
      )}

      {selected && (
        <div className="fixed inset-0 z-40 flex items-end justify-center bg-ink/30 p-0 backdrop-blur-[2px] sm:items-center sm:p-4" role="presentation">
          <div role="dialog" aria-modal="true" aria-label={t('rosterTitle')} className="max-h-[88vh] w-full max-w-4xl overflow-hidden rounded-t-2xl bg-white shadow-xl sm:rounded-2xl">
            <div className="flex items-start justify-between gap-3 border-b border-ink/[0.06] px-4 py-3 sm:px-5">
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-wide text-ink/40">{t('rosterTitle')}</p>
                <h2 className="mt-0.5 truncate font-display text-base font-bold text-ink">{selected.title}</h2>
                <p className="text-xs text-ink/50">
                  {t('completionsCount', { n: selected.completions })} ·{' '}
                  {selected.avg_best_pct != null ? `${t('averageScore')}: ${formatPercent(selected.avg_best_pct)}%` : t('noData')}
                </p>
              </div>
              <button
                type="button"
                onClick={() => { setSelected(null); setRoster(null); setRosterError(null); }}
                className="rounded-lg p-1.5 text-ink/50 hover:bg-ink/[0.05]"
                aria-label={t('closeRoster')}
              >
                <X size={16} aria-hidden />
              </button>
            </div>
            <div className="max-h-[70vh] overflow-auto px-4 py-3 sm:px-5">
              <ErrorBanner>{rosterError}</ErrorBanner>
              {!roster ? (
                <p className="py-6 text-center text-sm text-ink/40">{t('loading')}</p>
              ) : (
                <div className="ap-tablewrap overflow-x-auto">
                  <table className="w-full min-w-[640px] text-left">
                    <thead>
                      <tr className="bg-ink/[0.03] text-[10px] font-bold uppercase tracking-wide text-ink/45">
                        {[t('colStudent'), t('colGroup'), t('colStatus'), t('colAttempts'), t('colBest'), t('colLatest'), t('colLastActivity')].map((h) => (
                          <th key={h} className="px-3 py-2">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {(roster.results || []).map((r) => (
                        <tr key={r.student_id} className="border-t border-ink/[0.06]">
                          <td className="px-3 py-2 text-sm font-semibold text-ink">{r.name}</td>
                          <td className="px-3 py-2 text-xs text-ink/55">{r.group_name || '-'}</td>
                          <td className="px-3 py-2">
                            <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ring-1 ${statusTone(r.status)}`}>
                              {t(statusKey(r.status))}
                            </span>
                          </td>
                          <td className="px-3 py-2 tabular-nums text-xs text-ink/60">{r.attempts}</td>
                          <td className="px-3 py-2 tabular-nums text-xs font-semibold text-ink/70">
                            {r.best_pct != null ? `${formatPercent(r.best_pct)}%` : '-'}
                          </td>
                          <td className="px-3 py-2 tabular-nums text-xs text-ink/70">
                            {r.latest_pct != null ? `${formatPercent(r.latest_pct)}%` : '-'}
                          </td>
                          <td className="px-3 py-2 whitespace-nowrap text-xs text-ink/45">
                            {r.last_submitted_at ? formatDate(r.last_submitted_at, i18n.language) : t('never')}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({ icon: Icon, label, value }) {
  return (
    <div className="rounded-2xl border border-ink/[0.06] bg-white p-3.5 shadow-card">
      <Icon size={15} className="text-brand-500" aria-hidden />
      <p className="mt-1.5 font-display text-xl font-bold tabular-nums text-ink">{value}</p>
      <p className="text-[11px] font-semibold uppercase tracking-wide text-ink/40">{label}</p>
    </div>
  );
}

function TableShell({ headers, children }) {
  return (
    <div className="ap-reading-analytics overflow-x-auto rounded-2xl border border-ink/[0.06] bg-white shadow-card">
      <table className="w-full min-w-[620px] text-left">
        <thead>
          <tr className="bg-ink/[0.03] text-[10px] font-bold uppercase tracking-wide text-ink/45">
            {headers.map((h, i) => (
              <th key={`${h}-${i}`} className="whitespace-nowrap px-3 py-2.5">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}
