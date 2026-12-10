const TONES = {
  a1: 'bg-levelA1 text-white',
  a2: 'bg-levelB text-white',
  b1: 'bg-levelC text-white',
};

export default function LevelBadge({ level, label, className = '' }) {
  const tone = TONES[level] || 'bg-brand-600 text-white';
  return (
    <span
      className={`inline-flex h-7 min-w-[2.25rem] items-center justify-center rounded-lg px-1.5 text-[11px] font-bold tracking-wide ${tone} ${className}`}
    >
      {label || String(level || '').toUpperCase()}
    </span>
  );
}
