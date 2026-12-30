// GroupAnalytics.jsx — admin-only performance analytics inside the Groups
// section (Performance / Comparison / Trends tabs). All aggregates come
// from the server-side get_group_analytics / get_group_attention RPCs
// (administrator-enforced); this component only formats results, applies
// small-sample guards, and derives highlights/attention flags.
import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AlertTriangle, TrendingDown, TrendingUp, Award, CalendarCheck2 } from 'lucide-react';
import { useAcademy } from '../../lib/AcademyDataContext';
import { getGroupAnalytics, getGroupAttention } from '../../lib/storageBridge';
import { levelDisplayName } from '../../lib/levels';
import { studentDisplayName } from '../../lib/groupUtils';

const LEVEL_BAR = { A: 'bg-levelA', B: 'bg-levelB', C: 'bg-levelC', D: 'bg-levelD' };
const DAY = 86400000;

function pct(num, den) {
  return den > 0 ? (100 * num) / den : null;
}
function fmtPct(v) {
  return v == null || Number.isNaN(v) ? '—' : `${Math.round(v)}%`;
}
function fmtDelta(v) {
  if (v == null || Number.isNaN(v)) return '—';
  const r = Math.round(v);
  return `${r > 0 ? '+' : ''}${r}%`;
}
function isNoData(c, m) {
  return (m.n(c) || 0) === 0 || m.value(c) == null;
}
function isLimited(c, m) {
  return !isNoData(c, m) && ((c.students_n || 0) < 5 || (m.n(c) || 0) < m.minEvents);
}
function sampleLabel(c, m, t) {
  const n = m.n(c) || 0;
  if (isNoData(c, m)) return t(m.noDataKey || 'analytics.noDataAvailable');
  if (isLimited(c, m)) return t('analytics.limitedData', { count: n });
  return `n=${n}`;
}
const PANEL = 'ap-panel rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white/95 dark:bg-slate-900/92 backdrop-blur-md shadow-[0_8px_28px_rgba(15,23,42,0.08)]';
const PANEL_SOFT = 'ap-panel rounded-2xl border border-slate-200/70 dark:border-white/10 bg-white/92 dark:bg-slate-900/88 backdrop-blur-sm shadow-[0_6px_20px_rgba(15,23,42,0.06)]';
function iso(d) {
  return d.toISOString().slice(0, 10);
}
function addDays(s, n) {
  const d = new Date(`${s}T12:00:00`);
  d.setTime(d.getTime() + n * DAY);
  return iso(d);
}

