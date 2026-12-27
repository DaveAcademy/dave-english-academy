// Students.jsx

import { useState, useMemo, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Search, Plus, Upload, Pencil, Trash2, ChevronUp, ChevronDown, ArrowUpDown, MessageCircle, MessageCircleOff, Trophy, KeyRound } from 'lucide-react';
import { useAcademy } from '../../../lib/AcademyDataContext';
import { useAuth } from '../../../lib/AuthContext';
import { LEVELS } from '../../../lib/levels';
import { LevelBadge, StatusBadge, WebsiteStatusBadge } from '../../../components/Badge';
import StudentForm from '../components/StudentForm';
import ConfirmDialog from '../../../components/ConfirmDialog';
import ImportModal from '../../../components/ImportModal';
import StudentAchievementsModal from '../../../components/StudentAchievementsModal';
import TeacherStudentAssignmentModal from '../components/TeacherStudentAssignmentModal';
import { formatUZS } from '../../../utils/format';
import { listAllStudentLessonProgress, listStudentLoginInfo, adminResetStudentPassword } from '../../../lib/storageBridge';
import { buildStudentProgressRows } from '../../../lib/progressAnalytics';
import { buildWebsiteEngagementRows, WEBSITE_STATUS_META } from '../../../lib/websiteEngagement';

function formatDateTime(iso) {
  if (!iso) return null;
  return new Date(iso).toLocaleDateString();
}

const WS_LABEL_KEY = {
  never_logged_in: 'wsNeverLoggedIn',
  logged_in_no_lessons: 'wsLoggedInNoLessons',
  learning: 'wsLearning',
  up_to_date: 'wsUpToDate',
};

