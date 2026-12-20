// Exams.jsx
// Admin/teacher view: create, edit, delete exams, set a deadline, and
// enter scores. Students see their own assigned exams
// on the separate portal page src/pages/portal/MyExams.jsx (RLS-backed,
// not a filtered version of this page - same structural split the rest of
// the app already uses between admin/teacher pages and the student portal).

import { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Plus, FileCheck2, Pencil, Trash2, Download, CheckCircle2 } from 'lucide-react';
import { useAcademy } from '../../../lib/AcademyDataContext';
import { LevelBadge } from '../../../components/Badge';
import ConfirmDialog from '../../../components/ConfirmDialog';
import { getAttachmentUrl } from '../../../lib/db';
import { LEVELS } from '../../../lib/levels';
import ExamGradingRoster from '../components/ExamGradingRoster';
import ExamResultsView from '../components/ExamResultsView';
import { formatTashkentTime, tashkentDatePart } from '../components/ExamCountdown';

const EXAM_TYPES = ['Written', 'Oral'];

const EMPTY_FORM = {
  title: '',
  level: 'A',
  description: '',
  exam_date: new Date().toISOString().slice(0, 10),
  exam_time: '',
  deadline: '',
  max_score: 100,
  exam_type: 'Written',
  lesson_id: '',
};

