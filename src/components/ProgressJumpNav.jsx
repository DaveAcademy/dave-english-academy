// ProgressJumpNav.jsx
// Sticky section navigation for the student Progress page. Desktop: fixed
// top row of pills. Mobile: horizontally scrollable with a fade shadow.
// Purely presentational navigation over existing page sections - each
// target id must exist on the page (sections with matching DOM ids).
// Section labels resolve via the portal namespace with English defaults,
// so the nav works even before dedicated locale keys are added.

import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

const SECTIONS = [
  { id: 'overall', key: 'mpOverallProgress', fallback: 'Overall', icon: '📊' },
  { id: 'vocabulary', key: 'mpVocabMasteryTitle', fallback: 'Vocabulary', icon: '🗣️' },
  { id: 'games', key: 'mpGamePerformanceTitle', fallback: 'Games', icon: '🎮' },
  { id: 'growth', key: 'mpLearningGrowth', fallback: 'Growth', icon: '📈' },
  { id: 'exams', key: 'mpExamsAssessments', fallback: 'Exams', icon: '📝' },
  { id: 'homework', key: 'mpHomeworkTitle', fallback: 'Homework', icon: '📚' },
];

export default function ProgressJumpNav({ activeSection }) {
  const { t } = useTranslation('portal');
  const navRef = useRef(null);
  const [showShadow, setShowShadow] = useState(false);

  // Fade shadow appears once the pill row is scrolled horizontally (mobile).
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const checkScroll = () => setShowShadow(nav.scrollLeft > 8);
    nav.addEventListener('scroll', checkScroll, { passive: true });
    checkScroll();
    return () => nav.removeEventListener('scroll', checkScroll);
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.replaceState(null, '', `#${id}`);
    }
  };

  return (
    <nav
      ref={navRef}
      className="sticky top-0 z-40 flex items-center gap-2 px-4 py-3 bg-paper/95 backdrop-blur-sm border-b border-ink/[0.06] scroll-shadow-x safe-top"
      role="navigation"
      aria-label={t('mpJumpNavLabel', { defaultValue: 'Progress sections' })}
    >
      {SECTIONS.map(({ id, key, fallback, icon }) => {
        const isActive = activeSection === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => scrollToSection(id)}
            className={`flex-shrink-0 flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-semibold transition-colors touch-target-comfortable touch-feedback focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 ${
              isActive
                ? 'bg-brand-600 text-white shadow-sm'
                : 'bg-white text-ink/70 hover:bg-ink/5'
            }`}
            aria-current={isActive ? 'true' : 'false'}
            aria-label={t(key, { defaultValue: fallback })}
          >
            <span aria-hidden="true">{icon}</span>
            <span className="hidden sm:inline">{t(key, { defaultValue: fallback })}</span>
          </button>
        );
      })}
      {showShadow && (
        <div
          className="absolute right-0 top-0 bottom-0 w-8 pointer-events-none"
          style={{ background: 'linear-gradient(to left, var(--bg-paper, rgb(245 246 248)), transparent)' }}
          aria-hidden="true"
        />
      )}
    </nav>
  );
}
