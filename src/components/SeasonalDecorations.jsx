// SeasonalDecorations.jsx
// Renders seasonal visual decorations based on current theme

import { useSeasonalTheme } from './SeasonalThemeProvider';
import { useEffect, useRef } from 'react';

const SNOWFLAKE_CHARS = ['❄', '❅', '❆', '•', '⋆', '*'];
const SNOWFLAKE_COUNT = 30;
const PETAL_COUNT = 15;
const LEAF_COUNT = 20;
const RAY_COUNT = 12;

function createSnowflakes(count) {
  const flakes = [];
  for (let i = 0; i < count; i++) {
    flakes.push({
      id: i,
      char: SNOWFLAKE_CHARS[Math.floor(Math.random() * SNOWFLAKE_CHARS.length)],
      left: Math.random() * 100,
      size: 8 + Math.random() * 16,
      duration: 15 + Math.random() * 15,
      delay: Math.random() * 5,
      opacity: 0.4 + Math.random() * 0.4,
    });
  }
  return flakes;
}

function createPetals(count) {
  const petals = [];
  const colors = ['#4ade80', '#f472b6', '#fde047'];
  for (let i = 0; i < count; i++) {
    petals.push({
      id: i,
      left: 5 + Math.random() * 90,
      color: colors[Math.floor(Math.random() * colors.length)],
      duration: 12 + Math.random() * 10,
      delay: Math.random() * 5,
      size: 6 + Math.random() * 8,
    });
  }
  return petals;
}

function createLeaves(count) {
  const leaves = [];
  const colors = ['#f97316', '#f59e0b', '#dc2626', '#a16207'];
  for (let i = 0; i < count; i++) {
    leaves.push({
      id: i,
      left: 5 + Math.random() * 90,
      color: colors[Math.floor(Math.random() * colors.length)],
      duration: 15 + Math.random() * 10,
      delay: Math.random() * 5,
      size: 10 + Math.random() * 8,
      rotation: Math.random() * 360,
    });
  }
  return leaves;
}

function SeasonalDecorations() {
  const { season, isNewYear, isDisabled, reducedMotion } = useSeasonalTheme();
  const snowflakesRef = useRef([]);
  const petalsRef = useRef([]);
  const leavesRef = useRef([]);

  // Initialize particle arrays
  useEffect(() => {
    snowflakesRef.current = createSnowflakes(SNOWFLAKE_COUNT);
    petalsRef.current = createPetals(PETAL_COUNT);
    leavesRef.current = createLeaves(LEAF_COUNT);
  }, []);

  if (isDisabled || season === 'none') return null;

  const overlayStyle = {
    position: 'fixed',
    inset: 0,
    pointerEvents: 'none',
    zIndex: 1000,
    overflow: 'hidden',
  };

  const reducedMotionAttr = reducedMotion ? { 'data-reduced-motion': 'true' } : {};

  // Winter - Snowfall
  if (season === 'winter') {
    return (
      <div className="seasonal-overlay" style={overlayStyle} {...reducedMotionAttr}>
        {/* Snowflakes */}
        {!reducedMotion && snowflakesRef.current.map((flake) => (
          <span
            key={flake.id}
            className="snowflake"
            style={{
              left: `${flake.left}%`,
              fontSize: `${flake.size}px`,
              animationDuration: `${flake.duration}s`,
              animationDelay: `${flake.delay}s`,
              opacity: flake.opacity,
            }}
            aria-hidden="true"
          >
            {flake.char}
          </span>
        ))}

        {/* Festive Lights */}
        <div className="festive-lights" aria-hidden="true">
          <div className="light-wire" />
          <div className="light-string">
            {[...Array(10)].map((_, i) => (
              <span key={i} className="light-bulb" aria-hidden="true" />
            ))}
          </div>
        </div>

        {/* New Year Banner */}
        {isNewYear && <NewYearBanner />}
      </div>
    );
  }

  // Spring - Petals
  if (season === 'spring') {
    return (
      <div className="seasonal-overlay" style={overlayStyle} {...reducedMotionAttr}>
        {!reducedMotion && petalsRef.current.map((petal) => (
          <div
            key={petal.id}
            className="spring-petal"
            style={{
              left: `${petal.left}%`,
              background: petal.color,
              width: `${petal.size}px`,
              height: `${petal.size * 1.25}px`,
              animationDuration: `${petal.duration}s`,
              animationDelay: `${petal.delay}s`,
            }}
            aria-hidden="true"
          />
        ))}
      </div>
    );
  }

  // Summer - Sun rays
  if (season === 'summer') {
    return (
      <div className="seasonal-overlay" style={overlayStyle} {...reducedMotionAttr}>
        {!reducedMotion && [...Array(RAY_COUNT)].map((_, i) => (
          <div
            key={i}
            className="summer-ray"
            style={{
              transform: `rotate(${i * 30}deg)`,
              animationDelay: `${i * 2.5}s`,
            }}
            aria-hidden="true"
          />
        ))}
      </div>
    );
  }

  // Autumn - Falling leaves
  if (season === 'autumn') {
    return (
      <div className="seasonal-overlay" style={overlayStyle} {...reducedMotionAttr}>
        {!reducedMotion && leavesRef.current.map((leaf) => (
          <div
            key={leaf.id}
            className="autumn-leaf"
            style={{
              left: `${leaf.left}%`,
              background: leaf.color,
              width: `${leaf.size}px`,
              height: `${leaf.size * 0.7}px`,
              animationDuration: `${leaf.duration}s`,
              animationDelay: `${leaf.delay}s`,
            }}
            aria-hidden="true"
          />
        ))}
      </div>
    );
  }

  return null;
}

function NewYearBanner() {
  const { t } = useSeasonalTheme() || { t: (k) => k }; // Fallback
  // We'll use a simple approach - the banner text will be passed via props or context
  // For now, render with data attributes for translation
  return (
    <div className="new-year-banner" role="status" aria-live="polite">
      <div className="banner-content">
        <svg className="banner-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
        </svg>
        <span className="banner-text" data-i18n-key="seasonal:newYearGreeting">
          Happy New Year! Wishing you a year full of learning and success!
        </span>
        <button 
          className="banner-close" 
          onClick={() => {
            const banner = document.querySelector('.new-year-banner');
            if (banner) banner.style.display = 'none';
            sessionStorage.setItem('dave-ny-banner-dismissed', 'true');
          }}
          aria-label="Dismiss"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>
    </div>
  );
}

export default SeasonalDecorations;