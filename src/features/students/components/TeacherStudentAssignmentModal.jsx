import { useEffect, useState } from 'react';
import { X, Trash2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { listTeachers, getTeacherStudentAssignments, addTeacherStudentAssignment, removeTeacherStudentAssignment } from '../../../lib/storageBridge';

export default function TeacherStudentAssignmentModal({ student, onClose }) {
  const { t } = useTranslation(['students','common']);
  const [teachers, setTeachers] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [teacherId, setTeacherId] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  const load = async () => {
    const [ts, as] = await Promise.all([listTeachers(), getTeacherStudentAssignments()]);
    setTeachers(ts || []);
    setAssignments((as || []).filter(a => String(a.student_id) === String(student.id)));
  };
  useEffect(() => { load().catch(e => setErr(e.message || 'Error')); }, [student.id]);
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') { e.stopPropagation(); onClose?.(); } };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  const add = async () => {
    if (!teacherId) return;
    setBusy(true); setErr('');
    try { await addTeacherStudentAssignment(teacherId, student.id); setTeacherId(''); await load(); }
    catch(e){ setErr(e.message || 'Error'); } finally { setBusy(false); }
  };
  const remove = async (id) => {
    setBusy(true); setErr('');
    try { await removeTeacherStudentAssignment(id); await load(); }
    catch(e){ setErr(e.message || 'Error'); } finally { setBusy(false); }
  };

  return (
    <div className="ap-overlay fixed inset-0 z-30 flex items-end justify-center bg-ink/40 sm:items-center sm:p-4" onMouseDown={(e) => { if (e.target === e.currentTarget && !busy) onClose?.(); }}>
      <div role="dialog" aria-modal="true" aria-labelledby="teacher-access-title" tabIndex={-1} className="ap-modal w-full max-w-lg overflow-y-auto rounded-t-2xl bg-white shadow-xl outline-none sm:rounded-2xl">
        <div className="flex items-center justify-between border-b border-ink/10 px-5 py-4">
          <div>
            <h2 id="teacher-access-title" className="font-display text-lg font-bold text-ink">{t('teacherAccessTitle', { defaultValue: 'Teacher access' })}</h2>
            <p className="text-xs text-ink/55">{student.real_name} · {t('teacherAccessHint', { defaultValue: 'For students with no academic level, grant access explicitly per teacher.' })}</p>
          </div>
          <button type="button" onClick={onClose} aria-label={t('common:close', { defaultValue: 'Close' })} className="ap-modal-close rounded-md p-1 text-ink/40 hover:bg-ink/5"><X className="h-5 w-5" /></button>
        </div>
        <div className="space-y-4 px-5 py-4">
          {err && <div className="rounded-lg border border-inactive/30 bg-inactive/5 px-3 py-2 text-sm text-inactive">{err}</div>}
          <div className="flex gap-2">
            <select aria-label={t('selectTeacher', { defaultValue: 'Select teacher' })} value={teacherId} onChange={e=>setTeacherId(e.target.value)} className="input flex-1">
              <option value="">{t('selectTeacher', { defaultValue: 'Select teacher' })}</option>
              {teachers.map(tc => <option key={tc.id} value={tc.id}>{tc.full_name || tc.email || tc.id}</option>)}
            </select>
            <button onClick={add} disabled={busy || !teacherId} className="rounded-lg bg-brand-500 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-600 disabled:opacity-60">{t('common:add', { defaultValue: 'Add' })}</button>
          </div>
          <div className="space-y-2">
            {assignments.length === 0 ? <p className="text-sm text-ink/50">{t('noTeacherAssignments', { defaultValue: 'No teacher assigned yet.' })}</p> :
              assignments.map(a => {
                const tc = teachers.find(x => String(x.id) === String(a.teacher_id));
                return (
                  <div key={a.id} className="flex items-center justify-between rounded-lg border border-ink/10 px-3 py-2">
                    <span className="text-sm text-ink">{tc?.full_name || tc?.email || a.teacher_id}</span>
                    <button onClick={()=>remove(a.id)} disabled={busy} className="rounded-md p-1.5 text-inactive hover:bg-inactive/10" aria-label={t('common:remove', { defaultValue: 'Remove' })}><Trash2 className="h-4 w-4" /></button>
                  </div>
                );
              })}
          </div>
        </div>
      </div>
    </div>
  );
}
