// HomeworkFilters.jsx
// Unified filter toolbar for the student homework dashboard.
import { useTranslation } from 'react-i18next';
import { Search, X, RefreshCw } from 'lucide-react';

export default function HomeworkFilters({
  query,
  setQuery,
  statusFilter,
  setStatusFilter,
  levelFilter,
  setLevelFilter,
  typeFilter,
  setTypeFilter,
  sortBy,
  setSortBy,
  resultCount,
  onReset,
  filtersActive,
}) {
  const { t } = useTranslation(['homework', 'common']);

  const STATUS_OPTIONS = [
    { value: 'all', labelKey: 'filterAll' },
    { value: 'overdue', labelKey: 'filterOverdue' },
    { value: 'notSubmitted', labelKey: 'filterNotStarted' },
    { value: 'submitted', labelKey: 'filterSubmitted' },
    { value: 'underReview', labelKey: 'journeyReviewing' },
    { value: 'needsCorrection', labelKey: 'journeyNeedsCorrection' },
    { value: 'graded', labelKey: 'filterGraded' },
  ];

  const TYPE_OPTIONS = [
    { value: 'all', labelKey: 'filterAllTypes' },
    { value: 'lesson', labelKey: 'lessonHomeworkTitle' },
    { value: 'teacher', labelKey: 'teacherHomeworkTitle' }
  ];

  const LEVEL_OPTIONS = ['A', 'A1', 'B', 'C'];

  const SORT_OPTIONS = [
    { value: 'dueDate', labelKey: 'sortByDueDate' },
    { value: 'title', labelKey: 'sortByTitle' },
    { value: 'status', labelKey: 'sortByStatus' },
  ];

  return (
    <div className="lessons-toolbar mt-4 rounded-xl border border-ink/[0.06] bg-white p-3 shadow-card">
      <div className="flex flex-wrap items-center gap-2">
        <label className="flex min-w-[10rem] flex-1 items-center gap-2 rounded-lg border border-ink/10 bg-ink/[0.02] px-3 py-2">
          <svg className="flex-shrink-0 h-5 w-5 text-ink/40" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('searchPlaceholder')}
            className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-ink/40"
            aria-label={t('searchPlaceholder')}
          />
          {query && (
            <button type="button" onClick={() => setQuery('')} className="flex-shrink-0 text-ink/40 hover:text-ink" aria-label={t('common:search')}>
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          )}
        </label>

        <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="input w-auto py-2 text-sm" aria-label={t('filterByType')}>
          <option value="all">{t('filterAllTypes')}</option>
          {TYPE_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>{t(opt.labelKey)}</option>
          ))}
        </select>

        <select value={levelFilter} onChange={(e) => setLevelFilter(e.target.value)} className="input w-auto py-2 text-sm" aria-label={t('allMonths')}>
          <option value="all">{t('allMonths')}</option>
          {['A', 'A1', 'B', 'C'].map((m) => (
            <option key={m} value={m}>{t('monthN', { n: m })}</option>
          ))}
        </select>

        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="input w-auto py-2 text-sm" aria-label={t('common:allStatuses')}>
          <option value="all">{t('common:allStatuses')}</option>
          {[
            { value: 'completed', key: 'filterCompleted' },
            { value: 'in_progress', key: 'filterInProgress' },
            { value: 'not_started', key: 'filterNotStarted' },
          ].map(({ value, key }) => (
            <option key={value} value={value}>{t(key)}</option>
          ))}
        </select>

        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="input w-auto py-2 text-sm" aria-label={t('sortBy')}>
          <option value="dueDate">{t('sortByDueDate')}</option>
          <option value="title">{t('sortByTitle')}</option>
          <option value="status">{t('sortByStatus')}</option>
        </select>

        {filtersActive && (
          <button
            type="button"
            onClick={() => { setQuery(''); setStatusFilter('all'); setLevelFilter('all'); setTypeFilter('all'); setSortBy('dueDate'); }}
            className="flex items-center gap-1 rounded-lg border border-ink/10 px-3 py-2 text-xs font-semibold text-ink/60 transition-colors hover:bg-ink/5"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg> {t('resetFilters')}
          </button>
        )}
      </div>

      {/* Status chips + result count */}
      <div className="mt-2 flex items-center gap-2">
        <div className="flex flex-1 gap-1 overflow-x-auto pb-0.5" role="group" aria-label={t('common:allStatuses')}>
          <button
            type="button"
            onClick={() => setStatusFilter('all')}
            className={`flex-shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
              statusFilter === 'all' ? 'bg-brand-600 text-white' : 'bg-ink/5 text-ink/60 hover:bg-ink/10'
            }`}
          >
            {t('common:allStatuses')} ({'0'})
          </button>
          {[
            { value: 'completed', key: 'filterCompleted' },
            { value: 'in_progress', key: 'filterInProgress' },
            { value: 'not_started', key: 'filterNotStarted' },
          ].map(({ value, key }) => (
            <button
              key={value}
              type="button"
              onClick={() => setStatusFilter(value)}
              className={`flex-shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                statusFilter === value ? 'bg-brand-600 text-white' : 'bg-ink/5 text-ink/60 hover:bg-ink/10'
              }`}
            >
              {t(key)} (0)
            </button>
          ))}
        </div>
        <span className="flex-shrink-0 text-xs font-medium text-ink/50">{t('resultCount', { count: 0 })}</span>
      </div>
    </div>
  );
}
