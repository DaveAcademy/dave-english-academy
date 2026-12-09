// StageProgressDots.jsx
// Reusable stage progress indicator (dots) used in both lesson cards and teacher assignment cards.
import { useTranslation } from 'react-i18next';

export default function StageProgressDots({ done, total, size = 'default', ariaLabel }) {
  const { t } = useTranslation('homework');

  if (!total || total === 0) return null;

  const sizes = {
    default: { dotDone: 'w-5', dotEmpty: 'w-1.5', gap: 'gap-1', label: 'text-[11px]' },
    compact: { dotDone: 'w-4', dotEmpty: 'w-1', gap: 'gap-0.5', label: 'text-[10px]' },
    large: { dotDone: 'w-6', dotEmpty: 'w-2', gap: 'gap-1.5', label: 'text-[12px]' },
  };
  const s = sizes[size] || sizes.default;

  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
  const complete = done >= total;

  return (
    <div className="flex items-center gap-1.5" role="img" aria-label={ariaLabel || t('stagesProgressLabel', { done, total })}>
      <span className={`flex items-center ${s.gap}`} aria-hidden="true">
        {Array.from({ length: total }).map((_, i) => (
          <span key={i} className={`h-1.5 rounded-full ${i < done ? `${s.dotDone} bg-brand-500` : `${s.dotEmpty} bg-ink/10`}`} />
        ))}
      </span>
      <span className={`flex-shrink-0 font-bold tabular-nums ${s.label} ${complete ? 'text-active' : 'text-ink/45'}`}>
        {done}/{total}
      </span>
    </div>
  );
}
