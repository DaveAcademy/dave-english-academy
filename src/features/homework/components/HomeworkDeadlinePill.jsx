// HomeworkDeadlinePill.jsx
// Prominent deadline indicator with overdue state.
import { useTranslation } from 'react-i18next';
import { Clock, AlertTriangle } from 'lucide-react';

export default function HomeworkDeadlinePill({ deadline, overdue, compact = false }) {
  const { t } = useTranslation('homework');

  if (!deadline) return null;

  const [y, m, d] = deadline.split('-').map(Number);
  const due = new Date(y, m - 1, d);
  const today = new Date();
  const todayLocal = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const isOverdue = overdue ?? (todayLocal > due);

  if (compact) {
    return (
      <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ${isOverdue ? 'bg-inactive/10 text-inactive' : 'bg-ink/5 text-ink/60'}`}>
        <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
        {isOverdue ? t('dueDateOverdue', { date: deadline }) : t('due', { date: deadline })}
      </span>
    );
  }

  return (
    <div className={`flex items-center gap-2 rounded-xl p-3 ${isOverdue ? 'border-inactive/20 bg-inactive/5 text-inactive' : 'border-ink/10 bg-white'}`}>
      <div className={`flex-shrink-0 rounded-full p-2 ${isOverdue ? 'bg-inactive/10 text-inactive' : 'bg-ink/5 text-ink/60'}`}>
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
      </div>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-ink/40">{t('deadlineLabel')}</p>
        <p className={`font-display text-base font-bold ${isOverdue ? 'text-inactive' : 'text-ink'}`}>
          {isOverdue ? t('dueDateOverdue', { date: deadline }) : t('due', { date: deadline })}
        </p>
        {isOverdue && <p className="mt-0.5 text-xs font-medium text-inactive">{t('deadlinePassedWarning')}</p>}
      </div>
    </div>
  );
}
