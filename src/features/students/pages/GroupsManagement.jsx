// GroupsManagement.jsx

import { useState, useMemo } from 'react';
import { Plus, Pencil, Trash2, CheckCircle2, XCircle, Users, X, ArrowLeft, Search, AlertCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useAcademy } from '../../../lib/AcademyDataContext';
import { useAuth } from '../../../lib/AuthContext';
import { LEVELS, levelDisplayName } from '../../../lib/levels';
import { studentDisplayName, rosterFor, searchRoster, studentsWithoutGroup, planTransfer, planBulkAssignment, friendlyGroupError } from '../../../lib/groupUtils';
import ConfirmDialog from '../../../shared/components/ConfirmDialog';

export default function GroupsManagement() {
  const { t } = useTranslation(['groups', 'common']);
  const { groups, groupsError, retryGroups, students, lessons, addGroup, editGroup, removeGroup, assignStudentsToGroup, levelLabels, renameLevelLabel, error, setError } = useAcademy();
  const { role } = useAuth();
  const isAdmin = role === 'administrator';

  const [formOpen, setFormOpen] = useState(false);
  const [editingGroup, setEditingGroup] = useState(null);
  const [deletingGroup, setDeletingGroup] = useState(null);
  const [form, setForm] = useState({ name: '', active: true });
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);
  // Level display-name rename (admin only - this whole page is admin-only,
  // and the level_labels table additionally enforces it via RLS).
  const [renamingLevel, setRenamingLevel] = useState(null);
  const [levelDraft, setLevelDraft] = useState('');
  const [levelError, setLevelError] = useState('');
  const [levelSaving, setLevelSaving] = useState(false);
  // Group detail (roster), transfers, and bulk assignment.
  const [detailId, setDetailId] = useState(null);
  const [rosterQuery, setRosterQuery] = useState('');
  const [pickerOpen, setPickerOpen] = useState(false);
  const [pickerQuery, setPickerQuery] = useState('');
  const [pickerSelected, setPickerSelected] = useState([]);
  const [confirmAction, setConfirmAction] = useState(null);
  const [detailBusy, setDetailBusy] = useState(false);
  const [detailMessage, setDetailMessage] = useState(null);

  const detailGroup = useMemo(() => groups.find((g) => g.id === detailId) || null, [groups, detailId]);
  const roster = useMemo(() => (detailId ? rosterFor(students, detailId) : []), [students, detailId]);
  const visibleRoster = useMemo(() => searchRoster(roster, rosterQuery), [roster, rosterQuery]);
  // Candidates for bulk assignment: everyone NOT already in this group.
  const candidates = useMemo(() => {
    if (!detailId) return [];
    const pool = students.filter((s) => String(s.group_id ?? '') !== String(detailId));
    const q = pickerQuery.trim().toLowerCase();
    const filtered = q
      ? pool.filter((s) => studentDisplayName(s).toLowerCase().includes(q))
      : pool;
    return filtered.sort((a, b) => studentDisplayName(a).localeCompare(studentDisplayName(b)));
  }, [students, detailId, pickerQuery]);
  const groupNameById = useMemo(() => Object.fromEntries(groups.map((g) => [String(g.id), g.name])), [groups]);

  const groupStats = useMemo(() => {
    const stats = {};
    groups.forEach((g) => {
      stats[g.id] = { students: 0, lessons: 0 };
    });
    students.forEach((s) => {
      if (s.group_id && stats[s.group_id]) {
        stats[s.group_id].students += 1;
      }
    });
    lessons.forEach((l) => {
      if (l.group_id && stats[l.group_id]) {
        stats[l.group_id].lessons += 1;
      }
    });
    return stats;
  }, [groups, students, lessons]);

  const handleOpenCreate = () => {
    setEditingGroup(null);
    setForm({ name: '', active: true });
    setFormError('');
    setFormOpen(true);
  };

  const handleOpenEdit = (group) => {
    setEditingGroup(group);
    setForm({ name: group.name, active: group.active });
    setFormError('');
    setFormOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const name = form.name.trim();
    if (!name) return setFormError(t('error.nameRequired'));

    const duplicate = groups.find(
      (g) => g.id !== (editingGroup?.id ?? -1) && g.name.toLowerCase() === name.toLowerCase()
    );
    if (duplicate) return setFormError(t('error.duplicateName'));

    setFormError('');
    setSaving(true);
    try {
      if (editingGroup) {
        await editGroup(editingGroup.id, { name, active: form.active });
      } else {
        await addGroup({ name, active: form.active });
      }
      setFormOpen(false);
      setEditingGroup(null);
    } catch (err) {
      // A rename colliding with an existing name (case-insensitive) hits
      // the DB's unique index - show the friendly message, not raw SQL.
      setFormError(
        friendlyGroupError(err) === 'duplicate'
          ? t('error.duplicateName')
          : err.message || t('error.somethingWentWrong')
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deletingGroup) return;
    try {
      await removeGroup(deletingGroup.id);
      setDeletingGroup(null);
    } catch (err) {
      setError(err.message || t('error.deleteFailed'));
    }
  };

  // Rename a level's on-screen label only - the level key (A/A1/B/C) and
  // every student/payment/ranking/lesson link to it stay exactly as they
  // are, so nothing is ever duplicated or detached.
  const startLevelRename = (lvl) => {
    setRenamingLevel(lvl);
    setLevelDraft(levelDisplayName(lvl, levelLabels, t));
    setLevelError('');
  };

  const handleLevelRename = async (e) => {
    e.preventDefault();
    const clean = levelDraft.trim();
    if (!clean) return setLevelError('Name cannot be empty.');
    setLevelError('');
    setLevelSaving(true);
    try {
      await renameLevelLabel(renamingLevel, clean);
      setRenamingLevel(null);
    } catch (err) {
      setLevelError(err.message || 'Could not rename this level. Please try again.');
    } finally {
      setLevelSaving(false);
    }
  };

  // ----- Group detail / roster / transfers -----

  const openDetail = (group) => {
    setDetailId(group.id);
    setRosterQuery('');
    setPickerOpen(false);
    setPickerQuery('');
    setPickerSelected([]);
    setDetailMessage(null);
  };

  const closeDetail = () => {
    setDetailId(null);
    setPickerOpen(false);
    setPickerSelected([]);
    setDetailMessage(null);
  };

  // Single transfer (or removal - targetGroupId null). Plan first so a
  // no-op never reaches the database; only group_id is ever written.
  const startTransfer = (student, targetGroupId) => {
    const plan = planTransfer(students, student.id, targetGroupId);
    if (!plan.ok) return;
    const fromName = plan.currentGroupId ? groupNameById[plan.currentGroupId] || plan.currentGroupId : 'No group';
    const toName = plan.targetGroupId ? groupNameById[plan.targetGroupId] || plan.targetGroupId : 'No group';
    setConfirmAction({
      title: 'Move student',
      message: `Move ${studentDisplayName(student)} from "${fromName}" to "${toName}"? Only the group changes - level, payments, attendance, and results are untouched.`,
      confirmLabel: 'Move',
      run: async () => {
        await assignStudentsToGroup([student.id], plan.targetGroupId);
        setDetailMessage({ ok: true, text: `${studentDisplayName(student)} moved to ${toName}.` });
      },
    });
  };

  const togglePickerStudent = (id) => {
    setPickerSelected((prev) => (prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id]));
  };

  const startBulkAssignment = () => {
    const plan = planBulkAssignment(students, pickerSelected, detailId);
    if (plan.assignable.length === 0) {
      setDetailMessage({ ok: false, text: 'No students selected, or all selected students are already in this group.' });
      return;
    }
    setConfirmAction({
      title: 'Add students',
      message: `Assign ${plan.assignable.length} student(s) to "${detailGroup?.name}"? Only the group changes - levels and all other records are untouched.`,
      confirmLabel: `Assign ${plan.assignable.length}`,
      run: async () => {
        await assignStudentsToGroup(plan.assignable.map((s) => s.id), plan.targetGroupId);
        const skipped = plan.alreadyInGroup.length;
        setDetailMessage({
          ok: true,
          text: `Assigned ${plan.assignable.length} student(s).${skipped ? ` ${skipped} already in this group were skipped.` : ''}`,
        });
        setPickerOpen(false);
        setPickerSelected([]);
      },
    });
  };

  const runConfirmed = async () => {
    if (!confirmAction) return;
    setDetailBusy(true);
    try {
      await confirmAction.run();
      setConfirmAction(null);
    } catch (err) {
      setDetailMessage({ ok: false, text: err.message || 'The change could not be saved. Please try again.' });
      setConfirmAction(null);
    } finally {
      setDetailBusy(false);
    }
  };

  if (!isAdmin) {
    return (
      <div className="ap-state rounded-xl bg-white p-10 text-center shadow-card">
        <Users className="mx-auto mb-3 h-10 w-10 text-inactive" />
        <p className="font-display text-lg font-semibold text-ink">{t('adminOnly.title')}</p>
        <p className="mt-1 text-sm text-ink/50">{t('adminOnly.description')}</p>
      </div>
    );
  }

  return (
    <div>
      <header className="ap-pagehead mb-4 flex flex-wrap items-center justify-between gap-2 sm:mb-6">
        <div>
          <h1 className="font-display text-xl font-bold text-ink sm:text-2xl">{t('title')}</h1>
          <p className="mt-1 text-sm text-ink/50">{t('subtitle')}</p>
        </div>
        <button onClick={handleOpenCreate} className="ap-btn ap-btn-primary flex items-center gap-1.5 rounded-lg bg-brand-500 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-600">
          <Plus size={16} /> {t('addGroup')}
        </button>
      </header>

      {error && <div className="ap-alert ap-alert-danger mb-4 rounded-lg border border-inactive/30 bg-inactive/5 px-4 py-3 text-sm text-inactive">{error}</div>}

      {/* A failed groups fetch must never look like an empty group list. */}
      {groupsError && (
        <div className="ap-alert ap-alert-danger mb-4 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <span className="flex items-center gap-2"><AlertCircle size={16} /> Could not load groups. Please try again.</span>
          <button onClick={retryGroups} className="ap-btn ap-btn-secondary ap-btn-sm rounded-lg bg-brand-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-600">
            Retry
          </button>
        </div>
      )}

      {/* Academy Levels - structural levels (A/A1/B/C) used across the whole
          system. Display-label renames only; keys and all memberships stay
          put - levels can never be deleted or deactivated. */}
      <section className="ap-panel ap-levels-panel mb-4 rounded-xl bg-white p-4 shadow-card">
        <h2 className="ap-section-title font-display text-sm font-bold text-ink">Academy Levels</h2>
        <p className="ap-section-sub mt-1 text-xs text-ink/50">
          Academy Levels are structural levels used throughout the academy system. They can be renamed,
          but they cannot be deleted or deactivated.
        </p>
        {levelError && <div className="ap-alert ap-alert-danger mt-2 rounded-lg border border-inactive/30 bg-inactive/5 px-3 py-2 text-sm text-inactive">{levelError}</div>}
        <div className="ap-levels-list mt-2 space-y-2">
          {LEVELS.map((lvl) => (
            <div key={lvl} className="ap-levelrow flex flex-wrap items-center gap-3 rounded-lg border border-ink/10 p-3">
              <div className="ap-levelrow-main min-w-0 flex-1">
                <p className="ap-levelrow-name text-sm font-semibold text-ink">{levelDisplayName(lvl, levelLabels, t)}</p>
                <p className="ap-levelrow-key text-xs text-ink/50">Internal key: {lvl}</p>
              </div>
              {renamingLevel === lvl ? (
                <form onSubmit={handleLevelRename} className="ap-level-form flex flex-shrink-0 items-center gap-2">
                  <input
                    autoFocus
                    value={levelDraft}
                    onChange={(e) => setLevelDraft(e.target.value)}
                    className="ap-input input w-44"
                    placeholder="Display name"
                    aria-label="Display name"
                    maxLength={40}
                  />
                  <button
                    type="submit"
                    disabled={levelSaving}
                    className="ap-btn ap-btn-primary ap-btn-sm rounded-lg bg-brand-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-600 disabled:opacity-60"
                  >
                    {levelSaving ? t('common:saving') : t('common:saveChanges')}
                  </button>
                  <button
                    type="button"
                    onClick={() => setRenamingLevel(null)}
                    className="ap-btn ap-btn-ghost ap-btn-sm rounded-lg px-3 py-1.5 text-xs font-semibold text-ink/60 hover:bg-ink/5"
                  >
                    {t('common:cancel')}
                  </button>
                </form>
              ) : (
                <button
                  onClick={() => startLevelRename(lvl)}
                  className="ap-btn ap-btn-secondary ap-btn-sm flex-shrink-0 rounded-md px-2 py-1 text-xs font-semibold text-brand-500 hover:bg-brand-50"
                >
                  <Pencil size={13} className="inline mr-1" /> {t('edit')}
                </button>
              )}
            </div>
          ))}
        </div>
      </section>

            {/* Custom Groups - independent groups with full CRUD (subject to the
          existing no-students/no-lessons delete rule). */}
      <div className="ap-groups-heading mb-3 mt-6">
        <h2 className="font-display text-sm font-bold text-ink">Custom Groups</h2>
        <p className="mt-1 text-xs text-ink/50">
          Custom Groups are independent groups that can be created, edited, activated/deactivated, and
          deleted when they contain no students or lessons. Click a group name to view its roster.
        </p>
      </div>

      {groups.length === 0 ? (
        <div className="ap-state rounded-xl bg-white p-10 text-center shadow-card">
          <Users className="mx-auto mb-3 h-12 w-12 text-ink/20" />
          <p className="font-display text-lg font-semibold text-ink">{t('emptyState.title')}</p>
          <p className="mt-1 text-sm text-ink/50">
            {groupsError
              ? 'Groups could not be loaded. Use the Retry button above, or create a group below.'
              : t('emptyState.description')}
          </p>
          <button onClick={handleOpenCreate} className="ap-btn ap-btn-primary mt-4 mx-auto flex items-center gap-1.5 rounded-lg bg-brand-500 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-600">
            <Plus size={16} /> {t('createFirstGroup')}
          </button>
        </div>
      ) : (
        <div className="ap-tablecard ap-panel rounded-xl bg-white shadow-card overflow-hidden" style={{ padding: 0 }}>
          <div className="ap-tablewrap overflow-x-auto">
            <table className="ap-table ap-groups-table w-full text-left text-sm">
              <thead>
                <tr className="border-b border-ink/10 bg-ink/[0.02]">
                  <th className="px-4 py-3 font-semibold text-ink/70">{t('columns.name')}</th>
                  <th className="px-4 py-3 font-semibold text-ink/70">{t('columns.status')}</th>
                  <th className="px-4 py-3 font-semibold text-ink/70">{t('columns.students')}</th>
                  <th className="px-4 py-3 font-semibold text-ink/70">{t('columns.lessons')}</th>
                  <th className="px-4 py-3 font-semibold text-ink/70">{t('columns.created')}</th>
                  <th className="px-4 py-3 text-right font-semibold text-ink/70">{t('columns.actions')}</th>
                </tr>
              </thead>
              <tbody>
                {groups.map((g) => {
                  const stats = groupStats[g.id] || { students: 0, lessons: 0 };
                  const hasDependencies = stats.students > 0 || stats.lessons > 0;
                  return (
                    <tr key={g.id} className="border-b border-ink/5 last:border-0 hover:bg-ink/[0.015]">
                      <td data-label={t('columns.name')} className="px-4 py-3 font-medium text-ink">
                        <button onClick={() => openDetail(g)} className="ap-linkbtn font-medium text-brand-500 hover:underline">
                          {g.name}
                        </button>
                      </td>
                      <td data-label={t('columns.status')} className="px-4 py-3">
                        <span className={`ap-group-status ${g.active ? 'is-active' : 'is-inactive'} inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold`}>
                          {g.active ? <CheckCircle2 size={12} /> : <XCircle size={12} />}
                          {g.active ? t('status.active') : t('status.inactive')}
                        </span>
                      </td>
                      <td data-label={t('columns.students')} className="px-4 py-3 tabular-nums text-ink/70">{stats.students}</td>
                      <td data-label={t('columns.lessons')} className="px-4 py-3 tabular-nums text-ink/70">{stats.lessons}</td>
                      <td data-label={t('columns.created')} className="px-4 py-3 text-ink/50">{new Date(g.created_at).toLocaleDateString()}</td>
                      <td data-label={t('columns.actions')} className="ap-groups-actions px-4 py-3 text-right">
                        <div className="ap-rowactions flex justify-end gap-2">
                          <button
                            onClick={() => openDetail(g)}
                            className="ap-rowbtn rounded-md px-2 py-1 text-xs font-semibold text-ink/60 hover:bg-ink/5"
                          >
                            {t('view', { defaultValue: 'View' })}
                          </button>
                          <button
                            onClick={() => handleOpenEdit(g)}
                            className="ap-rowbtn ap-rowbtn-accent rounded-md px-2 py-1 text-xs font-semibold text-brand-500 hover:bg-brand-50"
                            disabled={saving}
                          >
                            <Pencil size={13} className="inline mr-1" /> {t('edit')}
                          </button>
                          {!hasDependencies && (
                            <button
                              onClick={() => setDeletingGroup(g)}
                              className="ap-rowbtn ap-rowbtn-danger rounded-md px-2 py-1 text-xs font-semibold text-inactive hover:bg-inactive/10"
                              disabled={saving}
                            >
                              <Trash2 size={13} className="inline mr-1" /> {t('delete')}
                            </button>
                          )}
                          {hasDependencies && (
                            <span className="ap-delete-disabled flex items-center px-2 py-1 text-xs text-ink/40" title={t('tooltip.cannotDelete')}>
                              <Trash2 size={13} className="inline mr-1 opacity-30" /> {t('delete')}
                            </span>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {formOpen && (
        <div className="ap-overlay fixed inset-0 z-30 flex items-end justify-center bg-ink/40 sm:items-center sm:p-4">
          <div className="ap-modal ap-modal-group flex max-h-[92vh] w-full flex-col rounded-t-2xl bg-white shadow-xl sm:max-w-md sm:rounded-2xl">
            <div className="ap-modal-head flex flex-shrink-0 items-center justify-between border-b border-ink/10 px-5 py-4">
              <h2 className="font-display text-lg font-bold text-ink">{editingGroup ? t('editGroup') : t('createGroup')}</h2>
              <button
                onClick={() => { setFormOpen(false); setEditingGroup(null); }}
                aria-label={t('common:close', { defaultValue: 'Close' })}
                className="ap-modal-close rounded-md p-1 text-ink/40 hover:bg-ink/5 hover:text-ink"
              >
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleSave} className="flex min-h-0 flex-1 flex-col">
              <div className="ap-modal-body-scroll min-h-0 flex-1 space-y-4 overflow-y-auto px-5 py-4">
                {formError && <div className="ap-form-error rounded-lg border border-inactive/30 bg-inactive/5 px-3 py-2 text-sm text-inactive">{formError}</div>}
                <div className="ap-form-field">
                  <label className="mb-1 block text-xs font-semibold text-ink/60">{t('form.name')} <span className="text-inactive">*</span></label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="ap-input input"
                    placeholder={t('form.namePlaceholder')}
                    autoFocus
                  />
                </div>
                <div>
                  <label className="ap-check-row flex items-center gap-2 text-sm font-semibold text-ink/70">
                    <input
                      type="checkbox"
                      checked={form.active}
                      onChange={(e) => setForm({ ...form, active: e.target.checked })}
                      className="ap-checkbox h-4 w-4 rounded border-ink/30 text-brand-500 focus:ring-brand-500"
                    />
                    {t('form.active')}
                  </label>
                  <p className="ap-check-hint mt-1 text-xs text-ink/50">{t('form.activeHint')}</p>
                </div>
              </div>
              <div className="ap-modal-foot flex flex-shrink-0 justify-end gap-2 border-t border-ink/10 px-5 py-4">
                <button type="button" onClick={() => { setFormOpen(false); setEditingGroup(null); }} className="ap-btn ap-btn-ghost rounded-lg px-4 py-2 text-sm font-semibold text-ink/60 hover:bg-ink/5">
                  {t('common:cancel')}
                </button>
                <button type="submit" disabled={saving} className="ap-btn ap-btn-primary rounded-lg bg-brand-500 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-600 disabled:opacity-60">
                  {saving ? t('common:saving') : editingGroup ? t('common:saveChanges') : t('createGroup')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {detailGroup && (
        <div className="ap-overlay fixed inset-0 z-30 flex items-end justify-center bg-ink/40 sm:items-center sm:p-4">
          <div className="ap-modal ap-modal-detail flex max-h-[92vh] w-full flex-col rounded-t-2xl bg-white shadow-xl sm:max-w-lg sm:rounded-2xl">
            <div className="ap-modal-head flex flex-shrink-0 items-center justify-between gap-2 border-b border-ink/10 px-5 py-4">
              <div className="min-w-0">
                <h2 className="font-display text-lg font-bold text-ink">{detailGroup.name}</h2>
                <p className="ap-modal-sub mt-0.5 text-xs text-ink/50">
                  Group ID: {detailGroup.id} • {roster.length} student(s) • {detailGroup.active ? t('status.active') : t('status.inactive')}
                </p>
              </div>
              <button onClick={closeDetail} aria-label={t('common:close', { defaultValue: 'Close' })} className="ap-modal-close rounded-md p-1 text-ink/40 hover:bg-ink/5 hover:text-ink">
                <X size={18} />
              </button>
            </div>

            <div className="ap-modal-body-scroll min-h-0 flex-1 overflow-y-auto px-5 py-4">
              {detailMessage && (
                <div className={`ap-alert ${detailMessage.ok ? 'ap-alert-success' : 'ap-alert-danger'} mb-3 rounded-lg border px-3 py-2 text-sm`}>
                  {detailMessage.text}
                </div>
              )}

              {!pickerOpen ? (
                <>
                  <div className="ap-detail-toolbar mb-3 flex flex-wrap items-center justify-between gap-2">
                    <div className="ap-search relative min-w-0 flex-1">
                      <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink/30" />
                      <input
                        value={rosterQuery}
                        onChange={(e) => setRosterQuery(e.target.value)}
                        placeholder="Search students…"
                        aria-label="Search students"
                        className="ap-search-input input"
                      />
                    </div>
                    <button
                      onClick={() => { setPickerOpen(true); setPickerQuery(''); setPickerSelected([]); }}
                      className="ap-btn ap-btn-primary ap-btn-sm flex flex-shrink-0 items-center gap-1.5 rounded-lg bg-brand-500 px-3 py-2 text-xs font-semibold text-white hover:bg-brand-600"
                    >
                      <Plus size={14} /> Add students
                    </button>
                  </div>

                  {visibleRoster.length === 0 ? (
                    <div className="ap-list-empty rounded-xl border border-ink/10 p-8 text-center">
                      <Users className="mx-auto mb-2 h-8 w-8 text-ink/20" />
                      <p className="text-sm font-semibold text-ink">
                        {roster.length === 0 ? 'This group has no students yet.' : 'No students match your search.'}
                      </p>
                      <p className="mt-1 text-xs text-ink/50">
                        {roster.length === 0 ? 'Use "Add students" to assign students to this group.' : 'Try a different name.'}
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {visibleRoster.map((s) => (
                        <div key={s.id} className="ap-listrow flex flex-wrap items-center gap-2 rounded-lg border border-ink/10 p-3">
                          <div className="ap-listrow-main min-w-0 flex-1">
                            <p className="ap-listrow-name text-sm font-semibold text-ink">{studentDisplayName(s)}</p>
                            <p className="ap-listrow-meta text-xs text-ink/50">{levelDisplayName(s.level, levelLabels, t)}</p>
                          </div>
                          <select
                            value=""
                            aria-label={`Move ${studentDisplayName(s)}`}
                            onChange={(e) => {
                              const target = e.target.value === 'none' ? null : e.target.value;
                              if (target || e.target.value === 'none') startTransfer(s, target);
                              e.target.value = '';
                            }}
                            disabled={detailBusy}
                            className="ap-select input w-40 flex-shrink-0 text-xs"
                          >
                            <option value="">Move to…</option>
                            <option value="none">No group</option>
                            {groups.filter((g) => g.id !== detailId && g.active).map((g) => (
                              <option key={g.id} value={g.id}>{g.name}</option>
                            ))}
                          </select>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <>
                  <button
                    onClick={() => { setPickerOpen(false); setPickerSelected([]); }}
                    className="ap-btn ap-btn-ghost ap-btn-sm mb-3 flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-semibold text-ink/60 hover:bg-ink/5"
                  >
                    <ArrowLeft size={14} /> Back to roster
                  </button>
                  <div className="ap-search relative mb-3">
                    <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink/30" />
                    <input
                      value={pickerQuery}
                      onChange={(e) => setPickerQuery(e.target.value)}
                      placeholder="Search students…"
                      aria-label="Search students"
                      className="ap-search-input input"
                    />
                  </div>
                  {candidates.length === 0 ? (
                    <div className="ap-list-empty rounded-xl border border-ink/10 p-8 text-center">
                      <p className="text-sm font-semibold text-ink">Every student is already in this group.</p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {candidates.map((s) => (
                        <label key={s.id} className="ap-pickrow flex cursor-pointer items-center gap-3 rounded-lg border border-ink/10 p-3 hover:bg-ink/[0.015]">
                          <input
                            type="checkbox"
                            checked={pickerSelected.includes(s.id)}
                            onChange={() => togglePickerStudent(s.id)}
                            className="ap-checkbox h-4 w-4 rounded border-ink/30 text-brand-500 focus:ring-brand-500"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="ap-listrow-name text-sm font-semibold text-ink">{studentDisplayName(s)}</p>
                            <p className="ap-listrow-meta text-xs text-ink/50">
                              {s.group_id ? `Currently in: ${groupNameById[String(s.group_id)] || s.group_id}` : 'No group'}
                              {' • '}
                              {levelDisplayName(s.level, levelLabels, t)}
                            </p>
                          </div>
                        </label>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>

            {pickerOpen && (
              <div className="ap-modal-foot flex flex-shrink-0 items-center justify-between gap-2 border-t border-ink/10 px-5 py-4">
                <p className="ap-picked text-xs text-ink/60">{pickerSelected.length} selected</p>
                <div className="flex gap-2">
                  <button onClick={() => setPickerSelected([])} className="ap-btn ap-btn-ghost ap-btn-sm rounded-lg px-3 py-2 text-xs font-semibold text-ink/60 hover:bg-ink/5">
                    Clear
                  </button>
                  <button
                    onClick={startBulkAssignment}
                    disabled={detailBusy || pickerSelected.length === 0}
                    className="ap-btn ap-btn-primary ap-btn-sm rounded-lg bg-brand-500 px-4 py-2 text-xs font-semibold text-white hover:bg-brand-600 disabled:opacity-60"
                  >
                    {detailBusy ? t('common:saving') : `Assign to ${detailGroup.name}`}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {deletingGroup && (
        <ConfirmDialog
          title={t('confirm.deleteTitle', { name: deletingGroup.name })}
          message={t('confirm.deleteMessage')}
          confirmLabel={t('common:delete')}
          onConfirm={handleDelete}
          onCancel={() => setDeletingGroup(null)}
        />
      )}

      {confirmAction && (
        <ConfirmDialog
          title={confirmAction.title}
          message={confirmAction.message}
          confirmLabel={confirmAction.confirmLabel}
          busy={detailBusy}
          onConfirm={runConfirmed}
          onCancel={() => setConfirmAction(null)}
        />
      )}
    </div>
  );
}
