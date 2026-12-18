import { useEffect, useMemo, useState, lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation, Trans } from 'react-i18next';
import {
  Users,
  CalendarCheck,
  Wallet,
  AlertCircle,
  CalendarClock,
  BarChart3,
  BookOpen,
  ChevronRight,
  FileCheck2,
  AlertTriangle,
  Clock3,
} from 'lucide-react';
import { useAcademy } from '../../../lib/AcademyDataContext';
import {
  getMonthlyPaymentCollection,
  getPaymentCollectionSummary,
  getAdminBatchPaymentStatus,
  listAllStudentLessonProgress,
  listStudentLoginInfo,
} from '../../../lib/storageBridge';
import { useAuth } from '../../../lib/AuthContext';
import Panel from '../../../components/Panel';
import DashboardHero from '../../../components/DashboardHero';
import QuickActions from '../../../components/QuickActions';
import MiniBarChart from '../../../components/MiniBarChart';
import SectionLabel from '../../../components/SectionLabel';
import DashboardErrorBoundary from '../../../components/DashboardErrorBoundary';
import WebsiteEngagementSummary from '../../../components/WebsiteEngagementSummary';
import { TONE } from '../../../utils/tone';
import { formatUZS } from '../../../utils/format';
import { attendanceRate, filterByYearMonth } from '../../../utils/attendance';
import { currentAndPreviousMonth, trendFrom } from '../../../utils/date';
import { LEVELS, levelToken } from '../../../lib/levels';
import { buildStudentProgressRows, summarizeProgress } from '../../../lib/progressAnalytics';
import { buildWebsiteEngagementRows, summarizeWebsiteEngagement } from '../../../lib/websiteEngagement';

const ActivityFeed = lazy(() => import('../../../components/ActivityFeed'));
const ProgressAnalytics = lazy(() => import('../../../components/ProgressAnalytics'));

function lastNMonths(n) {
  const months = [];
  const now = new Date();
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    months.push({ year: d.getFullYear(), month: d.getMonth() + 1, label: d.toLocaleString('default', { month: 'short' }) });
  }
  return months;
}

export default function Dashboard() {
  const { role } = useAuth();
  return role === 'administrator' ? <AdminDashboard /> : <TeacherDashboard />;
}

const ACTION_TONE = {
  danger: { text: 'text-inactive', soft: 'bg-inactive/10', badge: 'bg-inactive/10 text-inactive' },
  warn: { text: 'text-levelB', soft: 'bg-levelB/10', badge: 'bg-levelB/10 text-levelB' },
  info: { text: 'text-info', soft: 'bg-info/10', badge: 'bg-info/10 text-info' },
  success: { text: 'text-active', soft: 'bg-active/10', badge: 'bg-active/10 text-active' },
};

