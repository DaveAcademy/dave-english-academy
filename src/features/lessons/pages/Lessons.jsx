// Lessons.jsx

import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Pencil, Trash2, MessageSquare, MessageSquareOff, Download, Clock, ChevronDown } from 'lucide-react';
import { useAcademy } from '../../../lib/AcademyDataContext';
import { LevelBadge } from '../../../components/Badge';
import { getAttachmentUrl } from '../../../lib/db';
import { LEVELS, levelToken } from '../../../lib/levels';

const EMPTY_FORM = { topic: '', group_name: '', level: 'A', discussion_enabled: false };

export default function Lessons() {
  const { lessons, curriculumLessons, curriculumProgress, addLesson, editLesson, removeLesson, advanceCurriculumProgress, error } = useAcademy();
  const [progressDrafts, setProgressDrafts] = useState({});
  const [progressSaving, setProgressSaving] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [selectedLessonId, setSelectedLessonId] = useState(null);
  const [search, setSearch] = useState('');
  const [scopeFilter, setScopeFilter] = useState('all'); // all | curriculum | legacy
  const [progressOpen, setProgressOpen] = useState(false);

  // Permanent curriculum order: every curriculum_lessons row (ascending by
  // lesson_number) becomes one row here - either the real lesson attached to
  // it, or a "coming soon" placeholder if no lessons row exists yet for it.
  // Review/test/activity/final_exam curriculum entries are teacher-triggered
  // events, not planned teaching slots, so they never render as placeholders
  // (matches the "reviews/exams are not curriculum lessons" rule). Legacy
  // lessons (no curriculum_lesson_id) have no fixed position, so they're
  // appended after the curriculum, newest first - this ordering must never
  // depend on lessons.id/created_at/upload date for the curriculum rows
  // themselves.
  const orderedRows = useMemo(() => {
    const byCurriculumId = new Map();
    const legacy = [];
    for (const l of lessons) {
      if (l.curriculum_lesson_id != null) byCurriculumId.set(l.curriculum_lesson_id, l);
      else legacy.push(l);
    }
    const curriculumRows = curriculumLessons
      .filter((cl) => byCurriculumId.has(cl.id) || cl.lesson_type === 'normal')
      .map((cl) => {
        const lesson = byCurriculumId.get(cl.id);
        return lesson
          ? { kind: 'lesson', key: `lesson-${lesson.id}`, lesson, curriculum: cl }
          : { kind: 'placeholder', key: `placeholder-${cl.id}`, curriculum: cl };
      });
    const legacyRows = [...legacy]
      .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
      .map((l) => ({ kind: 'lesson', key: `lesson-${l.id}`, lesson: l, curriculum: null }));
    return [...curriculumRows, ...legacyRows];
  }, [lessons, curriculumLessons]);

  const filteredRows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return orderedRows.filter((row) => {
      const isCurriculum = !!row.curriculum;
      if (scopeFilter === 'curriculum' && !isCurriculum) return false;
      if (scopeFilter === 'legacy' && isCurriculum) return false;
      if (!q) return true;
      const lessonNumber = row.curriculum?.lesson_number;
      const title = row.kind === 'placeholder' ? row.curriculum.title : row.lesson.topic;
      return (
        title?.toLowerCase().includes(q) ||
        row.curriculum?.title?.toLowerCase().includes(q) ||
        (lessonNumber != null && String(lessonNumber) === q)
      );
    });
  }, [orderedRows, search, scopeFilter]);

  // Preserves whatever order filteredRows already has (curriculum order) -
  // does not re-sort by id/created_at.
  const sortedLessons = useMemo(() => filteredRows.filter((row) => row.kind === 'lesson').map((row) => row.lesson), [filteredRows]);
  const selectedLesson = sortedLessons.find((l) => l.id === selectedLessonId) || sortedLessons[0] || null;

  const resetForm = () => {
    setForm(EMPTY_FORM);
    setFormOpen(false);
    setEditingId(null);
  };

  const startEdit = (lesson) => {
    setEditingId(lesson.id);
    setForm({
      topic: lesson.topic,
      group_name: lesson.group_name || '',
      level: lesson.level || 'A',
      discussion_enabled: !!lesson.discussion_enabled,
    });
    setFormOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.topic.trim()) return;
    setSaving(true);
    try {
      const basePayload = {
        topic: form.topic,
        group_name: form.group_name || null,
        level: form.level || null,
        discussion_enabled: form.discussion_enabled,
      };

      if (editingId) {
        // scheduled_at is intentionally left out of the edit payload - it's
        // no longer surfaced in this UI, and existing values (real or
        // otherwise) are left exactly as they are.
        await editLesson(editingId, basePayload);
      } else {
        // lessons.scheduled_at is still a NOT NULL column (see 0005) and
        // this task deliberately avoids a migration to relax that, so
        // creation still has to supply a value - it's just no longer
        // something the admin/teacher sets. Filled with "now" and never
        // shown or treated as meaningful; sorting/display everywhere else
        // in this feature uses created_at instead, exactly because this
        // value is filler.
        const record = await addLesson({ ...basePayload, scheduled_at: new Date().toISOString() });
        setSelectedLessonId(record.id);
      }
      resetForm();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    await removeLesson(id);
    if (selectedLessonId === id) setSelectedLessonId(null);
    if (editingId === id) resetForm();
  };

  const handleOpenPdf = async (path) => {
    const url = await getAttachmentUrl(path);
    if (url) window.open(url, '_blank', 'noopener');
  };

  const progressDraftFor = (level) => {
    const current = curriculumProgress.find((p) => p.level === level)?.current_lesson_number ?? 0;
    return progressDrafts[level] ?? String(current);
  };
  const handleProgressSave = async (level) => {
    const n = Number(progressDraftFor(level));
    if (!Number.isInteger(n) || n < 0) return;
    setProgressSaving(level);
    try {
      await advanceCurriculumProgress(level, n);
      setProgressDrafts((prev) => ({ ...prev, [level]: undefined }));
    } finally {
      setProgressSaving(null);
    }
  };

  return (
    <div>
      <header className="ap-pagehead mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="font-display text-2xl font-bold text-ink">Lessons</h1>
          <p className="mt-1 text-sm text-ink/50">Create and manage lessons.</p>
        </div>
        <button
          onClick={() => (formOpen ? resetForm() : setFormOpen(true))}
          className="ap-btn ap-btn-primary flex items-center gap-1.5 rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
        >
          <Plus size={16} /> Add lesson
        </button>
      </header>

      <div className="mb-3 rounded-xl bg-white shadow-card">
        <button
          type="button"
          onClick={() => setProgressOpen((v) => !v)}
          className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left md:hidden"
          aria-expanded={progressOpen}
          aria-controls="lesson-progress-editor"
        >
          <div>
            <p className="text-sm font-semibold text-ink">Level progress</p>
            <p className="text-xs text-ink/45">Set current lesson per level</p>
          </div>
          <ChevronDown size={18} className={`text-ink/45 transition-transform ${progressOpen ? 'rotate-180' : ''}`} />
        </button>
        <div id="lesson-progress-editor" className={`${progressOpen ? 'grid' : 'hidden'} gap-3 border-t border-ink/[0.06] p-4 md:grid md:border-t-0 lg:grid-cols-3`}>
          {LEVELS.map((level) => (
            <div key={level} className="flex flex-wrap items-center gap-2">
              <LevelBadge level={level} />
              <span className="text-xs text-ink/50">is on lesson</span>
              <input
                type="number"
                min="0"
                value={progressDraftFor(level)}
                onChange={(e) => setProgressDrafts((prev) => ({ ...prev, [level]: e.target.value }))}
                className="input w-20 px-2 py-2 text-sm min-h-[44px]"
              />
              <button
                onClick={() => handleProgressSave(level)}
                disabled={progressSaving === level}
                className="ap-btn ap-btn-primary rounded-lg bg-brand-600 px-3 py-2 text-xs font-semibold text-white hover:bg-brand-700 disabled:opacity-60 min-h-[44px]"
              >
                {progressSaving === level ? 'Saving...' : 'Update'}
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by lesson number or title..."
          className="ap-input input w-full sm:max-w-xs min-h-[44px]"
        />
        <div className="ap-seg flex overflow-hidden rounded-lg border border-ink/15 text-xs font-semibold w-full sm:w-auto">
          {[
            ['all', 'All'],
            ['curriculum', 'Shared Curriculum'],
            ['legacy', 'Legacy'],
          ].map(([value, label]) => (
            <button
              key={value}
              onClick={() => setScopeFilter(value)}
              className={`min-h-[44px] flex-1 sm:flex-none px-3 py-2 ${scopeFilter === value ? 'bg-brand-600 text-white' : 'bg-white text-ink/60 hover:bg-ink/5'}`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {error && <div className="mb-4 rounded-lg border border-inactive/30 bg-inactive/5 px-4 py-3 text-sm text-inactive">{error}</div>}

      {formOpen && (
        <form onSubmit={handleSubmit} className="mb-4 grid gap-3 rounded-xl bg-white p-4 shadow-card sm:grid-cols-2">
          <input
            required
            placeholder="Topic"
            value={form.topic}
            onChange={(e) => setForm({ ...form, topic: e.target.value })}
            className="input sm:col-span-2"
          />
          <input
            placeholder="Group (optional)"
            value={form.group_name}
            onChange={(e) => setForm({ ...form, group_name: e.target.value })}
            className="input"
          />
          <select value={form.level} onChange={(e) => setForm({ ...form, level: e.target.value })} className="input">
            {LEVELS.map((lvl) => (
              <option key={lvl} value={lvl}>Level {levelToken(lvl)}</option>
            ))}
          </select>
          <label className="flex items-center gap-2 text-sm text-ink/70 sm:col-span-2">
            <input
              type="checkbox"
              checked={form.discussion_enabled}
              onChange={(e) => setForm({ ...form, discussion_enabled: e.target.checked })}
              className="h-4 w-4 rounded border-ink/20"
            />
            Allow students to discuss this lesson in Messages
          </label>

          <div className="flex gap-2 sm:col-span-2">
            <button
              type="submit"
              disabled={saving}
              className="flex-1 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-700 disabled:opacity-60"
            >
              {saving ? 'Saving...' : editingId ? 'Save changes' : 'Add lesson'}
            </button>
            {editingId && (
              <button type="button" onClick={resetForm} className="rounded-lg border border-ink/15 px-4 py-2.5 text-sm font-semibold text-ink/60">
                Cancel
              </button>
            )}
          </div>
        </form>
      )}

      {filteredRows.length === 0 ? (
        <div className="rounded-xl bg-white p-10 text-center shadow-card">
          <p className="font-display text-lg font-semibold text-ink">No lessons yet</p>
        </div>
      ) : (
        <div className="mb-4 space-y-2">
          {filteredRows.map((row) => {
            if (row.kind === 'placeholder') {
                const cl = row.curriculum;
                return (
                  <div key={row.key} className="flex items-center gap-2 rounded-xl border border-dashed border-ink/15 bg-white/60 px-3 py-2">
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-ink/45">
                        <span className="opacity-70">#{cl.lesson_number} </span>{cl.title}
                      </p>
                      <span className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-semibold text-ink/35"><Clock size={10} /> Coming Soon</span>
                    </div>
                    <button
                      onClick={() => {
                        setForm({ ...EMPTY_FORM, topic: cl.title });
                        setFormOpen(true);
                      }}
                      className="ap-iconbtn inline-flex min-h-[44px] min-w-[44px] flex-shrink-0 items-center justify-center rounded-md text-ink/40 hover:bg-ink/5"
                      aria-label="Create this lesson"
                      title="Create this lesson"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                );
              }
              const l = row.lesson;
              return (
              <div
                key={row.key}
                className={`rounded-xl px-3 py-2.5 shadow-card sm:p-4 ${selectedLesson?.id === l.id ? 'bg-brand-600 text-white' : 'bg-white text-ink'}`}
              >
                <div className="flex items-start gap-2 sm:items-center">
                  <Link to={`/lessons/${l.id}`} className="min-w-0 flex-1" title="Open Lesson Hub">
                    <p className="text-sm font-semibold leading-snug hover:underline sm:text-base">
                      {l.curriculum_lessons && <span className="opacity-70">#{l.curriculum_lessons.lesson_number} </span>}
                      {l.topic}
                    </p>
                    <div className="mt-1 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[11px] sm:text-xs opacity-80">
                      {l.curriculum_lessons ? (
                        <span className="inline-flex items-center rounded-full bg-brand-500/15 px-1.5 py-0.5 font-semibold">Shared</span>
                      ) : (
                        <span className="inline-flex items-center rounded-full bg-ink/10 px-1.5 py-0.5 font-semibold">Legacy</span>
                      )}
                      {l.group_name && <span className="max-w-[140px] truncate sm:max-w-none">{l.group_name}</span>}
                      {l.level && <LevelBadge level={l.level} />}
                      {l.discussion_enabled && <span className="inline-flex items-center rounded-full bg-active/15 px-1.5 py-0.5 font-semibold">Discussion</span>}
                      {l.pdf_path ? (
                        <span className="inline-flex items-center rounded-full bg-active/15 px-1.5 py-0.5 font-semibold">PDF</span>
                      ) : (
                        <span className="inline-flex items-center rounded-full bg-inactive/15 px-1.5 py-0.5 font-semibold">No PDF</span>
                      )}
                      <span className="inline-flex items-center rounded-full bg-ink/10 px-1.5 py-0.5 font-semibold">{l.vocabulary_count} words</span>
                    </div>
                  </Link>
                  <div className="flex flex-shrink-0 items-center gap-0.5 self-start">  {l.pdf_path && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOpenPdf(l.pdf_path);
                    }}
                    className={`ap-iconbtn inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md p-2 ${selectedLesson?.id === l.id ? 'text-white/80 hover:bg-white/10' : 'text-ink/40 hover:bg-ink/5'}`}
                    aria-label="Open PDF"
                    title="Open PDF"
                  >
                    <Download size={15} />
                  </button>
                )}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    startEdit(l);
                  }}
                  className={`ap-iconbtn inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md p-2 ${selectedLesson?.id === l.id ? 'text-white/80 hover:bg-white/10' : 'text-ink/40 hover:bg-ink/5'}`}
                  aria-label="Edit lesson"
                  title="Edit lesson"
                >
                  <Pencil size={15} />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    editLesson(l.id, { discussion_enabled: !l.discussion_enabled });
                  }}
                  className={`ap-iconbtn inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md p-2 ${selectedLesson?.id === l.id ? 'text-white/80 hover:bg-white/10' : 'text-ink/40 hover:bg-ink/5'}`}
                  aria-label={l.discussion_enabled ? 'Disable discussion' : 'Enable discussion'}
                  title={l.discussion_enabled ? 'Disable student discussion' : 'Enable student discussion'}
                >
                  {l.discussion_enabled ? <MessageSquareOff size={15} /> : <MessageSquare size={15} />}
                </button>
                <Link
                  to={`/chat?type=lesson&id=${l.id}`}
                  onClick={(e) => e.stopPropagation()}
                  className={`ap-iconbtn inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md p-2 ${selectedLesson?.id === l.id ? 'text-white/80 hover:bg-white/10' : 'text-ink/40 hover:bg-ink/5'}`}
                  aria-label="Open discussion"
                >
                  <MessageSquare size={15} />
                </Link>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(l.id);
                  }}
                  className={`ap-iconbtn inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md p-2 ${selectedLesson?.id === l.id ? 'text-white/80 hover:bg-white/10' : 'text-inactive hover:bg-inactive/10'}`}
                >
                  <Trash2 size={15} />
                </button>
              </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
}
