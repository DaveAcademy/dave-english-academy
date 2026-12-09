// MonthGroup.jsx
// Collapsible month section for the Lesson Hub V2 list. The curriculum is
// built in 10-lesson months (curriculum_lessons.month), so the list reads
// as "Month 1, Month 2, ...". Open state is lifted to MyLessons so the
// month jump chips can expand + scroll to a section, and the header is
// sticky so context stays visible while scrolling a long list. Each header
// shows per-month progress (completed / total + mini bar). `forceOpen`
// (search/filter active) overrides the collapse so matches are never
// hidden behind a closed header.
import { ChevronDown } from 'lucide-react';

export default function MonthGroup({ id, label, count, done = 0, open, onToggle, forceOpen = false, children }) {
  const isOpen = forceOpen || open;
  const pct = count > 0 ? Math.round((done / count) * 100) : 0;

  return (
    <section id={id} className="scroll-mt-2">
      <button
        type="button"
        onClick={onToggle}
        className="sticky-blur sticky top-0 z-10 -mx-3 flex w-[calc(100%+1.5rem)] items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors hover:bg-ink/5"
        aria-expanded={isOpen}
      >
        <ChevronDown size={16} className={`flex-shrink-0 text-ink/40 transition-transform ${isOpen ? '' : '-rotate-90'}`} />
        <span className="font-display text-sm font-bold text-ink">{label}</span>
        <span className="flex flex-shrink-0 items-center gap-2">
          <span className="rounded-full bg-ink/5 px-2.5 py-0.5 text-xs font-semibold text-ink/50">{count} {count === 1 ? 'lesson' : 'lessons'}</span>
          {done > 0 && (
            <span className="flex items-center gap-1 rounded-full bg-active/10 px-2.5 py-0.5 text-xs font-semibold text-active">
              {done}/{count}
            </span>
          )}
        </span>
        {/* Mini progress bar for the month - more prominent */}
        <span className="ml-auto hidden h-2 w-28 overflow-hidden rounded-full bg-ink/10 sm:block" aria-hidden="true">
          <span className="block h-full rounded-full bg-gradient-to-r from-brand-500 to-active transition-[width] duration-300" style={{ width: `${pct}%` }} />
        </span>
      </button>
      {isOpen && <div className="mb-2 mt-2 space-y-2 sm:pl-6">{children}</div>}
    </section>
  );
}
