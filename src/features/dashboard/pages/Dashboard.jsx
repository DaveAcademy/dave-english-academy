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
import './adminDashboard.css';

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


function MetricCard({ label, value, context, icon: Icon }) {
  return (
    <article className="ar-card ar-kpi">
      <div className="ar-klabel">
        <span>{label}</span>
        {Icon ? <Icon aria-hidden="true" /> : null}
      </div>
      <div className="ar-kvalue">{value}</div>
      {context ? <div className="ar-kmeta">{context}</div> : null}
    </article>
  );
}

function AttentionCard({ title, sub, icon: Icon, count, tone = 'warn', viewTo, viewLabel, children, showingLabel }) {
  const countClass = tone === 'bad' ? 'ar-count bad' : 'ar-count warn';
  return (
    <article className="ar-card ar-panel">
      <div className="ar-phead">
        <div className="ar-ptitle-wrap">
          <div className="ar-picon">{Icon ? <Icon aria-hidden="true" /> : null}</div>
          <div>
            <p className="ar-ptitle">{title}</p>
            {sub ? <p className="ar-psub">{sub}</p> : null}
          </div>
        </div>
        <span className={countClass}>{count}</span>
      </div>
      <ul className="ar-list">{children}</ul>
      <div className="ar-rowfoot">
        <span className="ar-muted">{showingLabel || ''}</span>
        <Link to={viewTo} className="ar-link">{viewLabel}</Link>
      </div>
    </article>
  );
}

