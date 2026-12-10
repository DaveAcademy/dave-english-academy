// ProgressJumpNav.jsx
// Sticky section navigation for MyProgress page. Desktop: fixed top.
// Mobile: horizontal scroll with fade shadow, pills indicate section.

import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

const SECTIONS = [
  { id: 'overall', key: 'portal:mpOverallProgress', icon: '≡ƒôè' },
  { id: 'vocabulary', key: 'portal:mpVocabMasteryTitle', icon: '≡ƒùú∩╕Å' },
  { id: 'games', key: 'portal:mpGamePerformanceTitle', icon: '≡ƒÄ«' },
  { id: 'growth', key: 'portal:mpLearningGrowth', icon: '≡ƒôê' },
  { id: 'exams', key: 'portal:mpExamsAssessments', icon: '≡ƒô¥' },
  { id: 'homework', key: 'portal:mpHomeworkTitle', icon: '≡ƒôÜ' },
];

export default function ProgressJumpNav({ activeSection }) {
  const { t } = useTranslation('portal');
  const navRef = useRef(null);
  const [showShadow, setShowShadow] = useState(false);

  // Update fade shadow on scroll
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
      // Update URL hash without scrolling
      history.replaceState(null, '', `#${id}`);
    }
  };

  return (
    <nav
      ref={navRef}
      className="progress-jump-nav sticky top-0 z-40 flex items-center gap-2 px-4 py-3 bg-paper/95 backdrop-blur-sm border-b border-ink/[0.06] scroll-shadow-x safe-top"
      role="navigation"
      aria-label={t('portal:mpJumpNavLabel', { defaultValue: 'Progress sections' })}
    >
      {SECTIONS.map(({ id, key, icon }) => {
        const isActive = activeSection === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => scrollToSection(id)}
            className={`nav-pill flex-shrink-0 items-center gap-1.5 rounded-full px-3 py-2 text-sm font-semibold transition-colors touch-target-comfortable touch-feedback focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 ${
              isActive
                ? 'bg-brand-600 text-white shadow-sm'
                : 'bg-white text-ink/70 hover:bg-ink/5'
            }`}
            aria-current={isActive ? 'true' : 'false'}
            aria-label={t(key)}
          >
            <span aria-hidden="true">{icon}</span>
            <span className="hidden sm:inline">{t(key)}</span>
          </button>
        );
      })}
      {/* Fade shadow indicator on mobile */}
      {showShadow && (
        <div
          className="absolute right-0 top-0 bottom-0 w-8 pointer-events-none"
          style={{ background: 'linear-gradient(to left, var(--bg-paper), transparent)' }}
          aria-hidden="true"
        />
      )}
    </nav>
  );
}
