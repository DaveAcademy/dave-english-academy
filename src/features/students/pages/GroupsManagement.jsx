// GroupsManagement.jsx

import { useEffect, useMemo, useRef, useState } from 'react';
import { Plus, Pencil, Trash2, CheckCircle2, XCircle, Users, X, ArrowLeft, Search, AlertCircle, Layers3, UserCheck, UserMinus, Filter } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useAcademy } from '../../../lib/AcademyDataContext';
import { useAuth } from '../../../lib/AuthContext';
import { LEVELS, levelDisplayName } from '../../../lib/levels';
import { studentDisplayName, rosterFor, searchRoster, studentsWithoutGroup, planTransfer, planBulkAssignment, friendlyGroupError, summarizeGroups, filterGroups, sortGroups } from '../../../lib/groupUtils';
import GroupAnalytics from '../../groupAnalytics/GroupAnalytics';

function getFocusable(root) {
  if (!root) return [];
  return [...root.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')]
    .filter((el) => !el.hasAttribute('disabled') && el.getAttribute('aria-hidden') !== 'true');
}

function useDialogA11y({ open, onClose, initialFocusRef }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    const prev = document.activeElement;
    const t = setTimeout(() => {
      const focusables = getFocusable(ref.current);
      (initialFocusRef?.current || focusables[0] || ref.current)?.focus?.();
    }, 0);
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose?.();
        return;
      }
      if (e.key !== 'Tab') return;
      const focusables = getFocusable(ref.current);
      if (focusables.length === 0) { e.preventDefault(); return; }
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(t);
      document.removeEventListener('keydown', onKey);
      if (prev && typeof prev.focus === 'function') prev.focus();
    };
  }, [open, onClose, initialFocusRef]);
  return ref;
}

function Dialog({ open, title, titleId, onClose, children, panelClass = '', initialFocusRef, busy = false }) {
  const ref = useDialogA11y({ open, onClose: busy ? () => {} : onClose, initialFocusRef });
  if (!open) return null;
  return (
    <div className="ap-overlay fixed inset-0 z-30 flex items-end justify-center bg-ink/40 sm:items-center sm:p-4" onMouseDown={(e) => { if (e.target === e.currentTarget && !busy) onClose(); }}>
      <div ref={ref} role="dialog" aria-modal="true" aria-labelledby={titleId} tabIndex={-1} className={`ap-modal flex max-h-[92vh] w-full flex-col rounded-t-2xl bg-white shadow-xl outline-none sm:rounded-2xl ${panelClass}`}>
        {children}
      </div>
    </div>
  );
}

function ConfirmDialogLocal({ title, message, confirmLabel, busy, tone = 'danger', onConfirm, onCancel }) {
  const { t } = useTranslation(['common', 'groups']);
  const cancelRef = useRef(null);
  const titleId = `dlg-${title.replace(/\s+/g, '-').toLowerCase().slice(0, 24)}`;
  return (
    <Dialog open title={title} titleId={titleId} onClose={onCancel} panelClass="ap-modal-sm max-w-sm" initialFocusRef={cancelRef} busy={busy}>
      <div className="p-6">
        <h2 id={titleId} className="font-display text-lg font-bold text-ink">{title}</h2>
        <p className="mt-2 text-sm leading-relaxed text-ink/60">{message}</p>
        <div className="ap-modal-foot ap-foot-flush mt-6 flex justify-end gap-2 border-t-0 bg-transparent px-0 py-0">
          <button ref={cancelRef} onClick={onCancel} disabled={busy} className="ap-btn ap-btn-ghost rounded-lg px-4 py-2 text-sm font-semibold text-ink/60 hover:bg-ink/5 disabled:opacity-60">{t('common:cancel')}</button>
          <button onClick={onConfirm} disabled={busy} className={`ap-btn rounded-lg px-4 py-2 text-sm font-semibold text-white disabled:opacity-60 ${tone === 'danger' ? 'ap-btn-danger bg-inactive hover:bg-inactive/90' : 'ap-btn-primary bg-brand-500 hover:bg-brand-600'}`}>
            {busy ? `${confirmLabel || t('common:confirm')}...` : (confirmLabel || t('common:confirm'))}
          </button>
        </div>
      </div>
    </Dialog>
  );
}

