// Adapted from approved Student Premium Glass reference (cf4f5da) - presentation only.
export default function DashboardHero({ name, title, summary, right, level }) {
  const date = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  return (
    <header className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <p className="text-sm font-medium text-ink/40">{date}</p>
        <h1 className="mt-0.5 font-display text-2xl font-bold text-ink sm:text-3xl">
          {title || `Good afternoon, ${name || ''}`}
        </h1>
        {level && <p className="mt-1.5 text-sm text-ink/50">Level {level}</p>}
        {summary && <p className="mt-1.5 text-sm text-ink/60">{summary}</p>}
      </div>
      {right && <div className="flex-shrink-0">{right}</div>}
    </header>
  );
}