export default function Students() {
  const { t } = useTranslation(['students', 'common']);
  const { students, groups, attendance, exams, examScores, homeworkStatus, lessons, curriculumProgress, loading, error, addStudent, editStudent, removeStudent, importStudents } = useAcademy();
  const { role } = useAuth();
  const isAdmin = role === 'administrator';

  const [filters, setFilters] = useState({ search: '', level: '', status: '', group: '', websiteStatus: '' });
  const [sortKey, setSortKey] = useState('real_name');
  const [sortDir, setSortDir] = useState('asc');

  // Website Engagement data - same admin-only sources ProgressAnalytics.jsx
  // uses (all-student lesson progress + get_student_login_info RPC,
  // migration 0102). Fetched once here since the Students page has its own
  // useAcademy() scope, not shared with the Dashboard's ProgressAnalytics.
  const [allLessonProgress, setAllLessonProgress] = useState([]);
  const [loginInfo, setLoginInfo] = useState([]);
  useEffect(() => {
    let cancelled = false;
    listAllStudentLessonProgress().then((rows) => { if (!cancelled) setAllLessonProgress(rows || []); }).catch(() => { if (!cancelled) setAllLessonProgress([]); });
    listStudentLoginInfo().then((rows) => { if (!cancelled) setLoginInfo(rows || []); }).catch(() => { if (!cancelled) setLoginInfo([]); });
    return () => { cancelled = true; };
  }, []);

  const engagementById = useMemo(() => {
    const progressRows = buildStudentProgressRows({ students, attendance, exams, examScores, homeworkStatus, lessons, curriculumProgress, lessonProgress: allLessonProgress });
    const rows = buildWebsiteEngagementRows(progressRows, loginInfo);
    return Object.fromEntries(rows.map((r) => [r.id, r]));
  }, [students, attendance, exams, examScores, homeworkStatus, lessons, curriculumProgress, allLessonProgress, loginInfo]);

  const [formOpen, setFormOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [deletingStudent, setDeletingStudent] = useState(null);
  const [resettingStudent, setResettingStudent] = useState(null);
  const [resetBusy, setResetBusy] = useState(false);
  const [resetResult, setResetResult] = useState(null); // { name, tempPassword } | { name, error }
  const [achievementsStudent, setAchievementsStudent] = useState(null);
  const [importOpen, setImportOpen] = useState(false);
  const [teacherAccessStudent, setTeacherAccessStudent] = useState(null);

  const activeGroups = useMemo(() => groups.filter((g) => g.active).sort((a, b) => a.name.localeCompare(b.name)), [groups]);

  const visible = useMemo(() => {
    let list = [...students];
    if (filters.search.trim()) {
      const q = filters.search.trim().toLowerCase();
      list = list.filter(
        (s) =>
          s.real_name.toLowerCase().includes(q) ||
          (s.english_name || '').toLowerCase().includes(q) ||
          (s.phone || '').includes(q) ||
          (s.parent_phone || '').includes(q)
      );
    }
    if (filters.level === '__none__') list = list.filter((s) => !s.level);
    else if (filters.level) list = list.filter((s) => s.level === filters.level);
    if (filters.status) list = list.filter((s) => s.status === filters.status);
    if (filters.group) {
      list =
        filters.group === 'none'
          ? list.filter((s) => s.group_id == null)
          : list.filter((s) => String(s.group_id) === filters.group);
    }
    if (filters.websiteStatus) list = list.filter((s) => engagementById[s.id]?.websiteStatus === filters.websiteStatus);

    const ENGAGEMENT_KEYS = { websiteStatus: 'websiteStatus', lastLogin: 'lastSignInAt', lastWebsiteActivity: 'lastWebsiteActivity', lessonsCompleted: 'lessonsCompleted', lessonsAvailable: 'lessonsAvailable', currentLesson: 'currentLessonNumber' };
    list.sort((a, b) => {
      const engagementKey = ENGAGEMENT_KEYS[sortKey];
      const av = engagementKey ? (engagementById[a.id]?.[engagementKey] ?? '') : (a[sortKey] ?? '');
      const bv = engagementKey ? (engagementById[b.id]?.[engagementKey] ?? '') : (b[sortKey] ?? '');
      const cmp = typeof av === 'number' ? av - bv : String(av).localeCompare(String(bv));
      return sortDir === 'asc' ? cmp : -cmp;
    });
    return list;
  }, [students, filters, sortKey, sortDir, engagementById]);

  const handleHeaderSort = (key) => {
    if (sortKey === key) setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  const handleSave = async (formData) => {
    if (editingStudent) await editStudent(editingStudent.id, formData);
    else await addStudent(formData);
    setFormOpen(false);
    setEditingStudent(null);
  };

  const handleDelete = async () => {
    await removeStudent(deletingStudent.id);
    setDeletingStudent(null);
  };

  const handleResetConfirm = async () => {
    setResetBusy(true);
    try {
      const tempPassword = await adminResetStudentPassword(resettingStudent.id);
      setResetResult({ name: resettingStudent.real_name, tempPassword });
    } catch (e) {
      setResetResult({ name: resettingStudent.real_name, error: e.message || t('resetPasswordFailed', { defaultValue: 'Could not reset the password. Please try again.' }) });
    } finally {
      setResetBusy(false);
      setResettingStudent(null);
    }
  };

  const columns = [
    { key: 'real_name', label: t('colRealName') },
    { key: 'english_name', label: t('colEnglishName') },
    { key: 'level', label: t('colLevel') },
    { key: 'group_name', label: t('colGroup') },
    { key: 'phone', label: t('colPhone') },
    { key: 'payment_deadline', label: t('colPaymentDay') },
    { key: 'monthly_fee', label: t('colFee') },
    { key: 'status', label: t('colStatus') },
    { key: 'telegram_chat_id', label: t('colTelegram') },
    { key: 'websiteStatus', label: t('colWebsiteStatus', { defaultValue: 'Website Status' }) },
    { key: 'lastLogin', label: t('colLastLogin', { defaultValue: 'Last Login' }) },
    { key: 'lastWebsiteActivity', label: t('colLastWebsiteActivity', { defaultValue: 'Last Website Activity' }) },
    { key: 'lessonsCompleted', label: t('colLessonsCompleted', { defaultValue: 'Lessons Completed' }) },
    { key: 'lessonsAvailable', label: t('colLessonsAvailable', { defaultValue: 'Lessons Available' }) },
    { key: 'currentLesson', label: t('colCurrentLesson', { defaultValue: 'Current Lesson' }) },
  ];

  return (
    <div>
      <header className="ap-pagehead mb-3 flex flex-wrap items-center justify-between gap-2 sm:mb-4">
        <div>
          <h1 className="font-display text-xl font-bold text-ink sm:text-2xl">{t('title')}</h1>
          <p className="mt-1 text-sm text-ink/50">{t('subtitle')}</p>
        </div>
        {isAdmin && (
          <div className="ap-headactions flex gap-2">
            <button
              onClick={() => setImportOpen(true)}
              className="ap-btn ap-btn-secondary flex items-center gap-1.5 rounded-lg border border-brand-500 px-3 py-2 text-sm font-semibold text-brand-600 hover:bg-brand-50"
            >
              <Upload size={16} /> {t('import')}
            </button>
            <button
              onClick={() => {
                setEditingStudent(null);
                setFormOpen(true);
              }}
              className="ap-btn ap-btn-primary flex items-center gap-1.5 rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
            >
              <Plus size={16} /> {t('addStudent')}
            </button>
          </div>
        )}
      </header>

      {error && <div className="ap-alert ap-alert-danger mb-4 rounded-lg border border-inactive/30 bg-inactive/5 px-4 py-3 text-sm text-inactive">{error}</div>}

      <div className="ap-toolbar mb-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <div className="ap-search relative min-w-0 flex-1">
          <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink/40" />
          <input
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
            placeholder={t('searchPlaceholder')}
            aria-label={t('searchPlaceholder')}
            className="ap-search-input w-full rounded-lg border border-ink/10 bg-white py-2 pl-9 pr-3 text-sm shadow-sm focus:border-brand-500"
          />
        </div>
        <select value={filters.level} onChange={(e) => setFilters({ ...filters, level: e.target.value })} aria-label={t('common:allLevels')} className="ap-select input sm:w-auto">
          <option value="">{t('common:allLevels')}</option>
          <option value="__none__">{t('common:noLevel')}</option>
          {LEVELS.map((lvl) => (
            <option key={lvl} value={lvl}>{t(`common:level${lvl}`)}</option>
          ))}
        </select>
        <select value={filters.status} onChange={(e) => setFilters({ ...filters, status: e.target.value })} aria-label={t('common:allStatuses')} className="ap-select input sm:w-auto">
          <option value="">{t('common:allStatuses')}</option>
          <option value="Active">{t('common:active')}</option>
          <option value="Inactive">{t('common:inactive')}</option>
        </select>
        {activeGroups.length > 0 && (
          <select value={filters.group} onChange={(e) => setFilters({ ...filters, group: e.target.value })} aria-label={t('allGroups')} className="ap-select input sm:w-auto">
            <option value="">{t('allGroups')}</option>
            <option value="none">{t('noGroup', { defaultValue: 'No group' })}</option>
            {activeGroups.map((g) => (
              <option key={g.id} value={g.id}>
                {g.name}
              </option>
            ))}
          </select>
        )}
        <select value={filters.websiteStatus} onChange={(e) => setFilters({ ...filters, websiteStatus: e.target.value })} aria-label={t('allWebsiteStatuses', { defaultValue: 'All website statuses' })} className="ap-select input sm:w-auto">
          <option value="">{t('allWebsiteStatuses', { defaultValue: 'All website statuses' })}</option>
          {Object.entries(WEBSITE_STATUS_META).map(([key, meta]) => (
            <option key={key} value={key}>{meta.emoji} {t(WS_LABEL_KEY[key] || key, { defaultValue: meta.label })}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="ap-state rounded-xl bg-white p-10 text-center text-sm text-ink/50 shadow-card">{t('loadingStudents')}</div>
      ) : visible.length === 0 ? (
        <div className="ap-state rounded-xl bg-white p-10 text-center shadow-card">
          <p className="font-display text-lg font-semibold text-ink">{t('noStudentsFound')}</p>
          <p className="mt-1 text-sm text-ink/50">{t('noStudentsHint')}</p>
        </div>
      ) : (
        <>
          {/* Desktop table */}
          <div className="ap-tablecard hidden overflow-hidden rounded-xl bg-white shadow-card md:block">
            <div className="ap-tablewrap overflow-x-auto">
              <table className="ap-table ap-students-table w-full min-w-[900px] text-left text-sm">
                <thead>
                  <tr className="border-b border-ink/10 bg-ink/[0.02]">
                    {columns.map((col) => (
                      <th
                        key={col.key}
                        onClick={() => handleHeaderSort(col.key)}
                        className="cursor-pointer select-none whitespace-nowrap px-4 py-3 font-semibold text-ink/70 hover:text-ink"
                      >
                        <span className="inline-flex items-center gap-1">
                          {col.label}
                          {sortKey === col.key ? (
                            sortDir === 'asc' ? <ChevronUp className="h-3 w-3 text-brand-500" /> : <ChevronDown className="h-3 w-3 text-brand-500" />
                          ) : (
                            <ArrowUpDown className="h-3 w-3 text-ink/25" />
                          )}
                        </span>
                      </th>
                    ))}
                    {isAdmin && <th className="px-4 py-3 text-right font-semibold text-ink/70">{t('colActions')}</th>}
                  </tr>
                </thead>
                <tbody>
                  {visible.map((s) => {
                    const eng = engagementById[s.id];
                    const group = groups.find((g) => g.id === s.group_id);
                    return (
                    <tr key={s.id} className="border-b border-ink/5 last:border-0 hover:bg-ink/[0.015]">
                      <td className="px-4 py-3 font-medium text-ink">{s.real_name}</td>
                      <td className="px-4 py-3 text-ink/70">{s.english_name || '—'}</td>
                      <td className="px-4 py-3"><LevelBadge level={s.level} /></td>
                      <td className="px-4 py-3 text-ink/70">{group?.name || '—'}</td>
                      <td className="px-4 py-3 text-ink/70">{s.phone || '—'}</td>
                      <td className="px-4 py-3 text-ink/70">{t('dayNumber', { day: s.payment_deadline })}</td>
                      <td className="px-4 py-3 text-ink/70">{formatUZS(s.monthly_fee)}</td>
                      <td className="px-4 py-3"><StatusBadge status={s.status} /></td>
                      <td className="px-4 py-3">
                        {s.telegram_chat_id ? (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-active">
                            <MessageCircle size={14} /> {t('telegramConnected')}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-ink/40">
                            <MessageCircleOff size={14} /> {t('telegramMissing')}
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3"><WebsiteStatusBadge status={eng?.websiteStatus} /></td>
                      <td className="px-4 py-3 text-ink/70">{formatDateTime(eng?.lastSignInAt) || t('common:never', { defaultValue: 'Never' })}</td>
                      <td className="px-4 py-3 text-ink/70">{formatDateTime(eng?.lastWebsiteActivity) || '—'}</td>
                      <td className="px-4 py-3 text-ink/70">{eng ? `${eng.lessonsCompleted}` : '—'}</td>
                      <td className="px-4 py-3 text-ink/70">{eng ? `${eng.lessonsAvailable}` : '—'}</td>
                      <td className="px-4 py-3 text-ink/70">{eng?.currentLessonLabel || '—'}</td>
                      {isAdmin && (
                        <td className="px-4 py-3">
                          <div className="ap-rowactions flex justify-end gap-2">
                            <button
                              onClick={() => setAchievementsStudent(s)}
                              title={t('viewAchievements', { defaultValue: 'View achievements' })}
                              aria-label={`${t('viewAchievements', { defaultValue: 'View achievements' })} — ${s.real_name}`}
                              className="ap-iconbtn rounded-md px-2 py-1 text-xs font-semibold text-ink/50 hover:bg-ink/5"
                            >
                              <Trophy size={15} />
                            </button>
                            <button
                              onClick={() => {
                                setEditingStudent(s);
                                setFormOpen(true);
                              }}
                              className="ap-rowbtn ap-rowbtn-accent rounded-md px-2 py-1 text-xs font-semibold text-brand-600 hover:bg-brand-50"
                            >
                              {t('common:edit')}
                            </button>
                            <button
                              onClick={() => setResettingStudent(s)}
                              title={t('resetPasswordTitle', { defaultValue: 'Reset password' })}
                              className="ap-rowbtn rounded-md px-2 py-1 text-xs font-semibold text-ink/50 hover:bg-ink/5"
                            >
                              {t('resetPasswordAction', { defaultValue: 'Reset password' })}
                            </button>
                            {!s.level && (
                              <button onClick={() => setTeacherAccessStudent(s)} className="ap-rowbtn rounded-md px-2 py-1 text-xs font-semibold text-ink/60 hover:bg-ink/5">
                                {t('teacherAccessBtn', { defaultValue: 'Teacher access' })}
                              </button>
                            )}
                            <button onClick={() => setDeletingStudent(s)} className="ap-rowbtn ap-rowbtn-danger rounded-md px-2 py-1 text-xs font-semibold text-inactive hover:bg-inactive/10">
                              {t('common:delete')}
                            </button>
                          </div>
                        </td>
                      )}
                    </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

                    {/* Mobile cards */}
          <div className="ap-mobile-list space-y-2 md:hidden">
            {visible.map((s) => {
              const eng = engagementById[s.id];
              const group = groups.find((g) => g.id === s.group_id);
              const meta = [
                group?.name,
                t('paysDay', { day: s.payment_deadline }),
                s.telegram_chat_id ? t('telegramConnected') : t('telegramMissing'),
                eng ? `${t('colLessonsCompleted', { defaultValue: 'Lessons Completed' })} ${eng.lessonsCompleted}/${eng.lessonsAvailable}` : null,
                eng?.currentLessonLabel ? `${t('colCurrentLesson', { defaultValue: 'Current Lesson' })}: ${eng.currentLessonLabel}` : null,
                s.phone,
                `${formatUZS(s.monthly_fee)}${t('perMonth')}`,
              ].filter(Boolean);
              return (
              <div key={s.id} className="ap-mobile-card rounded-xl bg-white p-3 shadow-card">
                <div className="ap-mcard-name">
                  <p className="font-semibold text-ink whitespace-normal break-words leading-snug">
                    {s.real_name}
                    {s.english_name && <span className="font-normal text-ink/45"> ({s.english_name})</span>}
                  </p>
                </div>
                <div className="mt-2 flex flex-wrap items-center gap-1.5">
                  <LevelBadge level={s.level} />
                  <StatusBadge status={s.status} />
                  {eng?.websiteStatus ? <WebsiteStatusBadge status={eng.websiteStatus} /> : null}
                </div>
                <div className="ap-mmeta mt-2">
                  {meta.map((item, idx) => <span key={idx}>{item}</span>)}
                </div>
                {isAdmin && (
                  <div className="ap-mcard-actions mt-3 flex items-center gap-1 border-t border-ink/[0.06] pt-2">
                    <button onClick={() => setAchievementsStudent(s)} className="ap-iconbtn inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md text-ink/55 active:bg-ink/5" aria-label={`${t('viewAchievements', { defaultValue: 'View achievements' })} — ${s.real_name}`} title={t('viewAchievements', { defaultValue: 'View achievements' })}>
                      <Trophy size={18} />
                    </button>
                    <button
                      onClick={() => {
                        setEditingStudent(s);
                        setFormOpen(true);
                      }}
                      className="ap-iconbtn ap-iconbtn-accent inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md text-brand-600 active:bg-brand-50"
                      aria-label={`${t('common:edit')} — ${s.real_name}`}
                      title={t('common:edit')}
                    >
                      <Pencil size={18} />
                    </button>
                    <button onClick={() => setResettingStudent(s)} className="ap-iconbtn inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md text-ink/55 active:bg-ink/5" aria-label={`${t('resetPasswordAction', { defaultValue: 'Reset password' })} — ${s.real_name}`} title={t('resetPasswordTitle', { defaultValue: 'Reset password' })}>
                      <KeyRound size={18} />
                    </button>
                    <button onClick={() => setDeletingStudent(s)} className="ap-iconbtn ap-iconbtn-danger ml-auto inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md text-inactive active:bg-inactive/10" aria-label={`${t('common:delete')} — ${s.real_name}`} title={t('common:delete')}>
                      <Trash2 size={18} />
                    </button>
                  </div>
                )}
              </div>
              );
            })}
          </div>
        </>
      )}

{formOpen && (
        <StudentForm
          student={editingStudent}
          groups={groups}
          onClose={() => {
            setFormOpen(false);
            setEditingStudent(null);
          }}
          onSave={handleSave}
        />
      )}

      {deletingStudent && (
        <ConfirmDialog
          title={t('deleteStudentTitle')}
          message={t('deleteStudentMessage', { name: deletingStudent.real_name })}
          confirmLabel={t('common:delete')}
          onConfirm={handleDelete}
          onCancel={() => setDeletingStudent(null)}
        />
      )}

      {resettingStudent && (
        <ConfirmDialog
          title={t('resetPasswordTitle', { defaultValue: 'Reset password' })}
          message={t('resetPasswordMessage', { name: resettingStudent.real_name, defaultValue: 'Set a new temporary password for {{name}}? They will need to change it after signing in.' })}
          confirmLabel={t('resetPasswordConfirm', { defaultValue: 'Reset' })}
          busy={resetBusy}
          onConfirm={handleResetConfirm}
          onCancel={() => { if (!resetBusy) setResettingStudent(null); }}
        />
      )}

      {resetResult && (
        <div className="ap-overlay ap-overlay-center fixed inset-0 z-30 flex items-center justify-center bg-ink/40 p-4">
          <div className="ap-modal ap-modal-sm w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
            <h2 className="font-display text-lg font-bold text-ink">
              {resetResult.error
                ? t('resetPasswordFailedTitle', { defaultValue: 'Reset failed' })
                : t('resetPasswordDoneTitle', { defaultValue: 'Temporary password' })}
            </h2>
            {resetResult.error ? (
              <p className="mt-2 text-sm text-ink/60">{resetResult.error}</p>
            ) : (
              <>
                <p className="mt-2 text-sm text-ink/60">
                  {t('resetPasswordDoneFor', { name: resetResult.name, defaultValue: 'New temporary password for {{name}}:' })}
                </p>
                <p className="mt-2 rounded-lg bg-ink/5 px-3 py-2 text-center font-mono text-base font-bold tracking-wide text-ink">
                  {resetResult.tempPassword}
                </p>
                <p className="mt-2 text-xs font-medium text-inactive">
                  {t('resetPasswordWarning', { defaultValue: 'Give it to the student securely. It is shown only once and will not be saved anywhere.' })}
                </p>
              </>
            )}
            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setResetResult(null)}
                className="ap-btn ap-btn-primary rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
              >
                {t('common:done', { defaultValue: 'Done' })}
              </button>
            </div>
          </div>
        </div>
      )}

      {achievementsStudent && (
        <StudentAchievementsModal student={achievementsStudent} onClose={() => setAchievementsStudent(null)} />
      )}
      {teacherAccessStudent && (
        <TeacherStudentAssignmentModal student={teacherAccessStudent} onClose={() => setTeacherAccessStudent(null)} />
      )}

      {importOpen && <ImportModal onClose={() => setImportOpen(false)} onImport={importStudents} />}
    </div>
  );
}
