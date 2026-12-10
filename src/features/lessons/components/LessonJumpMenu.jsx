// LessonJumpMenu.jsx
// Lesson Hub V2 lesson picker: replaces the old 200-option native <select>
// with a searchable, month-grouped dropdown. Button shows the current
// lesson; the panel lists every lesson grouped by month (curriculum order,
// open access - all 200), with a check on the current one. Direct
// navigation to every lesson is preserved (onNavigate per lesson).
import { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Check, ChevronDown, List, Search } from 'lucide-react';
import { translatedLessonTitle } from '../../../lib/lessonLogic';

export default function LessonJumpMenu({ lessons, currentId, onNavigate }) {
  const { t } = useTranslation(['lessons', 'portal']);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const searchRef = useRef(null);

  const current = lessons.find((l) => l.id === currentId);
  const currentLabel = current
    ? `#${current.curriculum_lessons?.lesson_number != null ? current.curriculum_lessons.lesson_number + ' \u00B7 ' : ''}${translatedLessonTitle(t, current.curriculum_lessons?.lesson_number, current.topic || current.curriculum_lessons?.title)}`
    : t('hubJumpToLesson');

  // Month-grouped, filtered list. Group headers render only when the group
  // has matches, so search results stay compact.
  const groups = useMemo(() => {
    const q = query.trim().toLowerCase();
    const byMonth = new Map();
    for (const l of lessons) {
      const num = l.curriculum_lessons?.lesson_number;
      const title = (l.topic || l.curriculum_lessons?.title || '').toLowerCase();
      if (q && !title.includes(q) && !String(num ?? '').includes(q)) continue;
      const m = l.curriculum_lessons?.month ?? 'other';
      if (!byMonth.has(m)) byMonth.set(m, []);
      byMonth.get(m).push(l);
    }
    return [...byMonth.entries()].sort(([a], [b]) => {
      if (a === 'other') return 1;
      if (b === 'other') return -1;
      return a - b;
    });
  }, [lessons, query]);

  // Close on Escape; focus the search field when the panel opens.
  useEffect(() => {
    if (!open) return;
    searchRef.current?.focus();
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const pick = (l) => {
    setOpen(false);
    setQuery('');
    onNavigate(l);
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t('hubJumpToLesson')}
        className="flex max-w-[15rem] items-center gap-1.5 rounded-lg border border-ink/10 bg-white px-3 py-2 text-xs font-semibold text-ink/70 shadow-sm transition-colors hover:border-brand-400 hover:text-brand-600 sm:max-w-[18rem]"
      >
        <List size={14} className="flex-shrink-0 text-brand-500" aria-hidden="true" />
        <span className="truncate">{currentLabel}</span>
        <ChevronDown size={14} className={`flex-shrink-0 text-ink/40 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>

      {open && (
        <>
          {/* Click-away layer */}
          <div className="fixed inset-0 z-20" onClick={() => setOpen(false)} aria-hidden="true" />
          <div
            className="absolute right-0 z-30 mt-2 w-80 max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl border border-ink/10 bg-white shadow-lg"
            role="listbox"
            aria-label={t('hubJumpToLesson')}
          >
            <label className="flex items-center gap-2 border-b border-ink/10 px-3 py-2">
              <Search size={14} className="flex-shrink-0 text-ink/40" aria-hidden="true" />
              <input
                ref={searchRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t('lessons:searchPlaceholder')}
                className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-ink/40"
                aria-label={t('lessons:searchPlaceholder')}
              />
            </label>
            <div className="max-h-80 overflow-y-auto py-1">
              {groups.length === 0 ? (
                <p className="px-3 py-4 text-center text-sm text-ink/40">{t('lessons:noLessonsMatch')}</p>
              ) : (
                groups.map(([month, items]) => (
                  <div key={month}>
                    <p className="sticky top-0 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-ink/40">
                      {month === 'other' ? t('lessons:otherLessons') : t('lessons:monthN', { n: month })}
                    </p>
                    {items.map((l) => {
                      const num = l.curriculum_lessons?.lesson_number;
                      const active = l.id === currentId;
                      return (
                        <button
                          key={l.id}
                          type="button"
                          role="option"
                          aria-selected={active}
                          onClick={() => pick(l)}
                          className={`flex w-full items-center gap-2 px-3 py-2 text-left text-sm transition-colors ${
                            active ? 'bg-brand-50 font-semibold text-brand-700' : 'text-ink/70 hover:bg-ink/5'
                          }`}
                        >
                          <span className="w-9 flex-shrink-0 text-xs font-bold text-ink/40">{num != null ? `#${num}` : '\u2014'}</span>
                          <span className="min-w-0 flex-1 truncate">
                            {translatedLessonTitle(t, num, l.topic || l.curriculum_lessons?.title)}
                          </span>
                          {active && <Check size={14} className="flex-shrink-0 text-brand-600" aria-hidden="true" />}
                        </button>
                      );
                    })}
                  </div>
                ))
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