function MetricCard({ label, value, context, icon: Icon, tone = 'info', span = '' }) {
  const t = TONE[tone] || TONE.info;
  return (
    <div className={`group relative overflow-hidden rounded-xl border border-ink/[0.06] bg-white p-4 shadow-card transition-shadow hover:shadow-md sm:p-5 ${span}`}>
      <span className={`absolute left-0 top-0 h-full w-1 ${t.bar}`} />
      <div className="flex items-start justify-between gap-2">
        <p className="text-xs font-medium text-ink/60 sm:text-sm">{label}</p>
        {Icon && (
          <span className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg ${t.soft} ${t.text}`}>
            <Icon size={16} aria-hidden="true" />
          </span>
        )}
      </div>
      <div className="mt-2 flex min-h-[36px] flex-wrap items-baseline gap-2 sm:min-h-[44px]">
        <p className="font-display text-xl font-bold text-ink sm:text-3xl">{value}</p>
      </div>
      {context && <p className="mt-1 text-xs text-ink/50">{context}</p>}
    </div>
  );
}

function AttentionCard({ title, icon: Icon, count, tone = 'info', viewTo, viewLabel, children, showingLabel }) {
  const t = ACTION_TONE[tone] || ACTION_TONE.info;
  return (
    <div className="rounded-xl border border-ink/[0.06] bg-white p-4 shadow-card sm:p-5">
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg ${t.soft} ${t.text}`}>
            <Icon size={16} aria-hidden="true" />
          </span>
          <h3 className="truncate text-sm font-semibold text-ink">{title}</h3>
        </div>
        <span className={`flex-shrink-0 rounded-full px-2 py-0.5 text-xs font-semibold ${t.badge}`}>{count}</span>
      </div>
      <div className="space-y-1">{children}</div>
      <div className="mt-3 flex items-center justify-between gap-3">
        {showingLabel ? <span className="text-[11px] text-ink/45">{showingLabel}</span> : <span />}
        <Link to={viewTo} className="inline-flex min-h-[44px] items-center gap-1 text-xs font-semibold text-brand-600 hover:text-brand-700 sm:min-h-0">
          {viewLabel}
          <ChevronRight size={14} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

function AlertRow({ to, name, detail, value, valueTone = 'danger' }) {
  const toneClass = valueTone === 'danger' ? 'text-inactive' : valueTone === 'warn' ? 'text-levelB' : valueTone === 'ok' ? 'text-active' : 'text-ink/60';
  return (
    <Link to={to} className="flex min-h-[44px] items-center justify-between gap-3 rounded-lg px-1 py-1.5 text-sm hover:bg-ink/[0.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 sm:min-h-0">
      <div className="min-w-0">
        <p className="truncate font-medium text-ink">{name}</p>
        {detail && <p className="truncate text-xs text-ink/45">{detail}</p>}
      </div>
      {value && <span className={`flex-shrink-0 text-xs font-semibold ${toneClass}`}>{value}</span>}
    </Link>
  );
}

function EmptyRow({ text }) {
  return <p className="py-2 text-sm text-ink/45">{text}</p>;
}

﻿
function AdminDashboard() {
  const { t, i18n } = useTranslation('dashboard');
  const dateLocale = i18n.language === 'uz' ? 'uz' : 'en-US';
  const { profile } = useAuth();
  const { students, attendance, exams, examScores, lessons, homeworkStatus, curriculumProgress, loading } = useAcademy();

  const months = useMemo(() => lastNMonths(6), []);
  const { current, previous } = useMemo(() => currentAndPreviousMonth(), []);

  const [levelFilter, setLevelFilter] = useState('');
  const active = useMemo(
    () => students.filter((s) => s.status === 'Active' && (!levelFilter || s.level === levelFilter)),
    [students, levelFilter],
  );
  const activeLevels = useMemo(() => [...new Set(active.map((s) => s.level || 'Unknown'))].sort(), [active]);
  const groupLevels = levelFilter ? [levelFilter] : activeLevels;

  const [allLessonProgress, setAllLessonProgress] = useState([]);
  const [progressLoading, setProgressLoading] = useState(true);
  useEffect(() => {
    let cancelled = false;
    listAllStudentLessonProgress()
      .then((rows) => { if (!cancelled) setAllLessonProgress(rows || []); })
      .catch(() => { if (!cancelled) setAllLessonProgress([]); })
      .finally(() => { if (!cancelled) setProgressLoading(false); });
    return () => { cancelled = true; };
  }, []);

  const [loginInfo, setLoginInfo] = useState([]);
  const [loginInfoLoading, setLoginInfoLoading] = useState(true);
  useEffect(() => {
    let cancelled = false;
    listStudentLoginInfo()
      .then((rows) => { if (!cancelled) setLoginInfo(rows || []); })
      .catch(() => { if (!cancelled) setLoginInfo([]); })
      .finally(() => { if (!cancelled) setLoginInfoLoading(false); });
    return () => { cancelled = true; };
  }, []);

  const progressRows = useMemo(
    () => buildStudentProgressRows({ students, attendance, exams, examScores, homeworkStatus, lessons, curriculumProgress, lessonProgress: allLessonProgress }),
    [students, attendance, exams, examScores, homeworkStatus, lessons, curriculumProgress, allLessonProgress]
  );
  const progressDataLoading = loading || progressLoading;
  const engagementRows = useMemo(() => buildWebsiteEngagementRows(progressRows, loginInfo), [progressRows, loginInfo]);
  const engagementDataLoading = progressDataLoading || loginInfoLoading;
  const engagementSummary = useMemo(() => {
    const scoped = levelFilter ? engagementRows.filter((r) => r.level === levelFilter) : engagementRows;
    return summarizeWebsiteEngagement(scoped);
  }, [engagementRows, levelFilter]);
  const progressSummary = useMemo(() => {
    const scoped = levelFilter ? progressRows.filter((r) => r.level === levelFilter) : progressRows;
    return summarizeProgress(scoped);
  }, [progressRows, levelFilter]);

  const [collectionByMonth, setCollectionByMonth] = useState({});
  const [collectionByMonthLoading, setCollectionByMonthLoading] = useState(true);
  useEffect(() => {
    const keys = [...months, previous];
    const unique = Array.from(new Map(keys.map((k) => [`${k.year}-${k.month}`, k])).values());
    let cancelled = false;
    setCollectionByMonthLoading(true);
    Promise.all(
      unique.map((k) =>
        getMonthlyPaymentCollection(k.year, k.month)
          .then((row) => [`${k.year}-${k.month}`, Number(row?.total_collected || 0)])
          .catch(() => [`${k.year}-${k.month}`, 0])
      )
    ).then((pairs) => {
      if (!cancelled) setCollectionByMonth(Object.fromEntries(pairs));
    }).finally(() => {
      if (!cancelled) setCollectionByMonthLoading(false);
    });
    return () => { cancelled = true; };
  }, [months, previous]);

  const [monthTransactions, setMonthTransactions] = useState([]);
  const [monthTransactionsLoading, setMonthTransactionsLoading] = useState(true);
  useEffect(() => {
    const pad = (n) => String(n).padStart(2, '0');
    const from = `${current.year}-${pad(current.month)}-01`;
    const daysInMonth = new Date(current.year, current.month, 0).getDate();
    const to = `${current.year}-${pad(current.month)}-${pad(daysInMonth)}`;
    let cancelled = false;
    setMonthTransactionsLoading(true);
    getPaymentCollectionSummary(from, to)
      .then((rows) => { if (!cancelled) setMonthTransactions(rows || []); })
      .catch(() => { if (!cancelled) setMonthTransactions([]); })
      .finally(() => { if (!cancelled) setMonthTransactionsLoading(false); });
    return () => { cancelled = true; };
  }, [current]);

  const [coverageStatuses, setCoverageStatuses] = useState({});
  const [paymentLoading, setPaymentLoading] = useState(true);
  useEffect(() => {
    if (active.length === 0) {
      setCoverageStatuses({});
      setPaymentLoading(false);
      return;
    }
    let cancelled = false;
    setPaymentLoading(true);
    getAdminBatchPaymentStatus(active.map((s) => s.id))
      .then((rows) => {
        if (!cancelled) {
          const statusMap = {};
          (rows || []).forEach((r) => { statusMap[r.student_id] = r; });
          setCoverageStatuses(statusMap);
        }
      })
      .catch(() => { if (!cancelled) setCoverageStatuses({}); })
      .finally(() => { if (!cancelled) setPaymentLoading(false); });
    return () => { cancelled = true; };
  }, [active]);

  const stats = useMemo(() => {
    const todayISO = new Date().toISOString().slice(0, 10);
    const activeIds = new Set(active.map((s) => s.id));

    const expected = active.reduce((sum, s) => sum + Number(s.monthly_fee || 0), 0);
    const levelById = Object.fromEntries(students.map((s) => [s.id, s.level]));
    const currentMonthKey = `${current.year}-${current.month}`;
    const previousMonthKey = `${previous.year}-${previous.month}`;
    const collected = levelFilter
      ? monthTransactions.reduce((sum, tx) => (levelById[tx.student_id] === levelFilter ? sum + Number(tx.amount || 0) : sum), 0)
      : monthTransactions.reduce((sum, tx) => sum + Number(tx.amount || 0), 0);
    const lastCollected = collectionByMonth[previousMonthKey] || 0;
    const collectionRate = expected > 0 ? Math.round((collected / expected) * 100) : 0;
    const lastCollectionRate = expected > 0 ? Math.round((lastCollected / expected) * 100) : null;
    const outstanding = Math.max(0, expected - collected);

    const unpaidStudents = active
      .filter((s) => coverageStatuses[s.id]?.status === 'overdue')
      .map((s) => ({ ...s, payment: coverageStatuses[s.id] }))
      .sort((a, b) => Number(b.payment?.outstanding || 0) - Number(a.payment?.outstanding || 0));

    const dueTodayStudents = active
      .filter((s) => coverageStatuses[s.id]?.status === 'due_soon' && coverageStatuses[s.id]?.next_due_date === todayISO)
      .map((s) => ({ ...s, payment: coverageStatuses[s.id] }));
    const dueWithin7Students = active
      .filter((s) => {
        const st = coverageStatuses[s.id];
        if (st?.status !== 'due_soon' || st.next_due_date === todayISO) return false;
        const days = Math.ceil((new Date(st.next_due_date) - new Date(todayISO)) / (24 * 60 * 60 * 1000));
        return days > 0 && days <= 7;
      })
      .map((s) => ({ ...s, payment: coverageStatuses[s.id] }));

    const paymentStatusCounts = active.reduce((acc, s) => {
      const status = coverageStatuses[s.id]?.status;
      if (status === 'paid') acc.paid += 1;
      else if (status === 'due_soon') acc.dueSoon += 1;
      else if (status === 'overdue') acc.overdue += 1;
      return acc;
    }, { paid: 0, dueSoon: 0, overdue: 0 });

    const levelCounts = active.reduce((acc, s) => {
      const level = s.level || 'Unknown';
      acc[level] = (acc[level] || 0) + 1;
      return acc;
    }, {});

    const attendanceThisMonth = filterByYearMonth(attendance, 'date', current.year, current.month).filter((a) => activeIds.has(a.student_id));
    const attendanceLastMonth = filterByYearMonth(attendance, 'date', previous.year, previous.month).filter((a) => activeIds.has(a.student_id));
    const attendanceRateNow = attendanceRate(attendanceThisMonth);
    const attendanceRateLast = attendanceRate(attendanceLastMonth);

    const todayRecords = attendance.filter((a) => a.date === todayISO && activeIds.has(a.student_id));
    const byStudent = Object.fromEntries(students.map((s) => [s.id, s]));
    const todayAttendanceCounts = {
      Present: todayRecords.filter((a) => a.status === 'Present').length,
      Late: todayRecords.filter((a) => a.status === 'Late').length,
      Absent: todayRecords.filter((a) => a.status === 'Absent').length,
    };
    const absentTodayStudents = todayRecords
      .filter((a) => a.status === 'Absent')
      .map((a) => byStudent[a.student_id])
      .filter(Boolean)
      .sort((a, b) => (a.name || '').localeCompare(b.name || ''));

    const attendanceByStudent = attendance.reduce((acc, a) => { (acc[a.student_id] ||= []).push(a); return acc; }, {});
    const consecutiveAbsentStudents = active
      .map((s) => {
        const records = [...(attendanceByStudent[s.id] || [])].sort((a, b) => new Date(b.date) - new Date(a.date));
        let streak = 0;
        for (const r of records) { if (r.status !== 'Absent') break; streak += 1; }
        return { ...s, streak };
      })
      .filter((s) => s.streak >= 2)
      .sort((a, b) => b.streak - a.streak);
    const twoConsecutiveAbsent = consecutiveAbsentStudents.filter((s) => s.streak === 2);
    const threePlusConsecutiveAbsent = consecutiveAbsentStudents.filter((s) => s.streak >= 3);

    const activeHomeworkStatus = homeworkStatus.filter((h) => activeIds.has(h.student_id));
    const homeworkSubmitted = activeHomeworkStatus.filter((h) => h.status === 'Submitted').length;
    const homeworkGraded = activeHomeworkStatus.filter((h) => h.status === 'Graded').length;
    const homeworkCompletionRate = activeHomeworkStatus.length > 0 ? Math.round(((homeworkSubmitted + homeworkGraded) / activeHomeworkStatus.length) * 100) : null;
    const examsAwaitingGrading = examScores.filter((s) => s.score == null && activeIds.has(s.student_id)).length;

    const examsById = Object.fromEntries(exams.map((e) => [e.id, e]));
    const now = new Date();
    const in7Days = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
    const upcomingExams = exams
      .filter((e) => { const d = new Date(e.exam_date); return d >= now && d <= in7Days; })
      .sort((a, b) => new Date(a.exam_date) - new Date(b.exam_date))
      .slice(0, 5);
    const scored = examScores.filter((s) => s.score != null && activeIds.has(s.student_id));
    const examAvg = scored.length > 0 ? Math.round((scored.reduce((sum, s) => sum + Number(s.score) / (examsById[s.exam_id]?.max_score || 100), 0) / scored.length) * 100) : null;

    const income = months.map(({ year, month, label }) => {
      const key = `${year}-${month}`;
      return { label, value: key === currentMonthKey ? collected : (collectionByMonth[key] || 0) };
    });

    const todaysLessons = lessons
      .filter((l) => new Date(l.scheduled_at).toISOString().slice(0, 10) === todayISO)
      .sort((a, b) => new Date(a.scheduled_at) - new Date(b.scheduled_at));

    const classHealth = groupLevels.map((level) => {
      const group = active.filter((s) => s.level === level);
      const groupIds = new Set(group.map((s) => s.id));
      const groupAttendance = attendanceThisMonth.filter((a) => groupIds.has(a.student_id));
      const groupAttendanceRate = attendanceRate(groupAttendance);
      const groupHomework = homeworkStatus.filter((h) => groupIds.has(h.student_id));
      const groupHomeworkDone = groupHomework.filter((h) => h.status === 'Submitted' || h.status === 'Graded').length;
      const groupHomeworkRate = groupHomework.length > 0 ? Math.round((groupHomeworkDone / groupHomework.length) * 100) : null;
      const groupScores = examScores.filter((sc) => groupIds.has(sc.student_id) && sc.score != null);
      const groupTestAvg = groupScores.length > 0 ? Math.round((groupScores.reduce((sum, sc) => sum + Number(sc.score) / (examsById[sc.exam_id]?.max_score || 100), 0) / groupScores.length) * 100) : null;
      const metrics = [groupAttendanceRate, groupHomeworkRate, groupTestAvg].filter((v) => v != null);
      const composite = metrics.length > 0 ? Math.round(metrics.reduce((sum, v) => sum + v, 0) / metrics.length) : null;
      const health = composite == null ? 'neutral' : composite >= 80 ? 'success' : composite >= 60 ? 'warning' : 'danger';
      return { level, students: group.length, attendanceRate: groupAttendanceRate, homeworkRate: groupHomeworkRate, testAvg: groupTestAvg, health };
    });

    return {
      active: active.length, total: students.length, levelCounts, collected, expected, collectionRate, outstanding,
      unpaidStudents, dueTodayStudents, dueWithin7Students, paymentStatusCounts,
      attendanceRateNow, attendanceRateLast, todayAttendanceCounts, absentTodayStudents,
      twoConsecutiveAbsent, threePlusConsecutiveAbsent,
      homeworkSubmitted, homeworkCompletionRate, examsAwaitingGrading, upcomingExams, examAvg,
      income, todaysLessons, classHealth,
      attendanceRecorded: todayRecords.length > 0,
    };
  }, [students, active, groupLevels, levelFilter, collectionByMonth, monthTransactions, coverageStatuses, attendance, exams, examScores, lessons, homeworkStatus, months, current, previous]);

  const attentionTotal = stats.unpaidStudents.length + stats.todayAttendanceCounts.Absent + stats.homeworkSubmitted + stats.examsAwaitingGrading + progressSummary.atRisk;

  const quickActions = [
    { to: '/payments', label: t('qaRecordPayment', { defaultValue: 'Record Payment' }), Icon: Wallet, primary: true },
    { to: '/attendance', label: t('qaTakeAttendance'), Icon: CalendarCheck },
    { to: '/students', label: t('qaAddStudent'), Icon: Users },
    { to: '/lessons', label: t('qaCreateLesson'), Icon: CalendarClock },
    { to: '/homework', label: t('qaReviewHomework', { defaultValue: 'Review Homework' }), Icon: BookOpen },
  ];

  const [showMore, setShowMore] = useState(false);

  const levelContext = levelFilter ? undefined : (() => {
    const entries = Object.entries(stats.levelCounts);
    if (entries.length === 0) return null;
    return entries.map(([level, count]) => `${levelToken(level)}: ${count}`).join(' · ');
  })();

  const paymentAtRisk = [...stats.unpaidStudents, ...stats.dueTodayStudents, ...stats.dueWithin7Students].slice(0, 3);
  const attendanceAtRisk = [...stats.absentTodayStudents.map((s) => ({ ...s, _label: t('absentTodayLabel'), _tone: 'danger' })), ...stats.threePlusConsecutiveAbsent.map((s) => ({ ...s, _label: t('threePlusConsecutiveLabel'), _tone: 'danger' })), ...stats.twoConsecutiveAbsent.map((s) => ({ ...s, _label: t('twoConsecutiveLabel'), _tone: 'warn' }))].slice(0, 3);
  const academicAtRisk = progressRows.filter((r) => (!levelFilter || r.level === levelFilter) && (r.status === 'at_risk' || r.status === 'behind')).sort((a, b) => (a.status === b.status ? (a.progressPct ?? 999) - (b.progressPct ?? 999) : a.status === 'at_risk' ? -1 : 1)).slice(0, 3);

  return (
    <div>
      <DashboardHero
        name={profile?.full_name}
        summary={loading ? undefined : t('adminHeroSummary', { active: stats.active, collectionRate: stats.collectionRate, attendanceFragment: stats.attendanceRateNow == null ? t('adminHeroNoAttendance') : t('adminHeroAttendancePercent', { rate: stats.attendanceRateNow }) })}
        right={
          <select value={levelFilter} onChange={(e) => setLevelFilter(e.target.value)} className="input w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500" aria-label={t('common:allLevels')}>
            <option value="">{t('common:allLevels')}</option>
            {[...new Set([...LEVELS, ...activeLevels])].map((lvl) => (<option key={lvl} value={lvl}>{t(`common:level${lvl}`, { defaultValue: lvl })}</option>))}
          </select>
        }
      />

      <DashboardErrorBoundary>
        <div className="mt-6">
          <SectionLabel>{t('overviewLabel')}</SectionLabel>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            <MetricCard label={t('activeStudents')} value={loading ? '—' : stats.active} context={levelContext || undefined} tone="info" icon={Users} />
            <MetricCard label={t('monthlyRevenueLabel', { defaultValue: 'Monthly Revenue' })} value={loading || monthTransactionsLoading ? '—' : formatUZS(stats.collected)} context={loading || monthTransactionsLoading ? t('loading', { defaultValue: 'Loading...' }) : t('collectedOfExpectedShort', { defaultValue: '{{percent}}% of {{expected}} expected', percent: stats.collectionRate, expected: formatUZS(stats.expected) })} tone="success" icon={Wallet} />
            <MetricCard label={t('outstandingRevenue')} value={loading || monthTransactionsLoading || paymentLoading ? '—' : formatUZS(stats.outstanding)} context={(loading || paymentLoading) ? undefined : t('outstandingContext', { defaultValue: '{{count}} students need payment action', count: stats.unpaidStudents.length + stats.dueTodayStudents.length })} tone="danger" icon={AlertCircle} />
            <MetricCard label={t('todaysAttendanceLabel', { defaultValue: "Today's Attendance" })} value={loading ? '—' : (stats.attendanceRecorded ? `${stats.attendanceRateNow ?? 0}%` : t('noData'))} context={loading ? undefined : (stats.attendanceRecorded ? `${t('presentLabel', { defaultValue: 'Present' })}: ${stats.todayAttendanceCounts.Present} · ${t('lateLabel', { defaultValue: 'Late' })}: ${stats.todayAttendanceCounts.Late} · ${t('absentLabel', { defaultValue: 'Absent' })}: ${stats.todayAttendanceCounts.Absent}` : t('attendanceNotRecorded', { defaultValue: 'Attendance not recorded yet' }))} tone="info" icon={CalendarCheck} />
          </div>
        </div>
      </DashboardErrorBoundary>

      <DashboardErrorBoundary>
        <div className="mt-6">
          <SectionLabel>{t('quickActionsLabel')}</SectionLabel>
          <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-2">
            {quickActions.map(({ to, label, Icon, primary }) => (
              <Link
                key={to + label}
                to={to}
                className={`flex min-h-[44px] items-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-semibold shadow-card transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 ${
                  primary
                    ? 'border-brand-500 bg-brand-500 text-white hover:bg-brand-600 hover:border-brand-600'
                    : 'border-ink/[0.08] bg-white text-ink hover:border-brand-400 hover:bg-brand-50 hover:text-brand-600 active:bg-brand-100'
                }`}
              >
                <Icon size={16} className={`flex-shrink-0 ${primary ? 'text-white' : 'text-brand-500'}`} aria-hidden="true" />
                <span className="truncate">{label}</span>
              </Link>
            ))}
          </div>
        </div>
      </DashboardErrorBoundary>

      <DashboardErrorBoundary>
        <div className="mt-6">
          <SectionLabel>{t('needsAttentionLabel')}</SectionLabel>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <AttentionCard title={t('paymentAlertsTitle')} icon={Wallet} count={stats.unpaidStudents.length + stats.dueTodayStudents.length} tone="danger" viewTo="/payments" viewLabel={t('viewAllCount', { defaultValue: 'View all ({{count}})', count: stats.unpaidStudents.length + stats.dueTodayStudents.length + stats.dueWithin7Students.length })} showingLabel={paymentAtRisk.length > 0 ? t('showingTopN', { defaultValue: 'Showing top {{count}}', count: paymentAtRisk.length }) : undefined}>
              {paymentAtRisk.length === 0 ? <EmptyRow text={t('allCaughtUpPayments', { defaultValue: 'No overdue or due payments' })} /> : paymentAtRisk.map((s) => {
                const st = s.payment;
                const isOverdue = st?.status === 'overdue';
                return <AlertRow key={s.id} to="/payments" name={`${s.name || s.real_name || '—'}${s.level ? ` · ${levelToken(s.level)}` : ''}`} detail={isOverdue ? t('overdueLabel') : (st?.next_due_date === new Date().toISOString().slice(0,10) ? t('dueTodayLabel') : t('dueWithin7Label'))} value={formatUZS(st?.outstanding || s.monthly_fee || 0)} valueTone={isOverdue ? 'danger' : 'warn'} />;
              })}
            </AttentionCard>

            <AttentionCard title={t('attendanceAlertsTitle')} icon={CalendarCheck} count={stats.todayAttendanceCounts.Absent + stats.threePlusConsecutiveAbsent.length} tone="danger" viewTo="/attendance" viewLabel={t('viewAllCount', { defaultValue: 'View all ({{count}})', count: stats.todayAttendanceCounts.Absent + stats.twoConsecutiveAbsent.length + stats.threePlusConsecutiveAbsent.length })} showingLabel={attendanceAtRisk.length > 0 ? t('showingTopN', { defaultValue: 'Showing top {{count}}', count: attendanceAtRisk.length }) : undefined}>
              {attendanceAtRisk.length === 0 ? <EmptyRow text={t('allCaughtUpAttendance', { defaultValue: 'No attendance alerts today' })} /> : attendanceAtRisk.map((s) => (
                <AlertRow key={`${s.id}-${s._label}`} to="/attendance" name={`${s.name || s.real_name || '—'}${s.level ? ` · ${levelToken(s.level)}` : ''}`} detail={s._label} valueTone={s._tone} />
              ))}
            </AttentionCard>

            <AttentionCard title={t('academicAlertsTitle')} icon={AlertTriangle} count={progressSummary.atRisk} tone="warn" viewTo="/students" viewLabel={t('viewAllCount', { defaultValue: 'View all ({{count}})', count: progressSummary.atRisk + progressSummary.behind })} showingLabel={academicAtRisk.length > 0 ? t('showingTopN', { defaultValue: 'Showing top {{count}}', count: academicAtRisk.length }) : undefined}>
              {academicAtRisk.length === 0 ? <EmptyRow text={t('allCaughtUpAcademic', { defaultValue: 'No at-risk students' })} /> : academicAtRisk.map((r) => (
                <AlertRow key={r.studentId || r.id} to="/students" name={`${r.name || '—'}${r.level ? ` · ${levelToken(r.level)}` : ''}`} detail={r.status === 'at_risk' ? t('atRiskLabel') : t('behindLabel')} value={r.progressPct != null ? `${r.progressPct}%` : undefined} valueTone={r.status === 'at_risk' ? 'danger' : 'warn'} />
              ))}
            </AttentionCard>

            <AttentionCard title={t('homeworkReviewTitle')} icon={BookOpen} count={stats.homeworkSubmitted + stats.examsAwaitingGrading} tone="warn" viewTo="/homework" viewLabel={t('viewAllCount', { defaultValue: 'View all ({{count}})', count: stats.homeworkSubmitted + stats.examsAwaitingGrading })} showingLabel={(stats.homeworkSubmitted + stats.examsAwaitingGrading) > 0 ? t('showingTopN', { defaultValue: 'Showing top {{count}}', count: Math.min(2, (stats.homeworkSubmitted > 0 ? 1 : 0) + (stats.examsAwaitingGrading > 0 ? 1 : 0)) }) : undefined}>
              {stats.homeworkSubmitted === 0 && stats.examsAwaitingGrading === 0 ? <EmptyRow text={t('allCaughtUpReviews', { defaultValue: 'No pending reviews' })} /> : (
                <>
                  {stats.homeworkSubmitted > 0 && <AlertRow to="/homework" name={t('waitingForReviewLabel')} detail={t('homeworkSubmissionsDetail', { defaultValue: 'Student submissions ready for review', count: stats.homeworkSubmitted })} value={String(stats.homeworkSubmitted)} valueTone="warn" />}
                  {stats.examsAwaitingGrading > 0 && <AlertRow to="/exams" name={t('writingExamsGradingLabel')} detail={t('examGradingDetail', { defaultValue: 'Exam answers awaiting grading' })} value={String(stats.examsAwaitingGrading)} valueTone="warn" />}
                </>
              )}
            </AttentionCard>
          </div>
        </div>
      </DashboardErrorBoundary>

      <DashboardErrorBoundary>
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <Panel title={t('todaysScheduleLabel', { defaultValue: "Today's schedule" })} icon={Clock3}>
            {stats.todaysLessons.length === 0 ? (
              <p className="text-sm text-ink/45">{t('noLessonsToday', { defaultValue: 'No lessons scheduled today.' })}</p>
            ) : (
              <div className="space-y-2">
                {stats.todaysLessons.map((l) => (
                  <Link key={l.id} to={`/lessons/${l.id}`} className="flex min-h-[44px] items-center justify-between gap-3 rounded-lg px-1 py-1.5 text-sm hover:bg-ink/[0.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 sm:min-h-0">
                    <span className="min-w-0 truncate font-medium text-ink">{l.topic}</span>
                    <span className="flex-shrink-0 text-xs font-semibold text-brand-600">{new Date(l.scheduled_at).toLocaleTimeString(dateLocale, { hour: 'numeric', minute: '2-digit' })}</span>
                  </Link>
                ))}
              </div>
            )}
            <div className="mt-4 border-t border-ink/[0.06] pt-4">
              <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-ink/45"><FileCheck2 size={13} aria-hidden="true" />{t('upcomingExamsTitle')}</p>
              {stats.upcomingExams.length === 0 ? (
                <p className="text-sm text-ink/45">{t('upcomingExamsEmpty')}</p>
              ) : (
                <div className="space-y-2">
                  {stats.upcomingExams.slice(0, 3).map((e) => (
                    <Link key={e.id} to="/exams" className="flex min-h-[44px] items-center justify-between gap-3 rounded-lg px-1 py-1.5 text-sm hover:bg-ink/[0.02] sm:min-h-0">
                      <span className="min-w-0 truncate font-medium text-ink">{e.title}</span>
                      <span className="flex-shrink-0 text-xs text-ink/50">{new Date(e.exam_date).toLocaleDateString(dateLocale, { weekday: 'short', month: 'short', day: 'numeric' })}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </Panel>

          <Panel title={t('financialOverviewLabel', { defaultValue: 'Financial overview' })} icon={BarChart3}>
            <p className="mb-3 text-xs text-ink/50">
              <Trans i18nKey="dashboard:collectedOfExpected" values={{ collected: formatUZS(stats.collected), expected: formatUZS(stats.expected) }} components={[<span className="font-semibold text-ink" key="0" />]} />
            </p>
            <MiniBarChart data={stats.income} formatValue={formatUZS} color="bg-brand-500" loading={loading || collectionByMonthLoading} />
          </Panel>
        </div>
      </DashboardErrorBoundary>

      <div className="mt-8">
        <details className="group rounded-2xl border border-ink/[0.06] bg-white open:shadow-card" onToggle={(e) => { if (e.currentTarget.open) setShowMore(true); }}>
          <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-4 text-sm font-semibold text-ink [&::-webkit-details-marker]:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2">
            <span>{t('moreInsightsLabel', { defaultValue: 'More insights' })}</span>
            <span className="rounded-full bg-ink/[0.04] px-2.5 py-1 text-xs text-ink/60 group-open:hidden">{t('showLabel', { defaultValue: 'Show' })}</span>
            <span className="hidden rounded-full bg-ink/[0.04] px-2.5 py-1 text-xs text-ink/60 group-open:inline">{t('hideLabel', { defaultValue: 'Hide' })}</span>
          </summary>
          <div className="border-t border-ink/[0.06] p-4 sm:p-5">
            {showMore ? (
              <>
                <DashboardErrorBoundary>
                  <div className="mb-4">
                    <h3 className="mb-2 text-xs font-bold uppercase tracking-wide text-ink/40">{t('websiteEngagementLabel')}</h3>
                    <WebsiteEngagementSummary rows={engagementRows} levelFilter={levelFilter} loading={engagementDataLoading} />
                  </div>
                </DashboardErrorBoundary>

                <DashboardErrorBoundary>
                  <div className="overflow-x-auto rounded-xl border border-ink/[0.06] bg-white p-4 shadow-card sm:p-5">
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <h2 className="text-sm font-bold uppercase tracking-wide text-ink/50">{t('classHealthTitle')}</h2>
                      <Link to="/reports" className="text-xs font-semibold text-brand-600 hover:text-brand-700">{t('viewFullReports', { defaultValue: 'View reports' })}</Link>
                    </div>
                    <table className="w-full min-w-[520px] text-left text-sm">
                      <thead><tr className="text-xs uppercase tracking-wide text-ink/40"><th className="py-2 font-semibold">{t('group')}</th><th className="py-2 font-semibold">{t('studentsCol')}</th><th className="py-2 font-semibold">{t('attendanceCol')}</th><th className="py-2 font-semibold">{t('homeworkCol')}</th><th className="py-2 font-semibold">{t('testAvgCol')}</th><th className="py-2 font-semibold">{t('healthCol')}</th></tr></thead>
                      <tbody className="divide-y divide-ink/[0.06]">
                        {loading ? (<tr><td colSpan={6} className="py-3 text-ink/40">—</td></tr>) : stats.classHealth.map((g) => (
                          <tr key={g.level}><td className="py-2 font-medium text-ink">{t('levelLabel', { level: levelToken(g.level) })}</td><td className="py-2 text-ink/70">{g.students}</td><td className="py-2 text-ink/70">{g.attendanceRate == null ? '—' : `${g.attendanceRate}%`}</td><td className="py-2 text-ink/70">{g.homeworkRate == null ? '—' : `${g.homeworkRate}%`}</td><td className="py-2 text-ink/70">{g.testAvg == null ? '—' : `${g.testAvg}%`}</td><td className="py-2"><span className={`inline-flex h-2.5 w-2.5 rounded-full ${TONE[g.health].dot}`} aria-hidden="true" /></td></tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </DashboardErrorBoundary>

                <DashboardErrorBoundary>
                  <div className="mt-4">
                    <h3 className="mb-2 text-xs font-bold uppercase tracking-wide text-ink/40">{t('progressAnalyticsLabel')}</h3>
                    <Suspense fallback={<div className="h-40 animate-pulse rounded-xl bg-ink/[0.04]" />}>
                      <ProgressAnalytics rows={progressRows} levelFilter={levelFilter} loading={progressDataLoading} />
                    </Suspense>
                  </div>
                </DashboardErrorBoundary>

                <DashboardErrorBoundary>
                  <div className="mt-4">
                    <h3 className="mb-2 text-xs font-bold uppercase tracking-wide text-ink/40">{t('activityFeedLabel')}</h3>
                    <Suspense fallback={<div className="h-32 animate-pulse rounded-xl bg-ink/[0.04]" />}>
                      <ActivityFeed />
                    </Suspense>
                  </div>
                </DashboardErrorBoundary>
              </>
            ) : (
              <p className="text-sm text-ink/45">{t('moreInsightsHint', { defaultValue: 'Open to load class health, engagement, progress analytics and recent activity.' })}</p>
            )}
          </div>
        </details>
      </div>
    </div>
  );
}

function TeacherDashboard() {
  const { t, i18n } = useTranslation('dashboard');
  const dateLocale = i18n.language === 'uz' ? 'uz' : 'en-US';
  const { profile } = useAuth();
  const { students, lessons, attendance, exams, examScores, homework, homeworkStatus, loading } = useAcademy();
  const { current, previous } = useMemo(() => currentAndPreviousMonth(), []);

  const stats = useMemo(() => {
    const today = new Date();
    const todayISO = today.toISOString().slice(0, 10);
    const active = students.filter((s) => s.status === 'Active');

    const todayRecords = attendance.filter((a) => a.date === todayISO);
    const todayCounts = {
      Present: todayRecords.filter((a) => a.status === 'Present').length,
      Late: todayRecords.filter((a) => a.status === 'Late').length,
      Absent: todayRecords.filter((a) => a.status === 'Absent').length,
    };
    const monthRecords = filterByYearMonth(attendance, 'date', current.year, current.month);
    const lastMonthRecords = filterByYearMonth(attendance, 'date', previous.year, previous.month);
    const monthRate = attendanceRate(monthRecords);
    const lastMonthRate = attendanceRate(lastMonthRecords);

    const todaysLessons = lessons
      .filter((l) => new Date(l.scheduled_at).toISOString().slice(0, 10) === todayISO)
      .sort((a, b) => new Date(a.scheduled_at) - new Date(b.scheduled_at));

    const submitted = homeworkStatus.filter((h) => h.status === 'Submitted').length;
    const graded = homeworkStatus.filter((h) => h.status === 'Graded').length;

    const scored = examScores.filter((s) => s.score != null);
    const examsById = Object.fromEntries(exams.map((e) => [e.id, e]));
    const examAvg =
      scored.length > 0
        ? Math.round((scored.reduce((sum, s) => sum + Number(s.score) / (examsById[s.exam_id]?.max_score || 100), 0) / scored.length) * 100)
        : null;
    const awaitingGrading = examScores.filter((s) => s.score == null).length;

    const performance = active
      .map((s) => {
        const records = monthRecords.filter((a) => a.student_id === s.id);
        const rate = attendanceRate(records);
        return { ...s, rate, marks: records.length };
      })
      .filter((s) => s.rate != null)
      .sort((a, b) => a.rate - b.rate)
      .slice(0, 5);

    return {
      todayCounts,
      todayTotal: todayRecords.length,
      todaysLessons,
      monthRate,
      monthRateTrend: trendFrom(monthRate, lastMonthRate, '%'),
      submitted,
      graded,
      homeworkTotal: homework.length,
      examAvg,
      examScoredCount: scored.length,
      awaitingGrading,
      examTotal: exams.length,
      performance,
    };
  }, [students, lessons, attendance, exams, examScores, homework, homeworkStatus, current, previous]);

  const quickActions = [
    { to: '/attendance', label: t('qaTakeAttendance'), Icon: CalendarCheck },
    { to: '/homework', label: t('qaAddHomework'), Icon: BookOpen },
    { to: '/exams', label: t('qaOpenExams'), Icon: FileCheck2 },
    { to: '/students', label: t('qaViewStudents'), Icon: Users },
    { to: '/lessons', label: t('qaViewLessons'), Icon: CalendarClock },
  ];

  return (
    <div>
      <DashboardHero
        name={profile?.full_name}
        summary={
          loading
            ? undefined
            : t('teacherHeroSummary', {
                present: stats.todayCounts.Present,
                total: stats.todayTotal || 0,
                count: stats.submitted + stats.awaitingGrading,
              })
        }
      />

      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <StatCard label={t('presentToday')} value={stats.todayCounts.Present} tone="success" icon={CalendarCheck} loading={loading} />
        <StatCard label={t('lateToday')} value={stats.todayCounts.Late} tone="warning" loading={loading} />
        <StatCard label={t('absentToday')} value={stats.todayCounts.Absent} tone="danger" loading={loading} />
        <StatCard
          label={t('attendanceRateMonth')}
          value={stats.monthRate == null ? t('noData') : `${stats.monthRate}%`}
          trend={stats.monthRateTrend}
          tone="info"
          loading={loading}
        />
      </div>

      <div className="mt-6">
        <SectionLabel>{t('quickActionsLabel')}</SectionLabel>
        <QuickActions actions={quickActions} />
      </div>

      <div className="mt-6">
        <SectionLabel>{t('needsAttentionLabel')}</SectionLabel>
        <div className="grid gap-4 lg:grid-cols-2">
        <AttentionCard
          title={t('awaitingGrading')}
          icon={ClipboardList}
          items={[
            ...(stats.submitted > 0
              ? [{ id: 'hw', label: t('homeworkSubmissionsCount', { count: stats.submitted }), tone: 'warning', to: '/homework' }]
              : []),
            ...(stats.awaitingGrading > 0
              ? [{ id: 'exam', label: t('examAnswersCount', { count: stats.awaitingGrading }), tone: 'warning', to: '/exams' }]
              : []),
          ]}
          emptyText={t('awaitingGradingEmpty')}
          loading={loading}
        />
        <AttentionCard
          title={t('studentsNeedingAttention')}
          icon={Users}
          items={stats.performance
            .filter((s) => s.rate < 70)
            .map((s) => ({ id: s.id, label: s.real_name, detail: t('attendanceThisMonthDetail', { rate: s.rate }), tone: s.rate < 50 ? 'danger' : 'warning', to: '/attendance' }))}
          emptyText={t('studentsAttentionEmpty')}
          loading={loading}
        />
        </div>
      </div>

      <div className="mt-6">
        <Panel title={t('todaysLessonsTitle')} icon={CalendarClock}>
          {stats.todaysLessons.length === 0 ? (
            <p className="text-sm text-ink/50">{t('noLessonsToday')}</p>
          ) : (
            <div className="space-y-2">
              {stats.todaysLessons.map((l) => (
                <Link
                  key={l.id}
                  to={`/lessons/${l.id}`}
                  className="flex items-center justify-between gap-3 rounded-lg text-sm hover:text-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
                >
                  <span className="font-medium text-ink">{l.topic}</span>
                  <span className="flex-shrink-0 text-ink/50">
                    {new Date(l.scheduled_at).toLocaleTimeString(dateLocale, { hour: 'numeric', minute: '2-digit' })}
                  </span>
                </Link>
              ))}
            </div>
          )}
        </Panel>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <Panel title={t('homework')} icon={BookOpen}>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-ink/60">{t('assigned')}</span>
              <span className="font-semibold text-ink">{stats.homeworkTotal}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-ink/60">{t('awaitingGrading')}</span>
              <span className="font-semibold text-levelB">{stats.submitted}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-ink/60">{t('graded')}</span>
              <span className="font-semibold text-active">{stats.graded}</span>
            </div>
          </div>
        </Panel>

        <Panel title={t('examStatistics')} icon={FileCheck2}>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-ink/60">{t('totalExams')}</span>
              <span className="font-semibold text-ink">{stats.examTotal}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-ink/60">{t('awaitingGrading')}</span>
              <span className="font-semibold text-levelB">{stats.awaitingGrading}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-ink/60">{t('averageScore')}</span>
              <span className="font-semibold text-ink">{stats.examAvg == null ? t('noData') : `${stats.examAvg}%`}</span>
            </div>
          </div>
        </Panel>
      </div>
    </div>
  );
}