export default function GroupsManagement() {
  const { t } = useTranslation(['groups', 'common']);
  const { groups, groupsError, retryGroups, students: allStudents, lessons, addGroup, editGroup, removeGroup, assignStudentsToGroup, levelLabels, renameLevelLabel, error, setError } = useAcademy();
  // Groups section counts/shows Active students only; inactive records
  // and historical memberships stay untouched in the database.
  const students = useMemo(() => (allStudents || []).filter((s) => s.status === 'Active'), [allStudents]);
  const { role } = useAuth();
  const isAdmin = role === 'administrator';

  const [formOpen, setFormOpen] = useState(false);
  const [editingGroup, setEditingGroup] = useState(null);
  const [deletingGroup, setDeletingGroup] = useState(null);
  const [form, setForm] = useState({ name: '', active: true });
  const [formDirty, setFormDirty] = useState(false);
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);
  const [renamingLevel, setRenamingLevel] = useState(null);
  const [levelDraft, setLevelDraft] = useState('');
  const [levelError, setLevelError] = useState('');
  const [levelSaving, setLevelSaving] = useState(false);
  const [detailId, setDetailId] = useState(null);
  const [rosterQuery, setRosterQuery] = useState('');
  const [rosterSelected, setRosterSelected] = useState([]);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [pickerQuery, setPickerQuery] = useState('');
  const [pickerSelected, setPickerSelected] = useState([]);
  const [pickerFilter, setPickerFilter] = useState('all');
  const [confirmAction, setConfirmAction] = useState(null);
  const [detailBusy, setDetailBusy] = useState(false);
  const [detailMessage, setDetailMessage] = useState(null);
  const [groupQuery, setGroupQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState('name_asc');
  const [gaTab, setGaTab] = useState('overview');
  const [pendingCloseForm, setPendingCloseForm] = useState(false);
  const [bulkMoveTarget, setBulkMoveTarget] = useState('');
  const nameInputRef = useRef(null);
  const closeFormBtnRef = useRef(null);
  const closeDetailBtnRef = useRef(null);

  const detailGroup = useMemo(() => groups.find((g) => g.id === detailId) || null, [groups, detailId]);
  const roster = useMemo(() => (detailId ? rosterFor(students, detailId) : []), [students, detailId]);
  const visibleRoster = useMemo(() => searchRoster(roster, rosterQuery), [roster, rosterQuery]);
  const groupNameById = useMemo(() => Object.fromEntries(groups.map((g) => [String(g.id), g.name])), [groups]);
  const ungroupedCount = useMemo(() => studentsWithoutGroup(students).length, [students]);

  const candidates = useMemo(() => {
    if (!detailId) return [];
    const pool = students.filter((s) => String(s.group_id ?? '') !== String(detailId));
    const q = pickerQuery.trim().toLowerCase();
    return pool
      .filter((s) => {
        if (pickerFilter === 'ungrouped' && (s.group_id != null && s.group_id !== '')) return false;
        if (pickerFilter.startsWith('level:') && s.level !== pickerFilter.slice(6)) return false;
        if (q && !studentDisplayName(s).toLowerCase().includes(q)) return false;
        return true;
      })
      .sort((a, b) => studentDisplayName(a).localeCompare(studentDisplayName(b)));
  }, [students, detailId, pickerQuery, pickerFilter]);

  const groupStats = useMemo(() => {
    const stats = {};
    groups.forEach((g) => { stats[g.id] = { students: 0, lessons: 0 }; });
    students.forEach((s) => { if (s.group_id && stats[s.group_id]) stats[s.group_id].students += 1; });
    lessons.forEach((l) => { if (l.group_id && stats[l.group_id]) stats[l.group_id].lessons += 1; });
    return stats;
  }, [groups, students, lessons]);

  // Deletion protection considers ALL memberships (including inactive
  // students, who are not displayed/counted above) so historical
  // memberships can never be orphaned by deleting their group.
  const membershipCounts = useMemo(() => {
    const counts = {};
    groups.forEach((g) => { counts[g.id] = 0; });
    (allStudents || []).forEach((s) => { if (s.group_id && counts[s.group_id] != null) counts[s.group_id] += 1; });
    return counts;
  }, [groups, allStudents]);

  const summary = useMemo(() => summarizeGroups(groups, students), [groups, students]);
  const visibleGroups = useMemo(() => sortGroups(filterGroups(groups, { query: groupQuery, status: statusFilter }), sortBy, groupStats), [groups, groupQuery, statusFilter, sortBy, groupStats]);
  const selectedRosterIds = useMemo(() => new Set(rosterSelected.map(String)), [rosterSelected]);
  const allVisibleRosterSelected = visibleRoster.length > 0 && visibleRoster.every((s) => selectedRosterIds.has(String(s.id)));
  const allVisiblePickerSelected = candidates.length > 0 && candidates.every((s) => pickerSelected.includes(s.id));

  const setFormField = (patch) => { setForm((prev) => ({ ...prev, ...patch })); setFormDirty(true); };
  const resetDetailState = () => { setRosterQuery(''); setRosterSelected([]); setPickerOpen(false); setPickerQuery(''); setPickerSelected([]); setPickerFilter('all'); setDetailMessage(null); setBulkMoveTarget(''); };

  const handleOpenCreate = () => { setEditingGroup(null); setForm({ name: '', active: true }); setFormDirty(false); setFormError(''); setFormOpen(true); };
  const handleOpenEdit = (group) => { setEditingGroup(group); setForm({ name: group.name, active: group.active }); setFormDirty(false); setFormError(''); setFormOpen(true); };

  const requestCloseForm = () => {
    if (saving) return;
    if (formDirty) { setPendingCloseForm(true); return; }
    setFormOpen(false); setEditingGroup(null); setFormError('');
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const name = form.name.trim();
    if (!name) return setFormError(t('error.nameRequired'));
    const duplicate = groups.find((g) => g.id !== (editingGroup?.id ?? -1) && g.name.toLowerCase() === name.toLowerCase());
    if (duplicate) return setFormError(t('error.duplicateName'));
    setFormError('');
    setSaving(true);
    try {
      if (editingGroup) await editGroup(editingGroup.id, { name, active: form.active });
      else await addGroup({ name, active: form.active });
      setFormOpen(false); setEditingGroup(null); setFormDirty(false);
    } catch (err) {
      setFormError(friendlyGroupError(err) === 'duplicate' ? t('error.duplicateName') : err.message || t('error.somethingWentWrong'));
    } finally { setSaving(false); }
  };

  const handleDelete = async () => {
    if (!deletingGroup) return;
    try {
      await removeGroup(deletingGroup.id);
      setDeletingGroup(null);
      if (detailId === deletingGroup.id) { setDetailId(null); resetDetailState(); }
    } catch (err) {
      setError(err.message || t('error.deleteFailed'));
    }
  };

  const startLevelRename = (lvl) => { setRenamingLevel(lvl); setLevelDraft(levelDisplayName(lvl, levelLabels, t)); setLevelError(''); };
  const handleLevelRename = async (e) => {
    e.preventDefault();
    const clean = levelDraft.trim();
    if (!clean) return setLevelError(t('renameEmpty'));
    setLevelError(''); setLevelSaving(true);
    try { await renameLevelLabel(renamingLevel, clean); setRenamingLevel(null); }
    catch (err) { setLevelError(err.message || t('renameFailed')); }
    finally { setLevelSaving(false); }
  };

  const openDetail = (group) => { setDetailId(group.id); resetDetailState(); };
  const closeDetail = () => { if (detailBusy) return; setDetailId(null); resetDetailState(); };

  const startTransfer = (student, targetGroupId) => {
    const plan = planTransfer(students, student.id, targetGroupId);
    if (!plan.ok) return;
    const fromName = plan.currentGroupId ? groupNameById[plan.currentGroupId] || plan.currentGroupId : t('noGroup');
    const toName = plan.targetGroupId ? groupNameById[plan.targetGroupId] || plan.targetGroupId : t('noGroup');
    setConfirmAction({
      title: t('moveStudentTitle'),
      message: t('moveStudentMessage', { student: studentDisplayName(student), from: fromName, to: toName }),
      confirmLabel: t('move'),
      tone: 'primary',
      run: async () => {
        await assignStudentsToGroup([student.id], plan.targetGroupId);
        setDetailMessage({ ok: true, text: t('movedTo', { student: studentDisplayName(student), group: toName }) });
      },
    });
  };

  const togglePickerStudent = (id) => setPickerSelected((prev) => (prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id]));
  const toggleRosterStudent = (id) => setRosterSelected((prev) => (prev.map(String).includes(String(id)) ? prev.filter((v) => String(v) !== String(id)) : [...prev, id]));
  const toggleAllVisibleRoster = () => {
    const visibleIds = visibleRoster.map((s) => String(s.id));
    setRosterSelected((prev) => {
      const set = new Set(prev.map(String));
      const all = visibleIds.length > 0 && visibleIds.every((id) => set.has(id));
      if (all) return prev.filter((id) => !visibleIds.includes(String(id)));
      visibleIds.forEach((id) => set.add(id));
      return [...set];
    });
  };
  const toggleAllVisiblePicker = () => {
    const visibleIds = candidates.map((s) => s.id);
    setPickerSelected((prev) => {
      const set = new Set(prev);
      const all = visibleIds.length > 0 && visibleIds.every((id) => set.has(id));
      if (all) return prev.filter((id) => !visibleIds.includes(id));
      visibleIds.forEach((id) => set.add(id));
      return [...set];
    });
  };

  const startBulkAssignment = () => {
    const plan = planBulkAssignment(students, pickerSelected, detailId);
    if (plan.assignable.length === 0) { setDetailMessage({ ok: false, text: t('noneSelected') }); return; }
    setConfirmAction({
      title: t('addStudentsTitle'),
      message: t('addStudentsMessage', { count: plan.assignable.length, group: detailGroup?.name || '' }),
      confirmLabel: t('assignCount', { count: plan.assignable.length }),
      tone: 'primary',
      run: async () => {
        await assignStudentsToGroup(plan.assignable.map((s) => s.id), plan.targetGroupId);
        const skipped = plan.alreadyInGroup.length;
        setDetailMessage({ ok: true, text: t('assignedResult', { count: plan.assignable.length }) + (skipped ? ` ${t('assignedSkipped', { count: skipped })}` : '') });
        setPickerOpen(false); setPickerSelected([]);
      },
    });
  };

  const startBulkRemove = () => {
    const ids = roster.filter((s) => selectedRosterIds.has(String(s.id))).map((s) => s.id);
    if (ids.length === 0) { setDetailMessage({ ok: false, text: t('noRosterSelection') }); return; }
    setConfirmAction({
      title: t('removeStudentsTitle'),
      message: t('removeStudentsMessage', { count: ids.length, group: detailGroup?.name || '' }),
      confirmLabel: t('removeCount', { count: ids.length }),
      tone: 'danger',
      run: async () => {
        await assignStudentsToGroup(ids, null);
        setRosterSelected([]);
        setDetailMessage({ ok: true, text: t('removedResult', { count: ids.length, group: detailGroup?.name || t('noGroup') }) });
      },
    });
  };

  const startBulkMove = () => {
    const ids = roster.filter((s) => selectedRosterIds.has(String(s.id))).map((s) => s.id);
    if (ids.length === 0) { setDetailMessage({ ok: false, text: t('noRosterSelection') }); return; }
    if (!bulkMoveTarget) return;
    const plan = planBulkAssignment(students, ids, bulkMoveTarget);
    if (plan.assignable.length === 0) { setDetailMessage({ ok: false, text: t('noneSelected') }); return; }
    const toName = groupNameById[String(plan.targetGroupId)] || plan.targetGroupId;
    setConfirmAction({
      title: t('bulkMoveTitle'),
      message: t('bulkMoveMessage', { count: plan.assignable.length, from: detailGroup?.name || '', to: toName }),
      confirmLabel: t('moveCount', { count: plan.assignable.length }),
      tone: 'primary',
      run: async () => {
        await assignStudentsToGroup(plan.assignable.map((s) => s.id), plan.targetGroupId);
        setRosterSelected([]); setBulkMoveTarget('');
        setDetailMessage({ ok: true, text: t('movedTo', { student: `${plan.assignable.length}`, group: toName }) });
      },
    });
  };

  const toggleGroupActive = (group) => {
    const nextActive = !group.active;
    setConfirmAction({
      title: nextActive ? t('activateTitle') : t('deactivateTitle'),
      message: nextActive ? t('activateMessage', { name: group.name }) : t('deactivateMessage', { name: group.name }),
      confirmLabel: nextActive ? t('activate') : t('deactivate'),
      tone: 'primary',
      run: async () => {
        await editGroup(group.id, { name: group.name, active: nextActive });
        setDetailMessage({ ok: true, text: t('statusUpdated') });
      },
    });
  };

  const runConfirmed = async () => {
    if (!confirmAction) return;
    setDetailBusy(true);
    try { await confirmAction.run(); setConfirmAction(null); }
    catch (err) { setDetailMessage({ ok: false, text: err.message || t('saveFailed') }); setConfirmAction(null); }
    finally { setDetailBusy(false); }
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

  const activeDestinations = groups.filter((g) => g.id !== detailId && g.active);

  return (
    <div>
      <header className="ap-pagehead ap-pagehead-row mb-4 flex flex-wrap items-center justify-between gap-2 sm:mb-6">
        <div>
          <h1 className="font-display text-xl font-bold text-ink sm:text-2xl">{t('title')}</h1>
          <p className="mt-1 text-sm text-ink/50">{t('subtitle')}</p>
        </div>
        <button onClick={handleOpenCreate} className="ap-btn ap-btn-primary flex items-center gap-1.5 rounded-lg bg-brand-500 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-600">
          <Plus size={16} /> {t('addGroup')}
        </button>
      </header>

      {isAdmin && (
        <div className="mb-4 flex flex-wrap gap-2" role="tablist" aria-label={t('analytics.tabOverview')}>
          {[['overview', t('analytics.tabOverview')], ['performance', t('analytics.tabPerformance')], ['comparison', t('analytics.tabComparison')], ['trends', t('analytics.tabTrends')]].map(([k, label]) => (
            <button key={k} role="tab" aria-selected={gaTab === k} onClick={() => setGaTab(k)} className={`ap-btn ap-btn-sm rounded-lg px-3 py-2 text-xs font-semibold ${gaTab === k ? 'bg-brand-600 text-white' : 'bg-ink/[0.05] text-ink/70 hover:bg-ink/[0.09]'}`}>{label}</button>
          ))}
        </div>
      )}

      {error && <div className="ap-alert ap-alert-danger mb-4 rounded-lg border border-inactive/30 bg-inactive/5 px-4 py-3 text-sm text-inactive">{error}</div>}
      {groupsError && (
        <div className="ap-alert ap-alert-danger mb-4 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <span className="flex items-center gap-2"><AlertCircle size={16} /> {t('loadFailed')}</span>
          <button onClick={retryGroups} className="ap-btn ap-btn-secondary ap-btn-sm rounded-lg bg-brand-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-600">{t('retry')}</button>
        </div>
      )}

      {gaTab === 'overview' ? (<>
      <section className="ap-stats-grid mb-4 grid grid-cols-2 gap-3 lg:grid-cols-4" aria-label="Group summary">
        {[
          { label: t('stats.total'), value: summary.total, Icon: Layers3 },
          { label: t('stats.active'), value: summary.active, Icon: CheckCircle2 },
          { label: t('stats.assigned'), value: summary.assigned, Icon: UserCheck },
          { label: t('stats.ungrouped'), value: summary.ungrouped, Icon: UserMinus },
        ].map(({ label, value, Icon }) => (
          <div key={label} className="ap-panel ap-stat-card rounded-xl bg-white p-4 shadow-card">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-ink/45">{label}</p>
                <p className="mt-2 font-display text-2xl font-bold text-ink">{value}</p>
              </div>
              <span className="ap-stat-icon rounded-lg bg-brand-50 p-2 text-brand-500"><Icon size={18} /></span>
            </div>
          </div>
        ))}
      </section>
      <section className="ap-panel ap-levels-panel mb-4 rounded-xl bg-white p-4 shadow-card">
        <h2 className="ap-section-title font-display text-sm font-bold text-ink">{t('academyLevels')}</h2>
        <p className="ap-section-sub mt-1 text-xs text-ink/50">{t('academyLevelsDesc')}</p>
        {levelError && <div className="ap-alert ap-alert-danger mt-2 rounded-lg border border-inactive/30 bg-inactive/5 px-3 py-2 text-sm text-inactive">{levelError}</div>}
        <div className="ap-levels-list mt-2 space-y-2">
          {LEVELS.map((lvl) => (
            <div key={lvl} className="ap-levelrow flex flex-wrap items-center gap-3 rounded-lg border border-ink/10 p-3">
              <div className="ap-levelrow-main min-w-0 flex-1">
                <p className="ap-levelrow-name text-sm font-semibold text-ink">{levelDisplayName(lvl, levelLabels, t)}</p>
                <p className="ap-levelrow-key text-xs text-ink/50">{t('internalKey', { key: lvl })}</p>
              </div>
              {renamingLevel === lvl ? (
                <form onSubmit={handleLevelRename} className="ap-level-form flex flex-shrink-0 items-center gap-2">
                  <input autoFocus value={levelDraft} onChange={(e) => setLevelDraft(e.target.value)} className="ap-input input w-44" placeholder={t('displayName')} aria-label={t('displayName')} maxLength={40} />
                  <button type="submit" disabled={levelSaving} className="ap-btn ap-btn-primary ap-btn-sm rounded-lg bg-brand-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-600 disabled:opacity-60">{levelSaving ? t('common:saving') : t('common:saveChanges')}</button>
                  <button type="button" onClick={() => setRenamingLevel(null)} className="ap-btn ap-btn-ghost ap-btn-sm rounded-lg px-3 py-1.5 text-xs font-semibold text-ink/60 hover:bg-ink/5">{t('common:cancel')}</button>
                </form>
              ) : (
                <button onClick={() => startLevelRename(lvl)} className="ap-btn ap-btn-secondary ap-btn-sm flex-shrink-0 rounded-md px-2 py-1 text-xs font-semibold text-brand-500 hover:bg-brand-50">
                  <Pencil size={13} className="inline mr-1" /> {t('edit')}
                </button>
              )}
            </div>
          ))}
        </div>
      </section>

      <div className="ap-groups-heading mb-3 mt-6">
        <h2 className="font-display text-sm font-bold text-ink">{t('customGroups')}</h2>
        <p className="mt-1 text-xs text-ink/50">{t('customGroupsDesc')}</p>
      </div>

      <div className="ap-panel mb-4 rounded-xl bg-white p-4 shadow-card">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end">
          <label className="block min-w-0 flex-1">
            <span className="mb-1 block text-xs font-semibold text-ink/60">{t('filters.searchAria')}</span>
            <div className="ap-search relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink/30" />
              <input value={groupQuery} onChange={(e) => setGroupQuery(e.target.value)} placeholder={t('filters.search')} aria-label={t('filters.searchAria')} className="ap-search-input input" />
            </div>
          </label>
          <label className="block min-w-0 lg:w-44">
            <span className="mb-1 block text-xs font-semibold text-ink/60">{t('filters.status')}</span>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="ap-select input w-full">
              <option value="all">{t('filters.all')}</option>
              <option value="active">{t('filters.active')}</option>
              <option value="inactive">{t('filters.inactive')}</option>
            </select>
          </label>
          <label className="block min-w-0 lg:w-52">
            <span className="mb-1 block text-xs font-semibold text-ink/60">{t('filters.sort')}</span>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="ap-select input w-full">
              <option value="name_asc">{t('filters.nameAsc')}</option>
              <option value="name_desc">{t('filters.nameDesc')}</option>
              <option value="students_desc">{t('filters.studentsDesc')}</option>
              <option value="students_asc">{t('filters.studentsAsc')}</option>
              <option value="created_desc">{t('filters.createdDesc')}</option>
              <option value="created_asc">{t('filters.createdAsc')}</option>
            </select>
          </label>
          {(groupQuery || statusFilter !== 'all' || sortBy !== 'name_asc') && (
            <button onClick={() => { setGroupQuery(''); setStatusFilter('all'); setSortBy('name_asc'); }} className="ap-btn ap-btn-ghost rounded-lg px-3 py-2 text-sm font-semibold text-ink/60 hover:bg-ink/5">{t('clearFilters')}</button>
          )}
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-ink/50">
          <span className="inline-flex items-center gap-1 rounded-full bg-ink/[0.04] px-2.5 py-1 font-medium"><Filter size={12} /> {visibleGroups.length} / {groups.length}</span>
          <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2.5 py-1 font-medium text-brand-700">{t('noCustomGroupChip', { count: ungroupedCount })}</span>
        </div>
      </div>
      {groups.length === 0 ? (
        <div className="ap-state rounded-xl bg-white p-10 text-center shadow-card">
          <Users className="mx-auto mb-3 h-12 w-12 text-ink/20" />
          <p className="font-display text-lg font-semibold text-ink">{t('emptyState.title')}</p>
          <p className="mt-1 text-sm text-ink/50">{groupsError ? t('groupsLoadFailedEmpty') : t('emptyState.description')}</p>
          <button onClick={handleOpenCreate} className="ap-btn ap-btn-primary mt-4 mx-auto flex items-center gap-1.5 rounded-lg bg-brand-500 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-600"><Plus size={16} /> {t('createFirstGroup')}</button>
        </div>
      ) : visibleGroups.length === 0 ? (
        <div className="ap-state rounded-xl bg-white p-10 text-center shadow-card">
          <Search className="mx-auto mb-3 h-10 w-10 text-ink/20" />
          <p className="font-display text-lg font-semibold text-ink">{t('noGroupsMatch')}</p>
          <button onClick={() => { setGroupQuery(''); setStatusFilter('all'); }} className="ap-btn ap-btn-secondary mt-4 rounded-lg px-4 py-2 text-sm font-semibold text-brand-500 hover:bg-brand-50">{t('clearFilters')}</button>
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
                {visibleGroups.map((g) => {
                  const stats = groupStats[g.id] || { students: 0, lessons: 0 };
                  const hasDependencies = (membershipCounts[g.id] || 0) > 0 || stats.lessons > 0;
                  return (
                    <tr key={g.id} className="border-b border-ink/5 last:border-0 hover:bg-ink/[0.015]">
                      <td data-label={t('columns.name')} className="px-4 py-3 font-medium text-ink">
                        <button onClick={() => openDetail(g)} className="ap-linkbtn font-medium text-brand-500 hover:underline">{g.name}</button>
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
                          <button onClick={() => openDetail(g)} className="ap-rowbtn rounded-md px-2 py-1 text-xs font-semibold text-ink/60 hover:bg-ink/5">{t('view', { defaultValue: 'View' })}</button>
                          <button onClick={() => handleOpenEdit(g)} className="ap-rowbtn ap-rowbtn-accent rounded-md px-2 py-1 text-xs font-semibold text-brand-500 hover:bg-brand-50" disabled={saving}><Pencil size={13} className="inline mr-1" /> {t('edit')}</button>
                          <button onClick={() => toggleGroupActive(g)} className="ap-rowbtn rounded-md px-2 py-1 text-xs font-semibold text-ink/60 hover:bg-ink/5" disabled={saving}>{g.active ? t('deactivate') : t('activate')}</button>
                          {!hasDependencies ? (
                            <button onClick={() => setDeletingGroup(g)} className="ap-rowbtn ap-rowbtn-danger rounded-md px-2 py-1 text-xs font-semibold text-inactive hover:bg-inactive/10" disabled={saving}><Trash2 size={13} className="inline mr-1" /> {t('delete')}</button>
                          ) : (
                            <span className="ap-delete-disabled flex items-center px-2 py-1 text-xs text-ink/40" title={t('tooltip.cannotDelete')}><Trash2 size={13} className="inline mr-1 opacity-30" /> {t('delete')}</span>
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
      </>) : (<GroupAnalytics tab={gaTab} />)}
      <Dialog open={formOpen} title={editingGroup ? t('editGroup') : t('createGroup')} titleId="group-form-title" onClose={requestCloseForm} panelClass="ap-modal-group max-w-md" initialFocusRef={nameInputRef} busy={saving}>
        <div className="ap-modal-head flex flex-shrink-0 items-center justify-between border-b border-ink/10 px-5 py-4">
          <h2 id="group-form-title" className="font-display text-lg font-bold text-ink">{editingGroup ? t('editGroup') : t('createGroup')}</h2>
          <button ref={closeFormBtnRef} onClick={requestCloseForm} aria-label={t('closeDialog')} className="ap-modal-close rounded-md p-1 text-ink/40 hover:bg-ink/5 hover:text-ink"><X size={18} /></button>
        </div>
        <form onSubmit={handleSave} className="flex min-h-0 flex-1 flex-col">
          <div className="ap-modal-body-scroll min-h-0 flex-1 space-y-4 overflow-y-auto px-5 py-4">
            {formError && <div className="ap-form-error rounded-lg border border-inactive/30 bg-inactive/5 px-3 py-2 text-sm text-inactive">{formError}</div>}
            <div className="ap-form-field">
              <label htmlFor="group-name" className="mb-1 block text-xs font-semibold text-ink/60">{t('form.name')} <span className="text-inactive">*</span></label>
              <input id="group-name" ref={nameInputRef} required value={form.name} onChange={(e) => setFormField({ name: e.target.value })} className="ap-input input" placeholder={t('form.namePlaceholder')} />
            </div>
            <div>
              <label className="ap-check-row flex items-center gap-2 text-sm font-semibold text-ink/70">
                <input type="checkbox" checked={form.active} onChange={(e) => setFormField({ active: e.target.checked })} className="ap-checkbox h-4 w-4 rounded border-ink/30 text-brand-500 focus:ring-brand-500" />
                {t('form.active')}
              </label>
              <p className="ap-check-hint mt-1 text-xs text-ink/50">{t('form.activeHint')}</p>
            </div>
          </div>
          <div className="ap-modal-foot flex flex-shrink-0 justify-end gap-2 border-t border-ink/10 px-5 py-4">
            <button type="button" onClick={requestCloseForm} className="ap-btn ap-btn-ghost rounded-lg px-4 py-2 text-sm font-semibold text-ink/60 hover:bg-ink/5">{t('common:cancel')}</button>
            <button type="submit" disabled={saving} className="ap-btn ap-btn-primary rounded-lg bg-brand-500 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-600 disabled:opacity-60">{saving ? t('common:saving') : editingGroup ? t('common:saveChanges') : t('createGroup')}</button>
          </div>
        </form>
      </Dialog>

      <Dialog open={!!detailGroup} title={detailGroup?.name || ''} titleId="group-detail-title" onClose={closeDetail} panelClass="ap-modal-detail max-w-3xl" initialFocusRef={closeDetailBtnRef} busy={detailBusy}>
        {detailGroup && (
          <>
            <div className="ap-modal-head flex flex-shrink-0 items-start justify-between gap-3 border-b border-ink/10 px-5 py-4">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 id="group-detail-title" className="font-display text-lg font-bold text-ink">{detailGroup.name}</h2>
                  <span className={`ap-group-status ${detailGroup.active ? 'is-active' : 'is-inactive'} inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold`}>
                    {detailGroup.active ? <CheckCircle2 size={12} /> : <XCircle size={12} />}
                    {detailGroup.active ? t('status.active') : t('status.inactive')}
                  </span>
                </div>
                <p className="ap-modal-sub mt-1 text-xs text-ink/50">{t('groupOverviewMeta', { students: roster.length, lessons: (groupStats[detailGroup.id] || {}).lessons || 0, date: new Date(detailGroup.created_at).toLocaleDateString() })}</p>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => handleOpenEdit(detailGroup)} className="ap-btn ap-btn-secondary ap-btn-sm rounded-lg px-3 py-2 text-xs font-semibold text-brand-500 hover:bg-brand-50">{t('editDetails')}</button>
                <button ref={closeDetailBtnRef} onClick={closeDetail} aria-label={t('closeDialog')} className="ap-modal-close rounded-md p-1 text-ink/40 hover:bg-ink/5 hover:text-ink"><X size={18} /></button>
              </div>
            </div>

            <div className="ap-modal-body-scroll min-h-0 flex-1 overflow-y-auto px-5 py-4">
              {detailMessage && (
                <div className={`ap-alert ${detailMessage.ok ? 'ap-alert-success border-green-200 bg-green-50 text-green-800' : 'ap-alert-danger border-red-200 bg-red-50 text-red-700'} mb-3 rounded-lg border px-3 py-2 text-sm`}>
                  {detailMessage.text}
                </div>
              )}

              <div className="ap-detail-toolbar mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="ap-search relative min-w-0 flex-1">
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink/30" />
                  <input value={rosterQuery} onChange={(e) => setRosterQuery(e.target.value)} placeholder={t('searchStudents')} aria-label={t('searchStudentsAria')} className="ap-search-input input" />
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button onClick={() => { setPickerOpen((v) => !v); setPickerQuery(''); setPickerSelected([]); setPickerFilter('all'); }} className="ap-btn ap-btn-primary ap-btn-sm flex items-center gap-1.5 rounded-lg bg-brand-500 px-3 py-2 text-xs font-semibold text-white hover:bg-brand-600">
                    <Plus size={14} /> {t('addStudentsTitle')}
                  </button>
                </div>
              </div>

              {pickerOpen && (
                <div className="ap-panel mb-4 rounded-xl border border-brand-100 bg-brand-50/30 p-4">
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold text-ink">{t('addStudentsTitle')}</h3>
                    <button onClick={() => { setPickerOpen(false); setPickerSelected([]); }} className="ap-btn ap-btn-ghost ap-btn-sm rounded-md px-2 py-1 text-xs font-semibold text-ink/60 hover:bg-ink/5"><ArrowLeft size={14} className="inline mr-1" />{t('backToRoster')}</button>
                  </div>
                  <div className="grid gap-3 md:grid-cols-[1fr_220px]">
                    <div className="ap-search relative">
                      <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink/30" />
                      <input value={pickerQuery} onChange={(e) => setPickerQuery(e.target.value)} placeholder={t('searchStudents')} aria-label={t('searchStudentsAria')} className="ap-search-input input" />
                    </div>
                    <label className="block">
                      <span className="sr-only">{t('pickerFilterLabel')}</span>
                      <select value={pickerFilter} onChange={(e) => setPickerFilter(e.target.value)} className="ap-select input w-full">
                        <option value="all">{t('pickerFilterAll')}</option>
                        <option value="ungrouped">{t('pickerFilterUngrouped')}</option>
                        {LEVELS.map((lvl) => <option key={lvl} value={`level:${lvl}`}>{t('pickerFilterLevel', { level: levelDisplayName(lvl, levelLabels, t) })}</option>)}
                      </select>
                    </label>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                    <label className="inline-flex items-center gap-2 text-xs font-semibold text-ink/70">
                      <input type="checkbox" checked={allVisiblePickerSelected} onChange={toggleAllVisiblePicker} className="ap-checkbox h-4 w-4 rounded border-ink/30 text-brand-500 focus:ring-brand-500" />
                      {t('selectAllVisible')}
                    </label>
                    <span className="text-xs text-ink/60">{t('selectedCount', { count: pickerSelected.length })}</span>
                  </div>
                  {candidates.length === 0 ? (
                    <div className="ap-list-empty mt-3 rounded-xl border border-ink/10 p-6 text-center"><p className="text-sm font-semibold text-ink">{t('allAlreadyInGroup')}</p></div>
                  ) : (
                    <div className="mt-3 max-h-72 space-y-2 overflow-y-auto pr-1">
                      {candidates.map((s) => (
                        <label key={s.id} className="ap-pickrow flex cursor-pointer items-center gap-3 rounded-lg border border-ink/10 p-3 hover:bg-ink/[0.015]">
                          <input type="checkbox" checked={pickerSelected.includes(s.id)} onChange={() => togglePickerStudent(s.id)} aria-label={t('selectStudentAria', { student: studentDisplayName(s) })} className="ap-checkbox h-4 w-4 rounded border-ink/30 text-brand-500 focus:ring-brand-500" />
                          <div className="min-w-0 flex-1">
                            <p className="ap-listrow-name text-sm font-semibold text-ink">{studentDisplayName(s)}</p>
                            <p className="ap-listrow-meta text-xs text-ink/50">{s.group_id ? t('currentlyIn', { group: groupNameById[String(s.group_id)] || s.group_id }) : t('noGroup')}{' • '}{levelDisplayName(s.level, levelLabels, t)}</p>
                          </div>
                        </label>
                      ))}
                    </div>
                  )}
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-ink/10 pt-3">
                    <button onClick={() => setPickerSelected([])} className="ap-btn ap-btn-ghost ap-btn-sm rounded-lg px-3 py-2 text-xs font-semibold text-ink/60 hover:bg-ink/5">{t('clear')}</button>
                    <button onClick={startBulkAssignment} disabled={detailBusy || pickerSelected.length === 0} className="ap-btn ap-btn-primary ap-btn-sm rounded-lg bg-brand-500 px-4 py-2 text-xs font-semibold text-white hover:bg-brand-600 disabled:opacity-60">{detailBusy ? t('common:saving') : t('assignTo', { group: detailGroup.name })}</button>
                  </div>
                </div>
              )}
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-ink/10 bg-ink/[0.02] px-3 py-2">
                <label className="inline-flex items-center gap-2 text-xs font-semibold text-ink/70">
                  <input type="checkbox" checked={allVisibleRosterSelected} onChange={toggleAllVisibleRoster} className="ap-checkbox h-4 w-4 rounded border-ink/30 text-brand-500 focus:ring-brand-500" />
                  {t('selectAllVisible')}
                </label>
                <span className="text-xs text-ink/60">{t('selectedRosterCount', { count: rosterSelected.length })}</span>
              </div>

              {rosterSelected.length > 0 && (
                <div className="ap-panel mb-3 flex flex-wrap items-center gap-2 rounded-lg border border-ink/10 bg-white p-3">
                  <span className="text-xs font-semibold text-ink/60">{t('bulkActions')}</span>
                  <select value={bulkMoveTarget} onChange={(e) => setBulkMoveTarget(e.target.value)} className="ap-select input w-auto min-w-[180px] text-xs" aria-label={t('moveSelectedTo')}>
                    <option value="">{t('moveSelectedTo')}</option>
                    {activeDestinations.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}
                  </select>
                  <button onClick={startBulkMove} disabled={detailBusy || !bulkMoveTarget} className="ap-btn ap-btn-secondary ap-btn-sm rounded-lg px-3 py-2 text-xs font-semibold text-brand-500 hover:bg-brand-50 disabled:opacity-60">{t('moveCount', { count: rosterSelected.length })}</button>
                  <button onClick={startBulkRemove} disabled={detailBusy} className="ap-btn ap-btn-ghost ap-btn-sm rounded-lg px-3 py-2 text-xs font-semibold text-inactive hover:bg-inactive/10 disabled:opacity-60">{t('removeSelected')}</button>
                  <button onClick={() => setRosterSelected([])} className="ap-btn ap-btn-ghost ap-btn-sm rounded-lg px-3 py-2 text-xs font-semibold text-ink/60 hover:bg-ink/5">{t('clear')}</button>
                </div>
              )}

              {visibleRoster.length === 0 ? (
                <div className="ap-list-empty rounded-xl border border-ink/10 p-8 text-center">
                  <Users className="mx-auto mb-2 h-8 w-8 text-ink/20" />
                  <p className="text-sm font-semibold text-ink">{roster.length === 0 ? t('noStudentsYet') : t('noStudentsMatch')}</p>
                  <p className="mt-1 text-xs text-ink/50">{roster.length === 0 ? t('addStudentsHint') : t('tryDifferentName')}</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {visibleRoster.map((s) => (
                    <div key={s.id} className="ap-listrow flex flex-wrap items-center gap-3 rounded-lg border border-ink/10 p-3">
                      <input type="checkbox" checked={selectedRosterIds.has(String(s.id))} onChange={() => toggleRosterStudent(s.id)} aria-label={t('selectStudentAria', { student: studentDisplayName(s) })} className="ap-checkbox h-4 w-4 rounded border-ink/30 text-brand-500 focus:ring-brand-500" />
                      <div className="ap-listrow-main min-w-0 flex-1">
                        <p className="ap-listrow-name text-sm font-semibold text-ink">{studentDisplayName(s)}</p>
                        <p className="ap-listrow-meta text-xs text-ink/50">{levelDisplayName(s.level, levelLabels, t)}</p>
                      </div>
                      <select
                        value=""
                        aria-label={t('moveStudentAria', { student: studentDisplayName(s) })}
                        onChange={(e) => {
                          const target = e.target.value === 'none' ? null : e.target.value;
                          if (target || e.target.value === 'none') startTransfer(s, target);
                          e.target.value = '';
                        }}
                        disabled={detailBusy}
                        className="ap-select input w-40 flex-shrink-0 text-xs"
                      >
                        <option value="">{t('moveTo')}</option>
                        <option value="none">{t('noGroup')}</option>
                        {activeDestinations.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}
                      </select>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </Dialog>

      {deletingGroup && (
        <ConfirmDialogLocal
          title={t('confirm.deleteTitle', { name: deletingGroup.name })}
          message={t('confirm.deleteMessage')}
          confirmLabel={t('common:delete')}
          tone="danger"
          onConfirm={handleDelete}
          onCancel={() => setDeletingGroup(null)}
        />
      )}

      {confirmAction && (
        <ConfirmDialogLocal
          title={confirmAction.title}
          message={confirmAction.message}
          confirmLabel={confirmAction.confirmLabel}
          tone={confirmAction.tone || 'primary'}
          busy={detailBusy}
          onConfirm={runConfirmed}
          onCancel={() => !detailBusy && setConfirmAction(null)}
        />
      )}

      {pendingCloseForm && (
        <ConfirmDialogLocal
          title={t('unsavedTitle')}
          message={t('unsavedMessage')}
          confirmLabel={t('discard')}
          tone="danger"
          onConfirm={() => { setPendingCloseForm(false); setFormOpen(false); setEditingGroup(null); setFormDirty(false); setFormError(''); }}
          onCancel={() => setPendingCloseForm(false)}
        />
      )}
    </div>
  );
}