export default function GroupAnalytics({ tab }) {
  const { t } = useTranslation('groups');
  const { students, groups, levelLabels } = useAcademy();
  const today = iso(new Date());
  const [preset, setPreset] = useState('30d');
  const [from, setFrom] = useState(addDays(today, -29));
  const [to, setTo] = useState(today);
  const [data, setData] = useState(null);
  const [prev, setPrev] = useState(null);
  const [attention, setAttention] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [cmpMetric, setCmpMetric] = useState('attended');
  const [trendMetric, setTrendMetric] = useState('att');

  const applyPreset = (p) => {
    setPreset(p);
    if (p === 'all') { setFrom(data?.meta?.earliest_date || '2026-07-01'); setTo(today); }
    else { const n = { '7d': 7, '30d': 30, '90d': 90 }[p] || 30; setFrom(addDays(today, -(n - 1))); setTo(today); }
  };

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true); setError('');
      try {
        const days = Math.round((new Date(to) - new Date(from)) / DAY) + 1;
        const prevTo = addDays(from, -1);
        const prevFrom = addDays(prevTo, -(days - 1));
        const [cur, prv, att] = await Promise.all([
          getGroupAnalytics(from, to),
          getGroupAnalytics(prevFrom, prevTo),
          getGroupAttention(from, to),
        ]);
        if (cancelled) return;
        setData(cur); setPrev(prv); setAttention(Array.isArray(att) ? att : []);
      } catch (e) {
        if (!cancelled) setError(e?.message || 'load failed');
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, [from, to]);

  const cohorts = useMemo(() => {
    const LEVEL_ORDER = { A: 0, B: 1, C: 2, D: 3 };
    return [...(data?.cohorts || [])].sort((a, b) => {
      if (a.kind !== b.kind) return a.kind === 'level' ? -1 : 1;
      if (a.kind === 'level') return (LEVEL_ORDER[a.code] ?? 99) - (LEVEL_ORDER[b.code] ?? 99);
      return String(a.label || a.key || '').localeCompare(String(b.label || b.key || ''));
    });
  }, [data]);
  const prevByKey = useMemo(() => {
    const m = {};
    (prev?.cohorts || []).forEach((c) => { m[c.key] = c; });
    return m;
  }, [prev]);
  const groupsById = useMemo(() => Object.fromEntries((groups || []).map((g) => [String(g.id), g])), [groups]);
  const studentsById = useMemo(() => Object.fromEntries((students || []).map((s) => [String(s.id), s])), [students]);

  const cohortLabel = (c) => (c.kind === 'level'
    ? levelDisplayName(c.code, levelLabels, t)
    : (groupsById[String(c.gid)]?.name || c.label || c.key));
  const barClass = (c) => (c.kind === 'level' ? (LEVEL_BAR[c.code] || 'bg-brand-500') : 'bg-brand-500');

  // Metric definitions: value(c) -> number|null, n(c) -> denominator/events.
  const METRICS = [
    { key: 'attended', label: t('analytics.mAttended'), tip: t('analytics.tipAttended'), value: (c) => pct((c.att_present || 0) + (c.att_late || 0), c.att_n), n: (c) => c.att_n, minEvents: 20 },
    { key: 'hwCompletion', label: t('analytics.mHwCompletion'), tip: t('analytics.tipHwCompletion'), value: (c) => pct(c.hw_completed || 0, c.hw_instances), n: (c) => c.hw_instances, minEvents: 10 },
    { key: 'hwAccuracy', label: t('analytics.mHwAccuracy'), tip: t('analytics.tipHwAccuracy'), value: (c) => pct(c.hw_answers_correct || 0, c.hw_answers_n), n: (c) => c.hw_answers_n, minEvents: 20 },
    { key: 'hwOnTime', label: t('analytics.mHwOnTime'), tip: t('analytics.tipHwOnTime'), value: (c) => ((c.hw_ontime_eligible || 0) > 0 ? pct(c.hw_ontime || 0, c.hw_ontime_eligible) : null), n: (c) => c.hw_ontime_eligible, minEvents: 1, noDataKey: 'analytics.insufficientDeadline' },
    { key: 'hwActivity', label: t('analytics.mHwActivity'), tip: t('analytics.tipHwActivity'), value: (c) => (c.hw_activity_completed == null ? null : Number(c.hw_activity_completed)), n: (c) => c.hw_activity_completed ?? 0, minEvents: 0, fmt: 'num' },
    { key: 'examAvg', label: t('analytics.mExam'), tip: t('analytics.tipExam'), value: (c) => c.exam_avg_pct, n: (c) => c.exam_n, minEvents: 5 },
    { key: 'onlineAvg', label: t('analytics.mOnline'), tip: t('analytics.tipOnline'), value: (c) => c.online_avg_pct, n: (c) => c.online_n, minEvents: 5 },
    { key: 'curriculum', label: t('analytics.mCurriculum'), tip: t('analytics.tipCurriculum'), value: (c) => c.curr_overall_pct, n: (c) => c.students_n, minEvents: 5 },
    { key: 'games', label: t('analytics.mGames'), tip: t('analytics.tipGames'), value: (c) => pct(c.game_words_correct || 0, c.game_words_total), n: (c) => c.game_sessions, minEvents: 20 },
    { key: 'pointsPerStudent', label: t('analytics.mPoints'), tip: t('analytics.tipPoints'), value: (c) => (c.students_n > 0 ? (c.points_net || 0) / c.students_n : null), n: (c) => c.students_n, minEvents: 5, fmt: 'num' },
  ];
  const metricByKey = Object.fromEntries(METRICS.map((m) => [m.key, m]));
  const PRIMARY_KEYS = new Set(['attended', 'hwCompletion', 'hwAccuracy', 'examAvg', 'onlineAvg']);
  const primaryMetrics = METRICS.filter((m) => PRIMARY_KEYS.has(m.key));
  const detailMetrics = METRICS.filter((m) => !PRIMARY_KEYS.has(m.key));
  const [expanded, setExpanded] = useState({});
  const [showAttention, setShowAttention] = useState(false);
  const toggleExpanded = (key) => setExpanded((x) => ({ ...x, [key]: !x[key] }));
  const isSmall = (c, m) => isLimited(c, m);
  const fmtVal = (m, v) => (m.fmt === 'num' ? (v == null ? '—' : String(Math.round(v))) : fmtPct(v));

  const highlights = useMemo(() => {
    const out = [];
    const tracked = METRICS.filter((m) => m.fmt !== 'num');
    let best = null;
    cohorts.forEach((c) => {
      const p = prevByKey[c.key];
      if (!p) return;
      tracked.forEach((m) => {
        // valid comparison only: both periods must have real data and sufficient sample; never treat missing as zero
        if (isNoData(c, m) || isNoData(p, m) || isSmall(c, m) || isSmall(p, m)) return;
        const cur = m.value(c);
        const prev = m.value(p);
        if (cur == null || prev == null) return;
        const d = cur - prev; // percentage points
        if (d >= 5 && (!best || d > best.delta)) best = { c, m, delta: d };
      });
      const attM = metricByKey.attended;
      if (!isSmall(c, attM) && attM.value(c) >= 99) out.push({ kind: 'perfect', c });
    });
    if (best) out.push({ kind: 'improver', ...best });
    return out;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cohorts, prevByKey]);

  const attentionList = useMemo(() => {
    const cutoff = addDays(to, -14);
    return (attention || []).map((a) => {
      const flags = [];
      if (a.att_pct != null && (a.att_n || 0) >= 5 && a.att_pct < 80) flags.push(t('analytics.flagAttendance'));
      if (a.stage_pct != null && (a.stage_n || 0) >= 3 && a.stage_pct < 50) flags.push(t('analytics.flagHomework'));
      if (a.exam_avg_pct != null && a.exam_avg_pct < 50) flags.push(t('analytics.flagExam'));
      if (a.online_avg_pct != null && a.online_avg_pct < 50) flags.push(t('analytics.flagOnline'));
      if (!a.last_activity || a.last_activity < cutoff) flags.push(t('analytics.flagInactive'));
      return { ...a, flags };
    }).filter((a) => a.flags.length > 0)
      .sort((x, y) => y.flags.length - x.flags.length);
  }, [attention, to, t]);

  const weeklyByCohort = useMemo(() => {
    const map = {};
    const put = (series, field) => (series || []).forEach((w) => {
      if (!map[w.cohort]) map[w.cohort] = {};
      map[w.cohort][w.week] = { ...(map[w.cohort][w.week] || {}), [field]: w };
    });
    put(data?.weekly?.attendance, 'att');
    put(data?.weekly?.homework, 'hw');
    put(data?.weekly?.exams, 'exam');
    put(data?.weekly?.online, 'online');
    return map;
  }, [data]);

  const Bar = ({ c, value, max, muted }) => (
    <span className="inline-flex h-2.5 w-24 shrink-0 items-center overflow-hidden rounded-full bg-ink/[0.08] dark:bg-white/[0.1] align-middle" aria-hidden="true">
      <span className={`block h-full rounded-full transition-[width] ${muted ? 'bg-ink/20' : barClass(c)}`} style={{ width: `${max > 0 ? Math.min(100, Math.max(0, (value / max) * 100)) : 0}%` }} />
    </span>
  );

  const MetricLabel = ({ m }) => (
    <span className="min-w-0 text-slate-700 dark:text-slate-200" title={m.tip}>
      <span className="flex min-w-0 items-start gap-1.5">
        <span className="font-medium leading-snug break-words">{m.label}</span>
        <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-slate-200 text-[9px] font-bold text-slate-600 dark:bg-slate-700 dark:text-slate-200" aria-label={m.tip} title={m.tip}>i</span>
      </span>
    </span>
  );

  const Sample = ({ c, m, showN = true }) => {
    const nodata = isNoData(c, m);
    const limited = isLimited(c, m);
    if (nodata) return <span className="min-w-0 text-right text-[11px] font-medium leading-tight text-slate-500 dark:text-slate-400 break-words">{sampleLabel(c, m, t)}</span>;
    if (limited) {
      const label = sampleLabel(c, m, t);
      const text = showN ? label : t('analytics.limitedData');
      return <span className="min-w-0 text-right"><span className="inline-flex max-w-full rounded-md border border-amber-200 bg-amber-50 px-1.5 py-0.5 text-[11px] font-semibold leading-tight text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300 break-words" title={label}>{text}</span></span>;
    }
    if (!showN) return <span className="min-w-0" />;
    return <span className="min-w-0 text-right text-[11px] font-medium leading-tight text-slate-500 dark:text-slate-400 break-words">{sampleLabel(c, m, t)}</span>;
  };

  const filterBar = (
    <div className={`${PANEL} mb-4 flex flex-wrap items-end gap-3 p-4`}>
      {[['7d', t('analytics.preset7')], ['30d', t('analytics.preset30')], ['90d', t('analytics.preset90')], ['all', t('analytics.presetAll')]].map(([k, label]) => (
        <button key={k} onClick={() => applyPreset(k)} className={`ap-btn ap-btn-sm rounded-lg px-3 py-2 text-xs font-semibold ${preset === k ? 'bg-brand-600 text-white' : 'bg-ink/[0.05] text-ink/70 hover:bg-ink/[0.09]'}`}>{label}</button>
      ))}
      <label className="text-xs font-semibold text-slate-700 dark:text-slate-200">{t('analytics.dateFrom')}
        <input type="date" value={from} onChange={(e) => { setPreset('custom'); setFrom(e.target.value || from); }} className="ap-input input ml-2 rounded-lg border border-ink/15 px-2 py-1.5 text-sm" />
      </label>
      <label className="text-xs font-semibold text-slate-700 dark:text-slate-200">{t('analytics.dateTo')}
        <input type="date" value={to} onChange={(e) => { setPreset('custom'); setTo(e.target.value || to); }} className="ap-input input ml-2 rounded-lg border border-ink/15 px-2 py-1.5 text-sm" />
      </label>
      <span className="text-xs text-ink/45">{loading ? t('analytics.loading') : `${from} → ${to}`}</span>
    </div>
  );

  if (error) {
    return (<>
      {filterBar}
      <div className="ap-alert ap-alert-danger rounded-2xl border border-red-200/80 bg-red-50/90 px-4 py-3 text-sm text-red-700 backdrop-blur-sm dark:border-red-500/20 dark:bg-red-950/30 dark:text-red-300">{error}</div>
    </>);
  }
  if (loading && !data) {
    return (<>{filterBar}<div className={`${PANEL} p-8 text-center text-sm text-ink/50 dark:text-slate-400`}>{t('analytics.loading')}</div></>);
  }

  const highlightCards = highlights.length > 0 && (
    <div className="mb-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {highlights.slice(0, 3).map((h, i) => (
        <div key={i} className={`${PANEL_SOFT} flex items-start gap-3 p-4`}>
          {h.kind === 'perfect'
            ? <CalendarCheck2 size={18} className="mt-0.5 shrink-0 text-brand-600" />
            : <TrendingUp size={18} className="mt-0.5 shrink-0 text-brand-600" />}
          <div className="min-w-0">
            <p className="text-sm font-semibold text-ink">{cohortLabel(h.c)}</p>
            <p className="text-xs text-ink/55">
              {h.kind === 'perfect' ? t('analytics.perfectAttendance') : `${t('analytics.bestImprover')}: ${h.m.label} ${fmtDelta(h.delta)}`}
            </p>
          </div>
        </div>
      ))}
    </div>
  );

  let body = null;
  if (tab === 'performance') {
    const MetricRow = ({ c, m, showN }) => {
      const v = m.value(c);
      const nodata = isNoData(c, m);
      return (
        <div key={m.key} className="grid grid-cols-[minmax(0,9.5rem)_minmax(3rem,1fr)_3.2rem_minmax(0,5.5rem)] items-center gap-2 text-xs">
          <MetricLabel m={m} />
          <Bar c={c} value={v ?? 0} max={m.fmt === 'num' ? Math.max(1, ...cohorts.map((x) => m.value(x) ?? 0)) : 100} muted={nodata} />
          <span className={`text-right font-semibold tabular-nums ${nodata ? 'text-slate-500 dark:text-slate-400' : 'text-slate-900 dark:text-slate-100'}`}>{fmtVal(m, v)}</span>
          <Sample c={c} m={m} showN={showN} />
        </div>
      );
    };
    body = (
      <>
        <div className="grid gap-4 lg:grid-cols-2">
          {cohorts.map((c) => {
            const open = !!expanded[c.key];
            return (
              <div key={c.key} className={`${PANEL} p-4`}>
                <div className="mb-3 flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-sm font-bold tracking-tight text-ink dark:text-slate-100">{cohortLabel(c)}</h3>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">{t('analytics.students')}: {c.students_n}</span>
                </div>
                <div className="space-y-2.5">
                  {primaryMetrics.map((m) => <MetricRow key={m.key} c={c} m={m} showN={false} />)}
                </div>
                <button
                  type="button"
                  onClick={() => toggleExpanded(c.key)}
                  className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold text-brand-700 hover:text-brand-800 dark:text-brand-300 dark:hover:text-brand-200"
                >
                  {open ? t('analytics.hideDetails') : t('analytics.viewDetails')}
                </button>
                {open && (
                  <div className="mt-3 space-y-2.5 border-t border-slate-200/80 pt-3 dark:border-white/[0.08]">
                    {detailMetrics.map((m) => <MetricRow key={m.key} c={c} m={m} showN={true} />)}
                    <div className="grid grid-cols-[minmax(0,9.5rem)_minmax(3rem,1fr)_3.2rem_minmax(0,5.5rem)] items-center gap-2 border-t border-slate-200/80 pt-2 text-xs dark:border-white/[0.08]">
                      <span className="font-medium text-slate-700 dark:text-slate-200">{t('analytics.mAwards')}</span>
                      <span />
                      <span className="text-right font-semibold tabular-nums text-slate-900 dark:text-slate-100">{c.awards_n || 0}</span>
                      <span className="min-w-0 text-right text-[11px] font-medium text-slate-500 dark:text-slate-400">n={c.students_n || 0}</span>
                    </div>
                    <div className="grid grid-cols-[minmax(0,9.5rem)_1fr] items-start gap-2 text-xs">
                      <span className="font-medium text-slate-700 dark:text-slate-200" title={t('analytics.vocabNote')}>{t('analytics.mVocab')}</span>
                      <span className="text-right text-slate-600 dark:text-slate-300">
                        {t('analytics.vocabAdopted')}: <span className="font-semibold tabular-nums text-slate-900 dark:text-slate-100">{c.vocab_adopted || 0}</span>/{c.students_n || 0} · {t('analytics.vocabMastered')}: <span className="font-semibold tabular-nums text-slate-900 dark:text-slate-100">{c.vocab_mastered_users || 0}</span>
                      </span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
        <div className={`${PANEL} mt-4 p-4`}>
          <div className="flex items-center justify-between gap-3">
            <h3 className="mb-0 flex items-center gap-2 font-display text-sm font-bold text-ink">
              <AlertTriangle size={16} className="text-amber-600/80 dark:text-amber-400/80" /> {t('analytics.attentionTitle')}
              <span className="rounded-full bg-ink/[0.06] px-2 py-0.5 text-xs font-semibold text-ink/70">{attentionList.length}</span>
            </h3>
            <button type="button" onClick={() => setShowAttention((v) => !v)} className="text-[11px] font-semibold text-brand-700 hover:text-brand-800 dark:text-brand-300 dark:hover:text-brand-200">
              {showAttention ? t('analytics.hideAttention') : t('analytics.showAttention')}
            </button>
          </div>
          {showAttention && (attentionList.length === 0 ? (
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{t('analytics.attentionEmpty')}</p>
          ) : (
            <div className="mt-2 space-y-2">
              {attentionList.slice(0, 15).map((a) => {
                const st = studentsById[String(a.student_id)];
                return (
                  <div key={a.student_id} className="flex flex-wrap items-center gap-2 rounded-lg border border-ink/[0.06] px-3 py-2 text-sm">
                    <span className="font-medium text-ink">{st ? studentDisplayName(st) : `#${a.student_id}`}</span>
                    <span className="text-xs text-ink/45">{a.level ? levelDisplayName(a.level, levelLabels, t) : ''}{a.group_id ? ` · ${groupsById[String(a.group_id)]?.name || ''}` : ''}</span>
                    {a.flags.map((f) => (
                      <span key={f} className="inline-flex items-center gap-1 rounded-full bg-red-50 px-2 py-0.5 text-[11px] font-semibold text-red-700">
                        <TrendingDown size={11} /> {f}
                      </span>
                    ))}
                    <span className="ml-auto text-xs text-ink/40">{t('analytics.lastActivity')}: {a.last_activity || '—'}</span>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </>
    );
  } else if (tab === 'comparison') {
    const m = metricByKey[cmpMetric];
    const rank = (list) => [...list].sort((a, b2) => {
      const sa = isSmall(a, m) ? -1 : 1; const sb = isSmall(b2, m) ? -1 : 1;
      if (sa !== sb) return sb - sa;
      return (m.value(b2) ?? -1) - (m.value(a) ?? -1);
    });
    const maxV = Math.max(0, ...cohorts.map((c) => m.value(c) ?? 0), m.fmt === 'num' ? 200 : 100);
    const panel = (title, list) => (
      <div className={`${PANEL} p-4`}>
        <h3 className="mb-3 font-display text-sm font-bold tracking-tight text-ink dark:text-slate-100">{title}</h3>
        {list.length === 0 ? <p className="text-sm text-ink/50 dark:text-slate-400">{t('analytics.noData')}</p> : (
          <div className="space-y-2.5">
            {rank(list).map((c) => {
              const v = m.value(c);
              const nodata = isNoData(c, m);
              const limited = isLimited(c, m);
              return (
                <div key={c.key} className="grid grid-cols-[8rem_6rem_3.5rem_7rem] items-center gap-2 text-sm">
                  <span className="truncate font-medium text-ink dark:text-slate-100" title={cohortLabel(c)}>{cohortLabel(c)}</span>
                  <Bar c={c} value={v ?? 0} max={maxV} muted={nodata} />
                  <span className="text-right font-semibold tabular-nums text-ink dark:text-slate-100">{fmtVal(m, v)}</span>
                  <Sample c={c} m={m} showN={false} />
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
    body = (
      <>
        <div className={`${PANEL} mb-4 flex flex-wrap items-center gap-3 p-4`}>
          <label className="text-xs font-semibold text-slate-700 dark:text-slate-200">{t('analytics.compareBy')}
            <select value={cmpMetric} onChange={(e) => setCmpMetric(e.target.value)} className="ap-select input ml-2 rounded-lg border border-ink/15 px-2 py-1.5 text-sm">
              {METRICS.map((mm) => <option key={mm.key} value={mm.key}>{mm.label}</option>)}
            </select>
          </label>
          <span className="text-xs text-slate-500 dark:text-slate-400">{t('analytics.separateNote')}</span>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          {panel(t('analytics.levelsPanel'), cohorts.filter((c) => c.kind === 'level'))}
          {panel(t('analytics.customPanel'), cohorts.filter((c) => c.kind === 'custom'))}
        </div>
      </>
    );
  } else if (tab === 'trends') {
    const seriesField = { att: 'att', hw: 'hw', exam: 'exam', online: 'online' }[trendMetric];
    const valOf = (w) => {
      const x = w?.[seriesField];
      if (!x) return null;
      return trendMetric === 'hw' ? null : x.avg_pct ?? x.att_pct ?? null;
    };
    body = (
      <>
        <div className={`${PANEL} mb-4 flex flex-wrap items-center gap-3 p-4`}>
          <label className="text-xs font-semibold text-slate-700 dark:text-slate-200">{t('analytics.trendMetric')}
            <select value={trendMetric} onChange={(e) => setTrendMetric(e.target.value)} className="ap-select input ml-2 rounded-lg border border-ink/15 px-2 py-1.5 text-sm">
              <option value="att">{t('analytics.mAttended')}</option>
              <option value="hw">{t('analytics.mHwCompletion')}</option>
              <option value="exam">{t('analytics.mExam')}</option>
              <option value="online">{t('analytics.mOnline')}</option>
            </select>
          </label>
          <span className="text-xs text-slate-500 dark:text-slate-400">{t('analytics.separateNote')}</span>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          {cohorts.map((c) => {
            const weeks = weeklyByCohort[c.key] || {};
            const keys = Object.keys(weeks).sort();
            const maxV = Math.max(1, ...keys.map((k) => (valOf(weeks[k]) ?? (trendMetric === 'hw' ? weeks[k].hw?.completed || 0 : 0))));
            return (
              <div key={c.key} className={`${PANEL} p-4`}>
                <h3 className="mb-3 font-display text-sm font-bold tracking-tight text-ink dark:text-slate-100">{cohortLabel(c)}</h3>
                 {keys.length === 0 ? <p className="text-sm text-slate-600 dark:text-slate-300">{t('analytics.noData')}</p> : (
                  <div className="flex h-28 items-end gap-1">
                    {keys.map((k) => {
                      const v = trendMetric === 'hw' ? (weeks[k].hw?.completed || 0) : (valOf(weeks[k]) ?? 0);
                      return (
                        <div key={k} className="flex min-w-0 flex-1 flex-col items-center gap-1" title={`${k}: ${Math.round(v)}`}>
                          <span className="text-[10px] leading-none text-ink/45">{Math.round(v)}</span>
                          <div className={`w-full rounded-t ${barClass(c)}`} style={{ height: `${Math.max(4, (v / maxV) * 72)}px` }} />
                          <span className="w-full truncate text-center text-[9px] leading-none text-ink/40">{k.slice(5)}</span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </>
    );
  }

  return (
    <>
      {filterBar}
      {highlightCards}
      {loading && <div className="ap-panel mb-4 rounded-xl bg-white p-4 text-center text-sm text-ink/50 shadow-card">{t('analytics.loading')}</div>}
      {body}
      <p className="mt-3 flex items-center gap-1.5 text-[11px] text-slate-600 dark:text-slate-400">
        <Award size={12} className="shrink-0" /> {t('analytics.vocabNote')}
      </p>
    </>
  );
}