function AlertRow({ to, name, detail, value, valueTone = 'danger' }) {
  const toneClass = valueTone === 'danger' ? 'ar-val bad' : valueTone === 'warn' ? 'ar-val warn' : 'ar-val neutral';
  return (
    <li>
      <Link to={to} style={{display:'flex',justifyContent:'space-between',gap:12,alignItems:'flex-start',textDecoration:'none',color:'inherit',width:'100%',minHeight:44}}>
        <div style={{minWidth:0}}>
          <div className="ar-name" style={{overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{name}</div>
          {detail ? <div className="ar-detail">{detail}</div> : null}
        </div>
        <div className={toneClass}>{value}</div>
      </Link>
    </li>
  );
}

function EmptyRow({ text }) {
  return <li><div className="ar-detail">{text}</div></li>;
}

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
    <div className="admin-redesign">
      <header className="ar-mast">
        <div className="ar-hero">
          <div>
            <p className="ar-eyebrow">{new Date().toLocaleDateString(i18n.language === 'uz' ? 'uz' : 'en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</p>
            <h1 className="ar-h1">{t('greeting', { name: profile?.full_name?.split(' ')[0] || '' , defaultValue: 'Good morning, {{name}}' })}</h1>
            <p className="ar-summary">{loading ? '' : t('adminHeroSummary', { active: stats.active, collectionRate: stats.collectionRate, attendanceFragment: stats.attendanceRateNow == null ? t('adminHeroNoAttendance') : t('adminHeroAttendancePercent', { rate: stats.attendanceRateNow }) })}</p>
          </div>
          <div className="hero-right" style={{display:'flex',gap:10,alignItems:'center',flexWrap:'wrap'}}>
            <select value={levelFilter} onChange={(e) => setLevelFilter(e.target.value)} className="ar-select" aria-label={t('common:allLevels')}>
              <option value="">{t('common:allLevels')}</option>
              {[...new Set([...LEVELS, ...activeLevels])].map((lvl) => (<option key={lvl} value={lvl}>{t(`common:level${lvl}`, { defaultValue: lvl })}</option>))}
            </select>
          </div>
        </div>
      </header>

      <DashboardErrorBoundary>
        <section className="ar-section" style={{marginTop:0}}>
          <div className="ar-slabel">{t('overviewLabel')}</div>
          <div className="ar-kpis">
            <MetricCard label={t('activeStudents')} value={loading ? '—' : stats.active} context={levelContext || undefined} icon={Users} />
            <MetricCard label={t('monthlyRevenueLabel', { defaultValue: 'Monthly Revenue' })} value={loading || monthTransactionsLoading ? '—' : formatUZS(stats.collected)} context={loading || monthTransactionsLoading ? t('loading', { defaultValue: 'Loading...' }) : t('collectedOfExpectedShort', { defaultValue: '{{percent}}% of {{expected}} expected', percent: stats.collectionRate, expected: formatUZS(stats.expected) })} icon={Wallet} />
            <MetricCard label={t('outstandingRevenue')} value={loading || monthTransactionsLoading || paymentLoading ? '—' : formatUZS(stats.outstanding)} context={(loading || paymentLoading) ? undefined : t('outstandingContext', { defaultValue: '{{count}} students need payment action', count: stats.unpaidStudents.length + stats.dueTodayStudents.length })} icon={AlertCircle} />
            <MetricCard label={t('todaysAttendanceLabel', { defaultValue: "Today's Attendance" })} value={loading ? '—' : (stats.attendanceRecorded ? `${stats.attendanceRateNow ?? 0}%` : t('noData'))} context={loading ? undefined : (stats.attendanceRecorded ? `${t('presentLabel', { defaultValue: 'Present' })}: ${stats.todayAttendanceCounts.Present} · ${t('lateLabel', { defaultValue: 'Late' })}: ${stats.todayAttendanceCounts.Late} · ${t('absentLabel', { defaultValue: 'Absent' })}: ${stats.todayAttendanceCounts.Absent}` : t('attendanceNotRecorded', { defaultValue: 'Attendance not recorded yet' }))} icon={CalendarCheck} />
          </div>
        </section>
      </DashboardErrorBoundary>

      <section className="ar-section">
        <div className="ar-slabel">{t('quickActionsLabel')}</div>
        <div className="ar-actions">
          {quickActions.map((action) => {
            const Icon = action.Icon;
            return (
              <Link key={action.to + action.label} to={action.to} className={action.primary ? 'ar-action primary' : 'ar-action'}>
                <Icon aria-hidden="true" />
                <span>{action.label}</span>
              </Link>
            );
          })}
        </div>
      </section>

      <DashboardErrorBoundary>
        <section className="ar-section">
          <div className="ar-slabel">{t('needsAttentionLabel')}</div>
          <div className="ar-att-grid">
            <AttentionCard title={t('paymentAlertsTitle')} sub={t('paymentAlertsSub', {defaultValue:'Overdue and due soon'})} icon={Wallet} count={stats.unpaidStudents.length} tone="bad" viewTo="/payments" viewLabel={t('viewAllCount', { defaultValue: 'View all ({{count}})', count: stats.unpaidStudents.length })} showingLabel={paymentAtRisk.length > 0 ? t('showingTopN', { defaultValue: 'Showing top {{count}}', count: paymentAtRisk.length }) : undefined}>
              {paymentAtRisk.length === 0 ? <EmptyRow text={t('allCaughtUpPayments', { defaultValue: 'All payments are on track' })} /> : paymentAtRisk.map((s) => (
                <AlertRow key={`p-${s.id}`} to="/payments" name={`${s.full_name}${s.level ? ` · ${levelToken(s.level)}` : ''}`} detail={s._overdueDays > 0 ? t('overdueDaysDetail', { defaultValue: '{{days}} days overdue', days: s._overdueDays }) : (s._dueStatus === 'due_today' ? t('dueTodayLabel') : t('dueWithin7Label', { defaultValue: 'Due within 7 days' }))} value={formatUZS(s.monthly_fee || 0)} valueTone="danger" />
              ))}
            </AttentionCard>

            <AttentionCard title={t('attendanceAlertsTitle')} sub={t('attendanceAlertsSub', {defaultValue:'Absent and consecutive misses'})} icon={CalendarCheck} count={stats.todayAttendanceCounts.Absent + stats.twoConsecutiveAbsent.length + stats.threePlusConsecutiveAbsent.length} tone="bad" viewTo="/attendance" viewLabel={t('viewAllCount', { defaultValue: 'View all ({{count}})', count: stats.todayAttendanceCounts.Absent + stats.twoConsecutiveAbsent.length + stats.threePlusConsecutiveAbsent.length })} showingLabel={attendanceAtRisk.length > 0 ? t('showingTopN', { defaultValue: 'Showing top {{count}}', count: attendanceAtRisk.length }) : undefined}>
              {attendanceAtRisk.length === 0 ? <EmptyRow text={t('allCaughtUpAttendance', { defaultValue: 'No attendance alerts' })} /> : attendanceAtRisk.map((s, i) => (
                <AlertRow key={`a-${s.id}-${i}`} to="/attendance" name={`${s.full_name}${s.level ? ` · ${levelToken(s.level)}` : ''}`} detail={s._label} value={s._label === t('absentTodayLabel') ? t('absentLabel', { defaultValue: 'Absent' }) : (s._label === t('threePlusConsecutiveLabel') ? '3x' : '2x')} valueTone={s._tone} />
              ))}
            </AttentionCard>

            <AttentionCard title={t('academicAlertsTitle')} sub={t('academicAlertsSub', {defaultValue:'At risk and behind'})} icon={AlertTriangle} count={academicAtRisk.length} tone="warn" viewTo="/students" viewLabel={t('viewAllCount', { defaultValue: 'View all ({{count}})', count: progressSummary.atRisk })} showingLabel={academicAtRisk.length > 0 ? t('showingTopN', { defaultValue: 'Showing top {{count}}', count: academicAtRisk.length }) : undefined}>
              {academicAtRisk.length === 0 ? <EmptyRow text={t('allCaughtUpAcademic', { defaultValue: 'No students at risk right now' })} /> : academicAtRisk.map((s) => (
                <AlertRow key={`ac-${s.id}`} to={`/students/${s.id}`} name={`${s.name}${s.level ? ` · ${levelToken(s.level)}` : ''}`} detail={s.status === 'at_risk' ? t('atRiskLabel', { defaultValue: 'At risk' }) : t('behindLabel', { defaultValue: 'Behind' })} value={s.progressPct == null ? '—' : `${s.progressPct}%`} valueTone={s.status === 'at_risk' ? 'danger' : 'warn'} />
              ))}
            </AttentionCard>
          </div>
        </section>
      </DashboardErrorBoundary>

      <div className="ar-split">
        <section className="ar-section" style={{marginTop:14}}>
          <div className="ar-card ar-panel">
            <div className="ar-phead">
              <div><p className="ar-ptitle">{t('todaysScheduleTitle')}</p></div>
              <span className="ar-muted">{new Date().toLocaleDateString(i18n.language === 'uz' ? 'uz' : 'en-US', { month: 'short', day: 'numeric' })}</span>
            </div>
            {loading ? <p className="ar-muted">…</p> : stats.todaysLessons.length === 0 ? <p className="ar-muted">{t('noLessonsToday')}</p> : stats.todaysLessons.map((lesson) => (
              <div key={lesson.id} className="ar-schedule-item">
                <div className="ar-time">{new Date(lesson.scheduled_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                <div style={{minWidth:0}}>
                  <div className="ar-sname">{lesson.title}</div>
                  <div className="ar-smeta">{lesson.level ? t('common:levelLabel', { level: levelToken(lesson.level) }) : ''}{lesson.group_name ? ` · ${lesson.group_name}` : ''}</div>
                </div>
              </div>
            ))}
            <div className="ar-blockhead">{t('upcomingExamsTitle')}</div>
            {stats.upcomingExams.length === 0 ? <p className="ar-muted">{t('noUpcomingExams')}</p> : stats.upcomingExams.map((exam) => (
              <div key={exam.id} className="ar-schedule-item">
                <div className="ar-time">{new Date(exam.exam_date).toLocaleDateString(i18n.language === 'uz' ? 'uz' : 'en-US', { month: 'short', day: 'numeric' })}</div>
                <div style={{minWidth:0}}>
                  <div className="ar-sname">{exam.title}</div>
                  <div className="ar-smeta">{exam.level ? t('common:levelLabel', { level: levelToken(exam.level) }) : ''}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="ar-section" style={{marginTop:14}}>
          <div className="ar-card ar-panel">
            <div className="ar-phead">
              <div>
                <p className="ar-ptitle">{t('financialOverviewTitle', { defaultValue: 'Financial Overview' })}</p>
                <p className="ar-psub">{t('last6Months', { defaultValue: 'Last 6 months' })}</p>
              </div>
            </div>
            <div className="ar-finance-top">
              <div>
                <div className="ar-money">{loading || monthTransactionsLoading ? '—' : formatUZS(stats.collected)} <small>UZS</small></div>
                <div className="ar-finance-meta">{t('collectedThisMonth', { defaultValue: 'Collected this month' })}</div>
              </div>
              <div className="ar-finance-meta" style={{textAlign:'right'}}><strong>{stats.collectionRate}%</strong> {t('ofExpected', { defaultValue: 'of {{amount}} expected', amount: formatUZS(stats.expected) })}</div>
            </div>
            <div className="ar-bars" aria-label={t('financialOverviewTitle', { defaultValue: 'Financial Overview' })}>
              {stats.income.map((m) => {
                const max = Math.max(1, ...stats.income.map((x) => x.value || 0));
                const h = Math.max(6, Math.round(((m.value || 0) / max) * 100));
                const label = m.label;
                return (
                  <div key={m.label} className="ar-barcol">
                    <div className="ar-barval">{m.value ? Math.round(m.value / 100000) / 10 : 0}</div>
                    <div className="ar-bartrack"><div className="ar-barfill" style={{height: `${h}%`}} /></div>
                    <div className="ar-barlabel">{label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>

      <details className="ar-more" onToggle={(e) => setShowMore(e.currentTarget.open)}>
        <summary>
          <span>{t('moreInsights', { defaultValue: 'More insights' })}</span>
          <span className="ar-muted" style={{fontWeight:500}}>{t('moreInsightsHintShort', { defaultValue: 'Class health, engagement, activity' })}</span>
        </summary>
        <div className="ar-body">
          {showMore ? (
            <>
              <DashboardErrorBoundary>
                <div style={{marginBottom:16}}>
                  <h3 className="ar-slabel" style={{marginBottom:8}}>{t('websiteEngagementLabel')}</h3>
                  <WebsiteEngagementSummary rows={engagementRows} levelFilter={levelFilter} loading={engagementDataLoading} />
                </div>
              </DashboardErrorBoundary>

              <DashboardErrorBoundary>
                <div className="ar-card ar-panel" style={{overflowX:'auto'}}>
                  <div className="ar-phead">
                    <p className="ar-ptitle">{t('classHealthTitle')}</p>
                    <Link to="/reports" className="ar-link">{t('viewFullReports', { defaultValue: 'View reports' })}</Link>
                  </div>
                  <table style={{width:'100%',minWidth:520,borderCollapse:'collapse',fontSize:13}}>
                    <thead><tr style={{color:'var(--ar-muted2)',fontSize:11,textTransform:'uppercase',letterSpacing:'.04em'}}><th style={{textAlign:'left',padding:'8px 4px',fontWeight:600}}>{t('group')}</th><th style={{textAlign:'left',padding:'8px 4px',fontWeight:600}}>{t('studentsCol')}</th><th style={{textAlign:'left',padding:'8px 4px',fontWeight:600}}>{t('attendanceCol')}</th><th style={{textAlign:'left',padding:'8px 4px',fontWeight:600}}>{t('homeworkCol')}</th><th style={{textAlign:'left',padding:'8px 4px',fontWeight:600}}>{t('testAvgCol')}</th><th style={{textAlign:'left',padding:'8px 4px',fontWeight:600}}>{t('healthCol')}</th></tr></thead>
                    <tbody>
                      {loading ? (<tr><td colSpan={6} style={{padding:12,color:'var(--ar-muted)'}}>…</td></tr>) : stats.classHealth.map((g) => (
                        <tr key={g.level} style={{borderTop:'1px solid var(--ar-line2)'}}><td style={{padding:'10px 4px',fontWeight:600,color:'var(--ar-text)'}}>{t('levelLabel', { level: levelToken(g.level) })}</td><td style={{padding:'10px 4px',color:'var(--ar-muted)'}}>{g.students}</td><td style={{padding:'10px 4px',color:'var(--ar-muted)'}}>{g.attendanceRate == null ? '—' : `${g.attendanceRate}%`}</td><td style={{padding:'10px 4px',color:'var(--ar-muted)'}}>{g.homeworkRate == null ? '—' : `${g.homeworkRate}%`}</td><td style={{padding:'10px 4px',color:'var(--ar-muted)'}}>{g.testAvg == null ? '—' : `${g.testAvg}%`}</td><td style={{padding:'10px 4px'}}><span style={{display:'inline-block',width:10,height:10,borderRadius:999,background:g.health==='success'?'#1F9D7C':g.health==='warning'?'#D18A00':g.health==='danger'?'#D9534F':'#98A2B3'}} /></td></tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </DashboardErrorBoundary>

              <DashboardErrorBoundary>
                <div style={{marginTop:16}}>
                  <h3 className="ar-slabel" style={{marginBottom:8}}>{t('progressAnalyticsLabel')}</h3>
                  <Suspense fallback={<div style={{height:160,borderRadius:12,background:'var(--ar-line2)'}} />}>
                    <ProgressAnalytics rows={progressRows} levelFilter={levelFilter} loading={progressDataLoading} />
                  </Suspense>
                </div>
              </DashboardErrorBoundary>

              <DashboardErrorBoundary>
                <div style={{marginTop:16}}>
                  <h3 className="ar-slabel" style={{marginBottom:8}}>{t('activityFeedLabel')}</h3>
                  <Suspense fallback={<div style={{height:128,borderRadius:12,background:'var(--ar-line2)'}} />}>
                    <ActivityFeed />
                  </Suspense>
                </div>
              </DashboardErrorBoundary>
            </>
          ) : (
            <p className="ar-muted">{t('moreInsightsHint', { defaultValue: 'Open to load class health, engagement, progress analytics and recent activity.' })}</p>
          )}
        </div>
      </details>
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

      <div className="mt-5 grid gap-4 lg:grid-cols-2">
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