export default function Exams() {
  const { t } = useTranslation(['exams', 'common']);
  const { students, exams, examScores, lessons, addExam, editExam, removeExam, setExamScoreForStudent, error } = useAcademy();
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [selectedExamId, setSelectedExamId] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [deletingExam, setDeletingExam] = useState(null);
  const [statusFilter, setStatusFilter] = useState('all');
  const [editingGrades, setEditingGrades] = useState(false);

  const sortedExams = useMemo(() => [...exams].sort((a, b) => new Date(b.exam_date) - new Date(a.exam_date)), [exams]);
  const selectedExam = sortedExams.find((e) => e.id === selectedExamId) || sortedExams[0] || null;

  // exam_date is a plain `date` column (no time-of-day), always compared as
  // local calendar days - same "compare local calendar days" pattern already
  // used in MyExams.jsx's isUpcoming, reused here for consistency instead of
  // inventing a second date-comparison method.
  const toLocalDay = (dateStr) => {
    if (!dateStr) return null;
    const [y, m, d] = dateStr.slice(0, 10).split('-').map(Number);
    if (!y || !m || !d) return null;
    return new Date(y, m - 1, d);
  };

  const isUpcoming = (exam) => {
    const examDay = toLocalDay(exam.exam_date);
    if (!examDay) return false;
    const today = new Date();
    const todayLocal = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    return examDay > todayLocal;
  };

  // "Eligible for this exam" used to mean "currently active student in the
  // exam's level" - but that includes students who joined the level long
  // after the exam happened and never actually took it, which permanently
  // stuck old exams on Active. A student only counts toward an exam if they
  // were already enrolled by the exam date (join_date <= exam_date); anyone
  // who joined later simply wasn't a participant and can't block closing.
  // This is the smallest existing signal available - exam_scores rows are
  // only created when a student submits or a score is saved (see
  // storageBridge.js's exam_scores upserts), so row-existence means
  // "graded/submitted", not "was expected to take it", and can't be used to
  // define the eligible/participant set.
  // Point-in-time eligibility, not current status: a student who was
  // enrolled and in-level when the exam happened stays a "participant" for
  // completion-tracking purposes even if they later become Inactive -
  // otherwise an inactive-but-ungraded participant silently drops out of
  // the eligible set and the exam reads as falsely Completed/Closed. Status
  // still gates whether that student *can act* on the exam now (RLS), just
  // not whether they counted as a historical participant.
  const eligibleStudentsFor = (exam) => {
    const examDay = toLocalDay(exam.exam_date);
    return students.filter((s) => {
      if (examScores.some((sc) => sc.exam_id === exam.id && sc.student_id === s.id)) return true;
      if (exam.level && s.level !== exam.level) return false;
      if (examDay) {
        const joinDay = toLocalDay(s.join_date);
        if (joinDay && joinDay > examDay) return false;
      }
      return true;
    });
  };

  // An exam is Completed/Closed once every actual participant (see
  // eligibleStudentsFor above) has a score - not a stored status field,
  // purely derived from exam_scores so no schema/migration is needed. A
  // level with zero eligible students never counts as "closed"
  // (vacuously-true would mark it closed the instant it's created).
  //
  // Only a currently-Active eligible student can block closure. A student
  // who has since gone Inactive still belongs in the historical roster
  // (eligibleStudentsFor), but there is no one left to grade them - nobody
  // can submit a score on a withdrawn student's behalf - so requiring their
  // score too would leave the exam stuck Active forever (confirmed live:
  // exams #6, #24, #35 each had a since-inactive eligible student with no
  // score, permanently blocking closure).
  const isExamGraded = (exam, s) => examScores.some((sc) => sc.exam_id === exam.id && sc.student_id === s.id && sc.score != null);

  const isExamClosed = (exam) => {
    const eligible = eligibleStudentsFor(exam);
    if (eligible.length === 0) return false;
    return eligible.every((s) => s.status !== 'Active' || isExamGraded(exam, s));
  };

  const gradedProgressOf = (exam) => {
    const eligible = eligibleStudentsFor(exam);
    const graded = eligible.filter((s) => isExamGraded(exam, s));
    return { graded: graded.length, total: eligible.length };
  };

  const upcomingExams = useMemo(() => sortedExams.filter((e) => isUpcoming(e)), [sortedExams]);
  const activeExams = useMemo(() => sortedExams.filter((e) => !isUpcoming(e) && !isExamClosed(e)), [sortedExams, students, examScores]);
  const closedExams = useMemo(() => sortedExams.filter((e) => !isUpcoming(e) && isExamClosed(e)), [sortedExams, students, examScores]);
  const selectedExamClosed = selectedExam ? isExamClosed(selectedExam) : false;
  const selectedExamUpcoming = selectedExam ? isUpcoming(selectedExam) : false;

  const sortedLessons = useMemo(
    () =>
      [...lessons].sort((a, b) => {
        const an = a.curriculum_lessons?.lesson_number;
        const bn = b.curriculum_lessons?.lesson_number;
        if (an != null && bn != null) return an - bn;
        if (an != null) return -1;
        if (bn != null) return 1;
        return new Date(b.created_at) - new Date(a.created_at);
      }),
    [lessons]
  );
  const lessonOf = (lessonId) => (lessonId ? lessons.find((l) => l.id === lessonId) : null);
  const studentCountOf = (exam) => students.filter((s) => s.status === 'Active' && (!exam.level || s.level === exam.level)).length;

  const activeStudents = useMemo(
    () =>
      [...students]
        .filter((s) => s.status === 'Active' && (!selectedExam?.level || s.level === selectedExam.level))
        .sort((a, b) => a.real_name.localeCompare(b.real_name)),
    [students, selectedExam]
  );

  const answerOf = (studentId) => examScores.find((s) => s.exam_id === selectedExam?.id && s.student_id === studentId) || {};

  // Selecting a different exam always starts back on the read-only results
  // view for a closed exam - "Edit grades" is a per-visit explicit choice,
  // not a state that should carry over from whichever exam was open before.
  // The status filter also resets per-exam: an active exam defaults to
  // showing outstanding (not-yet-graded) students first, while a closed exam
  // defaults to "all" since it's read-only anyway - neither should carry
  // over the previous exam's filter selection.
  const selectExam = (id) => {
    setSelectedExamId(id);
    setEditingGrades(false);
    const exam = sortedExams.find((e) => e.id === id);
    setStatusFilter(exam && isExamClosed(exam) ? 'all' : 'notGraded');
  };

  // Completed exams should list only actual participants (see
  // eligibleStudentsFor above), not the full current roster - a student who
  // joined after the exam date has no score/file for a legitimate reason
  // (they weren't there) and must not be shown as an outstanding
  // "not submitted"/"not graded" case in the read-only results view. Active
  // exams keep showing the full current roster (activeStudents) so grading
  // behavior (ExamGradingRoster) is unaffected.
  //
  // Active-roster visibility rule: the Exam section never shows inactive
  // students anywhere - not in rosters, result views, counts or filters.
  // Their exam_scores rows are untouched (never deleted), so reactivating
  // a student makes them reappear automatically with history intact.
  // Score-follows-student rule: exam records belong to the student
  // (exam_scores is keyed by exam_id + student_id, no group involved), so
  // an active student graded under one level stays visible - with that same
  // score - on the exam even after moving to another level. No records are
  // copied or recreated on group change; the current group only decides
  // where the student is listed.
  const closedExamStudentsBase = useMemo(() => {
    if (!selectedExam) return activeStudents;
    if (isExamClosed(selectedExam)) {
      return eligibleStudentsFor(selectedExam).filter((s) => s.status === 'Active');
    }
    const scoredIds = new Set();
    for (const sc of examScores) {
      if (sc.exam_id === selectedExam.id) scoredIds.add(sc.student_id);
    }
    if (scoredIds.size === 0) return activeStudents;
    const merged = new Map(activeStudents.map((s) => [s.id, s]));
    for (const s of students) {
      if (s.status === 'Active' && scoredIds.has(s.id) && !merged.has(s.id)) merged.set(s.id, s);
    }
    return [...merged.values()].sort((a, b) => a.real_name.localeCompare(b.real_name));
  }, [selectedExam, activeStudents, students, examScores]);

  const filteredStudents = useMemo(
    () =>
      closedExamStudentsBase.filter((s) => {
        const answer = answerOf(s.id);
        const submitted = !!answer.answer_file_url;
        const graded = answer.score != null;
        if (statusFilter === 'submitted') return submitted;
        if (statusFilter === 'notSubmitted') return !submitted;
        if (statusFilter === 'graded') return graded;
        if (statusFilter === 'notGraded') return !graded;
        return true;
      }),
    [closedExamStudentsBase, examScores, selectedExam, statusFilter]
  );

  const resetForm = () => {
    setForm(EMPTY_FORM);
    setFormOpen(false);
    setEditingId(null);
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    setSaving(true);
    try {
      const basePayload = {
        title: form.title,
        level: form.level || null,
        description: form.description || null,
        exam_date: form.exam_date,
        // Asia/Tashkent is UTC+5 year-round (no DST), so a fixed offset is
        // exact here - no Date-timezone arithmetic involved.
        starts_at: form.exam_time ? `${form.exam_date}T${form.exam_time}:00+05:00` : null,
        deadline: form.deadline || null,
        max_score: Number(form.max_score) || 100,
        exam_type: form.exam_type || 'Written',
        lesson_id: form.lesson_id || null,
      };

      if (editingId) {
        await editExam(editingId, basePayload);
      } else {
        const record = await addExam(basePayload);
        setSelectedExamId(record.id);
      }
      resetForm();
    } finally {
      setSaving(false);
    }
  };

  const startEdit = (exam) => {
    setEditingId(exam.id);
    setForm({
      title: exam.title,
      level: exam.level || 'A',
      description: exam.description || '',
      exam_date: exam.starts_at ? tashkentDatePart(exam.starts_at) || exam.exam_date : exam.exam_date,
      exam_time: exam.starts_at ? formatTashkentTime(exam.starts_at) : '',
      deadline: exam.deadline ? exam.deadline.slice(0, 10) : '',
      max_score: exam.max_score,
      exam_type: exam.exam_type || 'Written',
      lesson_id: exam.lesson_id || '',
    });
    setFormOpen(true);
  };

  const handleDelete = async () => {
    await removeExam(deletingExam.id);
    if (selectedExamId === deletingExam.id) setSelectedExamId(null);
    setDeletingExam(null);
  };

  const handleOpenFile = async (path) => {
    const url = await getAttachmentUrl(path);
    if (url) window.open(url, '_blank', 'noopener');
  };

  // Same row markup for all three sections - only the exam list and the
  // trailing status column differ (Upcoming shows nothing extra, Active
  // shows a live graded/total progress count, Completed shows the
  // "Completed" pill), so no section gains visual weight it didn't have
  // before this change.
  const renderExamsTable = (list, heading, section = 'active') => {
    if (list.length === 0) return null;
    return (
      <div className="ap-pagehead mb-4">
        <h2 className="mb-2 text-sm font-bold uppercase tracking-wide text-ink/50">{heading}</h2>
        <div className="space-y-2 md:hidden">
          {list.map((e) => {
            const progress = section === 'active' ? gradedProgressOf(e) : null;
            return (
              <div key={e.id} role="button" tabIndex={0} onClick={() => selectExam(e.id)} onKeyDown={(ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); selectExam(e.id); } }} className={`rounded-xl bg-white p-3 shadow-card border ${selectedExam?.id === e.id ? 'border-brand-300 ring-1 ring-brand-200' : 'border-transparent'}`}>
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-semibold text-ink break-words">{e.title}</span>
                      {e.level && <LevelBadge level={e.level} />}
                      {section === 'upcoming' && <span className="inline-flex items-center rounded-full bg-brand-100 px-2 py-0.5 text-[10px] font-bold text-brand-700">{t('upcomingBadge')}</span>}
                      {section === 'completed' && <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2 py-0.5 text-[10px] font-bold text-brand-600"><CheckCircle2 size={11} /> {t('completedBadge')}</span>}
                    </div>
                    <div className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1 text-xs text-ink/65">
                      <p><span className="text-ink/40">{t('colType')}:</span> {t(`examType.${e.exam_type || 'Written'}`)}</p>
                      <p><span className="text-ink/40">{t('colDate')}:</span> {e.exam_date}{e.starts_at ? ` ${formatTashkentTime(e.starts_at)}` : ''}</p>
                      <p className="col-span-2 break-words"><span className="text-ink/40">{t('colLesson')}:</span> {lessonOf(e.lesson_id)?.topic || '�?"'}</p>
                      <p><span className="text-ink/40">{t('colStudentCount')}:</span> {studentCountOf(e)}</p>
                      {section === 'active' && <p><span className="text-ink/40">{t('colProgress')}:</span> {progress.total === 0 ? '�?"' : `${progress.graded}/${progress.total}`}</p>}
                    </div>
                  </div>
                  <div className="flex flex-shrink-0 items-center gap-1">
                    <button onClick={(ev) => { ev.stopPropagation(); startEdit(e); }} className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-brand-600 hover:bg-brand-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600" aria-label={t('editExamAria')}><Pencil size={16} /></button>
                    <button onClick={(ev) => { ev.stopPropagation(); setDeletingExam(e); }} className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-red-600 hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600" aria-label={t('deleteExamAria')}><Trash2 size={16} /></button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="hidden md:block overflow-x-auto rounded-xl bg-white shadow-card">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-ink/10 text-xs font-semibold uppercase tracking-wide text-ink/40">
                <th className="px-3 py-2">{t('colTitle')}</th>
                <th className="px-3 py-2">{t('colType')}</th>
                <th className="px-3 py-2">{t('colLesson')}</th>
                <th className="px-3 py-2">{t('colDate')}</th>
                <th className="px-3 py-2">{t('colStudentCount')}</th>
                {section === 'active' && <th className="px-3 py-2">{t('colProgress')}</th>}
                <th className="px-3 py-2" />
              </tr>
            </thead>
            <tbody>
              {list.map((e) => {
                const progress = section === 'active' ? gradedProgressOf(e) : null;
                return (
                <tr key={e.id} onClick={() => selectExam(e.id)} onKeyDown={(ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); selectExam(e.id); } }} tabIndex={0} className={`cursor-pointer border-b border-ink/5 last:border-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-600 ${selectedExam?.id === e.id ? 'bg-brand-50' : 'hover:bg-ink/5'}`}>
                  <td className="px-3 py-2">
                    <div className="flex items-center gap-2">
                      <FileCheck2 size={15} className="flex-shrink-0 text-brand-500" />
                      <span className="font-semibold text-ink">{e.title}</span>
                      {e.level && <LevelBadge level={e.level} />}
                      {section === 'upcoming' && <span className="flex items-center gap-1 rounded-full bg-brand-100 px-2 py-0.5 text-[10px] font-bold text-brand-700">{t('upcomingBadge')}</span>}
                      {section === 'completed' && <span className="flex items-center gap-1 rounded-full bg-brand-50 px-2 py-0.5 text-[10px] font-bold text-brand-600"><CheckCircle2 size={11} /> {t('completedBadge')}</span>}
                    </div>
                  </td>
                  <td className="px-3 py-2 text-ink/70">{t(`examType.${e.exam_type || 'Written'}`)}</td>
                  <td className="px-3 py-2 text-ink/70">{lessonOf(e.lesson_id)?.topic || '�?"'}</td>
                  <td className="px-3 py-2 text-ink/70">{e.exam_date}{e.starts_at ? ` ${formatTashkentTime(e.starts_at)}` : ''}</td>
                  <td className="px-3 py-2 text-ink/70">{studentCountOf(e)}</td>
                  {section === 'active' && <td className="px-3 py-2 text-ink/70">{progress.total === 0 ? '�?"' : `${progress.graded}/${progress.total}`}</td>}
                  <td className="px-3 py-2">
                    <div className="flex items-center justify-end gap-3">
                      <button onClick={(ev) => { ev.stopPropagation(); startEdit(e); }} className="rounded-lg p-2 text-brand-600 hover:bg-brand-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-1" aria-label={t('editExamAria')}><Pencil size={14} /></button>
                      <button onClick={(ev) => { ev.stopPropagation(); setDeletingExam(e); }} className="rounded-lg p-2 text-red-600 hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-1" aria-label={t('deleteExamAria')}><Trash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              );})}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  return (
    <div className="ap-exams">
      <header className="ap-pagehead mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="font-display text-2xl font-bold text-ink">{t('title')}</h1>
          <p className="mt-1 text-sm text-ink/50">{t('subtitle')}</p>
        </div>
        <button
          onClick={() => (formOpen ? resetForm() : setFormOpen(true))}
          className="ap-btn ap-btn-primary flex items-center gap-1.5 rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
        >
          <Plus size={16} /> {t('newExam')}
        </button>
      </header>

      {error && <div className="mb-4 rounded-lg border border-inactive/30 bg-inactive/5 px-4 py-3 text-sm text-inactive">{error}</div>}

      {formOpen && (
        <form onSubmit={handleCreate} className="mb-4 grid gap-3 rounded-xl bg-white p-4 shadow-card sm:grid-cols-2">
          <input
            required
            placeholder={t('titlePlaceholder')}
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="input sm:col-span-2"
          />
          <textarea
            placeholder={t('descriptionPlaceholder')}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            rows={3}
            className="input sm:col-span-2"
          />
          <select value={form.level} onChange={(e) => setForm({ ...form, level: e.target.value })} className="input">
            {LEVELS.map((lvl) => (
              <option key={lvl} value={lvl}>{t(`common:level${lvl}`)}</option>
            ))}
          </select>
          <select value={form.exam_type} onChange={(e) => setForm({ ...form, exam_type: e.target.value })} className="input">
            {EXAM_TYPES.map((type) => (
              <option key={type} value={type}>
                {t(`examType.${type}`)}
              </option>
            ))}
          </select>
          <input
            type="number"
            min="1"
            placeholder={t('maxScorePlaceholder')}
            value={form.max_score}
            onChange={(e) => setForm({ ...form, max_score: e.target.value })}
            className="input"
          />
          <select value={form.lesson_id} onChange={(e) => setForm({ ...form, lesson_id: e.target.value })} className="input">
            <option value="">{t('noLinkedLesson')}</option>
            {sortedLessons.map((l) => (
              <option key={l.id} value={l.id}>
                {l.topic} · {new Date(l.scheduled_at).toLocaleDateString()}
              </option>
            ))}
          </select>
          <div>
            <label className="mb-1 block text-xs font-semibold text-ink/50">{t('examDateLabel')}</label>
            <input
              required
              type="date"
              value={form.exam_date}
              onChange={(e) => setForm({ ...form, exam_date: e.target.value })}
              className="input"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-ink/50">{t('examTimeLabel')}</label>
            <input
              type="time"
              value={form.exam_time}
              onChange={(e) => setForm({ ...form, exam_time: e.target.value })}
              className="input"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-ink/50">{t('deadlineLabel')}</label>
            <input
              type="date"
              value={form.deadline}
              onChange={(e) => setForm({ ...form, deadline: e.target.value })}
              className="input"
            />
          </div>
          <div className="flex gap-2 sm:col-span-2">
            <button
              type="submit"
              disabled={saving}
              className="flex-1 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-700 disabled:opacity-60"
            >
              {saving ? t('common:saving') : editingId ? t('common:saveChanges') : t('addExam')}
            </button>
            {editingId && (
              <button type="button" onClick={resetForm} className="rounded-lg border border-ink/15 px-4 py-2.5 text-sm font-semibold text-ink/60">
                {t('common:cancel')}
              </button>
            )}
          </div>
        </form>
      )}

      {sortedExams.length === 0 ? (
        <div className="rounded-xl bg-white p-10 text-center shadow-card">
          <p className="font-display text-lg font-semibold text-ink">{t('noExamsYet')}</p>
        </div>
      ) : (
        <>
          {renderExamsTable(upcomingExams, t('sectionUpcoming'), 'upcoming')}
          {renderExamsTable(activeExams, t('sectionActive'), 'active')}
          {renderExamsTable(closedExams, t('sectionCompleted'), 'completed')}
        </>
      )}

      {selectedExam && !selectedExamUpcoming && (
        <>
          <div className="mb-2 mt-6 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-bold uppercase tracking-wide text-ink/50">
              {t('scoresFor', { title: selectedExam.title, max: selectedExam.max_score })}
            </h2>
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-lg border border-ink/10 px-2 py-1.5 text-xs"
              >
                <option value="all">{t('filterAll')}</option>
                <option value="submitted">{t('filterSubmitted')}</option>
                <option value="notSubmitted">{t('filterNotSubmitted')}</option>
                <option value="graded">{t('filterGraded')}</option>
                <option value="notGraded">{t('filterNotGraded')}</option>
              </select>
              {selectedExam.file_url && (
                <button
                  onClick={() => handleOpenFile(selectedExam.file_url)}
                  className="flex items-center gap-1.5 rounded-lg border border-brand-500 px-3 py-1.5 text-xs font-semibold text-brand-600 hover:bg-brand-50"
                >
                  <Download size={13} /> {selectedExam.file_name || t('examFileDefault')}
                </button>
              )}
              {selectedExamClosed && !editingGrades && (
                <button
                  onClick={() => setEditingGrades(true)}
                  className="ap-btn ap-btn-primary flex items-center gap-1.5 rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-card hover:bg-brand-700"
                >
                  <Pencil size={15} /> {t('editGrades')}
                </button>
              )}
            </div>
          </div>
          {selectedExamClosed && !editingGrades ? (
            <ExamResultsView
              examMaxScore={selectedExam.max_score}
              students={filteredStudents}
              allStudents={closedExamStudentsBase}
              answerOf={answerOf}
              onOpenFile={handleOpenFile}
              t={t}
            />
          ) : filteredStudents.length === 0 ? (
            <div className="rounded-xl bg-white p-8 text-center shadow-card">
              <p className="text-sm font-semibold text-ink/60">
                {activeStudents.length === 0 ? t('noStudentsForLevel') : t('noOutstandingStudents')}
              </p>
            </div>
          ) : (
            <ExamGradingRoster
              examMaxScore={selectedExam.max_score}
              students={filteredStudents}
              answerOf={answerOf}
              onOpenFile={handleOpenFile}
              onSetScore={(studentId, score, feedback) => setExamScoreForStudent(selectedExam.id, studentId, score, feedback)}
              t={t}
            />
          )}
        </>
      )}

      {deletingExam && (
        <ConfirmDialog
          title={t('deleteExamTitle')}
          message={t('deleteExamMessage', { title: deletingExam.title })}
          confirmLabel={t('common:delete')}
          onConfirm={handleDelete}
          onCancel={() => setDeletingExam(null)}
        />
      )}
    </div>
  );
}
