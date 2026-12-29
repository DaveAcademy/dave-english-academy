import { useState, useMemo, useCallback, useEffect } from 'react';
import { Calendar, Clock, History, ShieldAlert, RefreshCw, Users, AlertTriangle, CheckCircle2 } from 'lucide-react';
import {
  previewBillingAdjustment,
  getBillingAdjustmentBatches,
  getStudentBillingScheduleVersions,
  createBillingAdjustmentBatch,
  reverseBillingAdjustmentBatch,
} from '../../../lib/storageBridge';
import { LEVELS, levelToken } from '../../../lib/levels';
import { formatDateOnly, todayISO } from '../../../utils/date';
import { formatUZS } from '../../../utils/format';

const DUE_SOON_DAYS = 5;

function daysFromToday(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  const target = Date.UTC(y, m - 1, d);
  const now = new Date();
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((target - today) / 86400000);
}

function addDaysISO(iso, days) {
  const d = new Date(Date.UTC(...iso.split('-').map(Number)));
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export default function HolidayAdjustment({ students, t, currentUserId }) {
  const [mode, setMode] = useState('preview'); // 'preview' | 'history'
  const [selectionMode, setSelectionMode] = useState('all'); // 'all' | 'custom' | 'level'
  const [levelFilter, setLevelFilter] = useState('');
  const [customIds, setCustomIds] = useState(new Set());
  const [holidayStart, setHolidayStart] = useState('');
  const [holidayEnd, setHolidayEnd] = useState('');
  const [adjustmentDays, setAdjustmentDays] = useState('10');
  const [reason, setReason] = useState('');
  const [preview, setPreview] = useState(null);
  const [confirming, setConfirming] = useState(false);
  const [creating, setCreating] = useState(false);
  const [batches, setBatches] = useState([]);
  const [scheduleVersions, setScheduleVersions] = useState({});
  const [reversingBatch, setReversingBatch] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const activeStudents = useMemo(
    () => [...students].filter((s) => s.status === 'Active').sort((a, b) => a.real_name.localeCompare(b.real_name)),
    [students],
  );

  const eligibleCandidateIds = useMemo(() => {
    if (selectionMode === 'all') return activeStudents.map((s) => s.id);
    if (selectionMode === 'level') return activeStudents.filter((s) => s.level === levelFilter).map((s) => s.id);
    return [...customIds].filter((id) => activeStudents.some((s) => s.id === id));
  }, [selectionMode, levelFilter, customIds, activeStudents]);

  const handlePreview = useCallback(async () => {
    setError('');
    if (!holidayStart || !holidayEnd || !adjustmentDays || !reason.trim()) {
      setError(t('payments:holidayFieldsRequired'));
      return;
    }
    const days = Number(adjustmentDays);
    if (!Number.isInteger(days) || days <= 0) {
      setError(t('payments:holidayDaysPositive'));
      return;
    }
    if (new Date(holidayEnd) < new Date(holidayStart)) {
      setError(t('payments:holidayEndBeforeStart'));
      return;
    }
    try {
      const result = await previewBillingAdjustment({
        studentIds: eligibleCandidateIds,
        holidayStart,
        holidayEnd,
        adjustmentDays: days,
      });
      setPreview(result);
      setSuccess('');
    } catch (e) {
      setError(e.message || String(e));
    }
  }, [eligibleCandidateIds, holidayStart, holidayEnd, adjustmentDays, reason, t]);

  const handleCreate = useCallback(async () => {
    if (!preview || preview.length === 0) {
      setError(t('payments:holidayNoPreview'));
      return;
    }
    const applied = preview.filter((r) => r.eligible);
    if (applied.length === 0) {
      setError(t('payments:holidayNoEligible'));
      return;
    }
    setConfirming(false);
    setCreating(true);
    setError('');
    try {
      const idempotencyKey = crypto.randomUUID();
      const result = await createBillingAdjustmentBatch({
        studentIds: applied.map((r) => r.student_id),
        holidayStart,
        holidayEnd,
        adjustmentDays: Number(adjustmentDays),
        reason: reason.trim(),
        idempotencyKey,
      });
      // result is an array of per-student rows
      const created = Array.isArray(result) ? result : [result];
      setSuccess(t('payments:holidayCreated', { count: created.filter((r) => r.applied).length }));
      setPreview(null);
      setCreating(false);
      await loadBatches();
    } catch (e) {
      setCreating(false);
      setError(e.message || String(e));
    }
  }, [preview, holidayStart, holidayEnd, adjustmentDays, reason, t]);

  const handleReverse = useCallback(async (batchId) => {
    if (!window.confirm(t('payments:holidayReverseConfirm'))) return;
    setReversingBatch(batchId);
    setError('');
    try {
      const idempotencyKey = crypto.randomUUID();
      const result = await reverseBillingAdjustmentBatch({ batchId, idempotencyKey });
      const row = Array.isArray(result) ? result[0] : result;
      setReversingBatch(null);
      if (row && row.reversed) {
        setSuccess(t('payments:holidayReversed'));
      } else {
        setError(t('payments:holidayReverseBlocked'));
      }
      await loadBatches();
    } catch (e) {
      setReversingBatch(null);
      setError(e.message || String(e));
    }
  }, [t]);

  const loadBatches = useCallback(async () => {
    try {
      const data = await getBillingAdjustmentBatches();
      setBatches(data || []);
    } catch (e) {
      setBatches([]);
    }
  }, []);

  useEffect(() => {
    loadBatches();
  }, [loadBatches]);

  const loadSchedule = useCallback(async (studentId) => {
    try {
      const data = await getStudentBillingScheduleVersions(studentId);
      setScheduleVersions((prev) => ({ ...prev, [studentId]: data || [] }));
    } catch (e) {
      setScheduleVersions((prev) => ({ ...prev, [studentId]: [] }));
    }
  }, []);

  const candidateStudents = useMemo(() => {
    const byId = Object.fromEntries(activeStudents.map((s) => [s.id, s]));
    return eligibleCandidateIds.map((id) => byId[id]).filter(Boolean);
  }, [eligibleCandidateIds, activeStudents]);

  const excludedCount = preview ? preview.filter((r) => !r.eligible).length : 0;
  const appliedCount = preview ? preview.filter((r) => r.eligible).length : 0;

  const toggleCustom = (id) => {
    const next = new Set(customIds);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setCustomIds(next);
  };

  return (
    <div className="space-y-4">
      <header className="ap-pagehead mb-2 sm:mb-3 flex items-start justify-between gap-3">
        <div>
          <h1 className="font-display text-lg font-bold text-ink sm:text-xl">{t('payments:holidayTitle')}</h1>
          <p className="mt-1 text-sm text-ink/50">{t('payments:holidaySubtitle')}</p>
        </div>
        {mode === 'preview' && (
          <button
            onClick={() => { setMode('history'); loadBatches(); }}
            className="shrink-0 text-xs text-ink/40 hover:text-ink flex items-center gap-1"
            aria-label={t('payments:holidayHistory')}
          >
            <History size={14} /> {t('payments:holidayHistory')}
          </button>
        )}
      </header>

      {error && <div className="rounded-lg border border-inactive/30 bg-inactive/5 px-4 py-3 text-sm text-inactive" role="alert">{error}</div>}
      {success && <div className="rounded-lg border border-active/20 bg-active/5 px-4 py-3 text-sm text-active" role="status">{success}</div>}

      {mode === 'preview' ? (
        <section className="rounded-xl border border-ink/[0.06] bg-white p-4 sm:p-5 shadow-card">
          <div className="mb-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs text-ink/50 mb-1">{t('payments:holidaySelection')}</label>
              <div className="space-y-1">
                {['all', 'level', 'custom'].map((k) => (
                  <label key={k} className="flex items-center gap-2 cursor-pointer text-sm">
                    <input
                      type="radio"
                      checked={selectionMode === k}
                      onChange={() => setSelectionMode(k)}
                      className="h-4 w-4 rounded border-ink/20 text-brand-600"
                      aria-label={k}
                    />
                    {k === 'all' ? t('payments:holidaySelectAll') : k === 'level' ? t('payments:holidaySelectLevel') : t('payments:holidaySelectCustom')}
                  </label>
                ))}
              </div>
              {selectionMode === 'level' && (
                <select
                  value={levelFilter}
                  onChange={(e) => setLevelFilter(e.target.value)}
                  className="mt-1 ap-select input w-full min-h-[40px]"
                  aria-label={t('payments:holidayLevelFilter')}
                >
                  <option value="">{t('payments:allLevels')}</option>
                  {LEVELS.map((lvl) => (
                    <option key={lvl} value={lvl}>{t('payments:levelOption', { level: levelToken(lvl) })}</option>
                  ))}
                </select>
              )}
              {selectionMode === 'custom' && (
                <div className="mt-2 max-h-48 overflow-y-auto border border-ink/10 rounded-lg p-2 space-y-1">
                  {candidateStudents.map((s) => (
                    <label key={s.id} className="flex items-center gap-2 cursor-pointer text-sm">
                      <input
                        type="checkbox"
                        checked={customIds.has(s.id)}
                        onChange={() => toggleCustom(s.id)}
                        className="h-4 w-4 rounded border-ink/20 text-brand-600"
                        aria-label={s.real_name}
                      />
                      {s.real_name} (Level {levelToken(s.level)})
                    </label>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-1">
              <label className="block text-xs text-ink/50 mb-1">{t('payments:holidayStart')}</label>
              <input
                type="date"
                value={holidayStart}
                onChange={(e) => setHolidayStart(e.target.value)}
                className="ap-input w-full min-h-[40px]"
                aria-label={t('payments:holidayStart')}
              />
              <label className="block text-xs text-ink/50 mt-2 mb-1">{t('payments:holidayEnd')}</label>
              <input
                type="date"
                value={holidayEnd}
                onChange={(e) => setHolidayEnd(e.target.value)}
                className="ap-input w-full min-h-[40px]"
                aria-label={t('payments:holidayEnd')}
              />
              <label className="block text-xs text-ink/50 mt-2 mb-1">{t('payments:holidayDays')}</label>
              <input
                type="number"
                value={adjustmentDays}
                onChange={(e) => setAdjustmentDays(e.target.value)}
                min="1"
                className="ap-input w-full min-h-[40px]"
                aria-label={t('payments:holidayDays')}
              />
            </div>

            <div className="space-y-1 flex flex-col justify-end">
              <label className="block text-xs text-ink/50 mb-1">{t('payments:holidayReason')}</label>
              <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                rows={3}
                className="ap-input w-full min-h-[64px]"
                aria-label={t('payments:holidayReason')}
              />
              <button
                onClick={handlePreview}
                disabled={creating}
                className="mt-2 w-full rounded-lg bg-brand-600 py-2 text-sm font-semibold text-white disabled:opacity-50 min-h-[40px]"
              >
                {creating ? t('payments:holidayCreating') : t('payments:holidayPreview')}
              </button>
            </div>
          </div>

          {preview && (
            <div className="mt-4">
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <h3 className="text-[11px] font-bold uppercase tracking-widest text-ink/40">{t('payments:holidayPreviewTitle')}</h3>
                  <p className="text-sm text-ink/50">
                    {t('payments:holidayPreviewStats', { total: preview.length, eligible: appliedCount, excluded: excludedCount })}
                  </p>
                </div>
              </div>
              <div className="rounded-xl border border-ink/10 bg-white overflow-hidden max-h-[400px] overflow-y-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="bg-ink/5">
                      <th className="p-3 text-ink/50 font-semibold">{t('payments:colStudent')}</th>
                      <th className="p-3 text-ink/50 font-semibold">{t('payments:colLevel')}</th>
                      <th className="p-3 text-ink/50 font-semibold">{t('payments:colCurrentDue')}</th>
                      <th className="p-3 text-ink/50 font-semibold">{t('payments:colProposedDue')}</th>
                      <th className="p-3 text-ink/50 font-semibold">{t('payments:colRecurringDay')}</th>
                      <th className="p-3 text-ink/50 font-semibold">{t('payments:colNextThree')}</th>
                      <th className="p-3 text-ink/50 font-semibold">{t('payments:colStatus')}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ink/10">
                    {preview.map((r) => {
                      const s = candidateStudents.find((x) => x.id === r.student_id);
                      return (
                        <tr key={r.student_id} className={r.eligible ? '' : 'bg-inactive/20'}>
                          <td className="p-3 text-ink">{s ? s.real_name : t('payments:colUnknown')}</td>
                          <td className="p-3 text-ink/60">{s ? levelToken(s.level) : '-'}</td>
                          <td className="p-3 text-ink/60">{r.current_next_due ? formatDateOnly(r.current_next_due) : '-'}</td>
                          <td className={`p-3 font-medium ${r.eligible ? 'text-active' : 'text-inactive'}`}>
                            {r.proposed_first_due ? formatDateOnly(r.proposed_first_due) : '-'}
                          </td>
                          <td className="p-3 text-ink/60">{r.proposed_recurring_day ? r.proposed_recurring_day : '-'}</td>
                          <td className="p-3 text-ink/40">
                            {(r.proposed_next_3 || []).map((d, i) => (i > 0 ? ' → ' : '') + formatDateOnly(d)).join('') || '-'}
                          </td>
                          <td className="p-3">
                            {r.eligible ? (
                              <span className="inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-bold text-active border-active/20 bg-active/10">
                                {t('payments:holidayEligible')}
                              </span>
                            ) : (
                              <span className="inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-bold text-inactive border-inactive/20 bg-inactive/10">
                                {t('payments:holidayExcluded')}
                              </span>
                            )}
                            {r.exclusion_reason && <p className="mt-0.5 text-[10px] text-inactive">{r.exclusion_reason}</p>}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              {appliedCount > 0 && !confirming && !creating && (
                <div className="mt-3 rounded-lg border border-brand-100 bg-brand-5 p-3">
                  <p className="text-sm text-brand-900">
                    {t('payments:holidayConfirmNotice', { count: appliedCount, days: adjustmentDays })}
                  </p>
                  <button
                    onClick={handleCreate}
                    disabled={creating}
                    className="mt-2 w-full rounded-lg bg-brand-600 py-2 text-sm font-semibold text-white disabled:opacity-50 min-h-[40px]"
                  >
                    {creating ? t('payments:holidayCreating') : t('payments:holidayApplyAdjustment')}
                  </button>
                </div>
              )}
            </div>
          )}
        </section>
      ) : (
        <section className="rounded-xl border border-ink/[0.06] bg-white p-4 sm:p-5 shadow-card">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="text-[11px] font-bold uppercase tracking-widest text-ink/40">{t('payments:holidayHistoryTitle')}</h3>
              <p className="text-sm text-ink/50">{t('payments:holidayHistorySubtitle')}</p>
            </div>
            <button
              onClick={() => setMode('preview')}
              className="text-xs text-ink/40 hover:text-ink flex items-center gap-1"
              aria-label={t('payments:holidayBackToPreview')}
            >
              <Users size={14} /> {t('payments:holidayBackToPreview')}
            </button>
          </div>
          <div className="rounded-xl border border-ink/10 overflow-hidden max-h-[520px] overflow-y-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-ink/5">
                  <th className="p-3 text-ink/50 font-semibold">{t('payments:colHoliday')}</th>
                  <th className="p-3 text-ink/50 font-semibold">{t('payments:colDays')}</th>
                  <th className="p-3 text-ink/50 font-semibold">{t('payments:colApplied')}</th>
                  <th className="p-3 text-ink/50 font-semibold">{t('payments:colStatus')}</th>
                  <th className="p-3 text-ink/50 font-semibold text-right">{t('payments:colCreated')}</th>
                  <th className="p-3 text-ink/50 font-semibold text-right">{t('payments:colAction')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/10">
                {batches.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="p-6 text-center text-ink/40">{t('payments:holidayNoBatches')}</td>
                  </tr>
                ) : (
                  batches.map((b) => (
                    <tr key={b.id}>
                      <td className="p-3 text-ink">
                        <div className="font-medium">{formatDateOnly(b.holiday_start)} → {formatDateOnly(b.holiday_end)}</div>
                        <p className="mt-0.5 text-xs text-ink/50 truncate max-w-xs">{b.reason}</p>
                      </td>
                      <td className="p-3 text-ink/60">{b.adjustment_days}</td>
                      <td className="p-3 text-ink/60">{b.applied_count}</td>
                      <td className="p-3">
                        <span
                          className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-bold ${
                            b.status === 'active'
                              ? 'text-active border-active/20 bg-active/10'
                              : b.status === 'reversed'
                                ? 'text-inactive border-inactive/20 bg-inactive/10'
                                : 'text-ink border-ink/20 bg-white'
                          }`}
                        >
                          {b.status === 'active' ? t('payments:holidayStatusActive') : b.status === 'reversed' ? t('payments:holidayStatusReversed') : t('payments:holidayStatusSuperseded')}
                        </span>
                      </td>
                      <td className="p-3 text-ink/40 text-right">{formatDateOnly(b.created_at.slice(0, 10))}</td>
                      <td className="p-3 text-right">
                        {b.status === 'active' && !reversingBatch && b.applied_count > 0 ? (
                          <button
                            onClick={() => handleReverse(b.id)}
                            disabled={reversingBatch === b.id}
                            className="text-xs text-inactive hover:text-inactive underline underline-offset-2"
                            aria-label={t('payments:holidayReverse')}
                          >
                            {reversingBatch === b.id ? t('payments:holidayReversing') : t('payments:holidayReverse')}
                          </button>
                        ) : b.status === 'active' && b.applied_count === 0 ? (
                          <span className="text-xs text-inactive">{t('payments:holidayNotReversible')}</span>
                        ) : (
                          <span className="text-xs text-inactive">{t('payments:holidayAlreadyReversed')}</span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
