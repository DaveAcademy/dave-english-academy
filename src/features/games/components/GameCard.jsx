// GameCard.jsx
// One tile per game on the Practice/Game Center. Gradient-tinted card,
// icon badge, name, one-line "what you practice" description, a
// best-score chip when history exists, and a game-styled Play button -
// so a new game (Word Match, etc.) is a new entry in GAME_CENTER_ITEMS
// (GameCenter.jsx) and gets this same card for free, no per-game layout
// work. `disabled` renders a locked "Coming soon" state instead of a
// Play button - it must never look tappable/playable.

import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Play, Lock, Star, Trophy, Crown } from 'lucide-react';

export default function GameCard({ icon, name, description, gradient, iconBg, to, bestScore, record, level, levelLeader, disabled, points }) {
  const { t } = useTranslation('game');
  return (
    <div
      className={`group relative overflow-hidden rounded-[24px] border border-white/70 p-5 shadow-[0_10px_30px_rgba(27,36,48,0.08)] ring-1 ring-ink/[0.04] transition-all duration-200 ${gradient} ${
        disabled ? 'opacity-70' : 'hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(27,36,48,0.12)]'}
      }`}
    >
      <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/35 blur-2xl" aria-hidden="true" />
      <div className="flex items-start justify-between gap-3">
        <span className={`flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl text-3xl shadow-sm ring-1 ring-white/60 ${iconBg} transition-transform duration-200 group-hover:scale-[1.03]`} aria-hidden="true">
          {icon}
        </span>
        <div className="flex flex-wrap justify-end gap-2">
          {level != null && (
            <span className="rounded-full bg-white/75 px-2.5 py-1 font-display text-sm font-semibold text-ink shadow-sm">{t('levelLabel', { level })}</span>
          )}
          {points != null && (
            <span className="rounded-full bg-white/75 px-2.5 py-1 text-xs font-semibold text-ink/65 shadow-sm">{t('pointsLabel', { points })}</span>
          )}
          {bestScore != null && (
            <span className="flex items-center gap-1 rounded-full bg-white/85 px-2.5 py-1 text-xs font-bold text-ink/75 shadow-sm">
              <Star size={12} className="text-amber-400" aria-hidden="true" />
              {bestScore}
            </span>
          )}
          {record?.rank === 1 && (
            <span className="flex items-center gap-1 rounded-full bg-amber-400/20 px-2.5 py-1 text-[10px] font-bold text-amber-700">
              <Crown size={10} aria-hidden="true" /> #1
            </span>
          )}
          {levelLeader && record?.rank !== 1 && (
            <span className="flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-[10px] font-bold text-emerald-700">
              <Trophy size={10} aria-hidden="true" /> {t('levelLeader')}
            </span>
          )}
        </div>
      </div>

      <h3 className="mt-4 font-display text-lg font-bold tracking-tight text-ink">{name}</h3>
      <p className="mt-1 min-h-[40px] text-sm leading-relaxed text-ink/60">{description}</p>

      <div className="mt-4">
        {disabled ? (
          <span className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-ink/5 px-6 py-3.5 text-sm font-semibold text-ink/30 sm:w-auto sm:justify-start">
            <Lock size={16} />
            {t('comingSoon')}
          </span>
        ) : (
          <Link
            to={to}
            aria-label={`${t('play')} ${name}`}
            className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-ink px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:bg-ink/90 hover:shadow-md active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 sm:w-auto sm:justify-start sm:py-3.5"
          >
            <Play size={16} fill="currentColor" aria-hidden="true" />
            {t('play')}
          </Link>
        )}
      </div>
    </div>
  );
}