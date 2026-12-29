// Panel.jsx
// Small bordered card with a title (and optional action) used across the
// admin/teacher/student dashboards - extracted here once it was needed in
// a third place, rather than duplicated again.

export default function Panel({ title, children, action, icon: Icon }) {
  return (
    <div className="rounded-xl border border-ink/[0.06] bg-white p-4 shadow-card sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h2 className="flex min-w-0 items-center gap-1.5 text-sm font-bold uppercase tracking-wide text-ink/50">
          {Icon && <Icon size={14} className="shrink-0 text-ink/40" aria-hidden="true" />}
          <span className="min-w-0 break-words">{title}</span>
        </h2>
        {action && <div className="shrink-0">{action}</div>}
      </div>
      {children}
    </div>
  );
}
