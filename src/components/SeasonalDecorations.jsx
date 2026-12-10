// SeasonalDecorations.jsx
// Self-contained decorative overlay - NO global styles, NO documentElement classes

import { useSeasonalTheme } from './SeasonalThemeProvider';
import { useEffect, useRef, useMemo } from 'react';

const SNOWFLAKE_CHARS = ['❄', '❅', '❆', '•', '⋆', '*'];
const SNOWFLAKE_COUNT = 20;
const PETAL_COUNT = 10;
const LEAF_COUNT = 12;
const RAY_COUNT = 8;

function createSnowflakes(count) {
  const flakes = [];
  for (let i = 0; i < count; i++) {
    flakes.push({
      id: i,
      char: SNOWFLAKE_CHARS[Math.floor(Math.random() * SNOWFLAKE_CHARS.length)],
      left: Math.random() * 100,
      size: 10 + Math.random() * 14,
      duration: 18 + Math.random() * 12,
      delay: Math.random() * 5,
      opacity: 0.3 + Math.random() * 0.3,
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
      duration: 14 + Math.random() * 10,
      delay: Math.random() * 5,
      size: 8 + Math.random() * 8,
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
      duration: 18 + Math.random() * 12,
      delay: Math.random() * 5,
      size: 12 + Math.random() * 10,
    });
  }
  return leaves;
}

const overlayStyles = {
  position: 'fixed',
  inset: 0,
  pointerEvents: 'none',
  zIndex: 9999,
  overflow: 'hidden',
};

const reducedMotionStyles = {
  animationDuration: '0.01ms !important',
  animationIterationCount: '1 !important',
  transitionDuration: '0.01ms !important',
};

function SeasonalDecorations() {
  const { season, isNewYear, isDisabled, reducedMotion } = useSeasonalTheme();
  const snowflakesRef = useRef([]);
  const petalsRef = useRef([]);
  const leavesRef = useRef([]);

  useEffect(() => {
    snowflakesRef.current = createSnowflakes(SNOWFLAKE_COUNT);
    petalsRef.current = createPetals(PETAL_COUNT);
    leavesRef.current = createLeaves(LEAF_COUNT);
  }, []);

  if (isDisabled || season === 'none') return null;

  const baseStyle = reducedMotion ? { ...overlayStyles, ...reducedMotionStyles } : overlayStyles;

  // Winter - Snowfall + Festive Lights
  if (season === 'winter') {
    return (
      <div className="seasonal-overlay" style={baseStyle} aria-hidden="true">
        {/* Snowflakes */}
        {!reducedMotion && snowflakesRef.current.map((flake) => (
          <span
            key={flake.id}
            style={{
              position: 'absolute',
              top: '-10px',
              left: `${flake.left}%`,
              fontSize: `${flake.size}px`,
              color: '#ffffff',
              opacity: flake.opacity,
              animation: `snowfall-${flake.id} ${flake.duration}s linear infinite`,
              animationDelay: `${flake.delay}s`,
              userSelect: 'none',
              pointerEvents: 'none',
            }}
            aria-hidden="true"
          >
            {flake.char}
          </span>
        ))}

        {/* Festive Lights at top */}
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '50px',
          pointerEvents: 'none',
          zIndex: 10000,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'flex-start',
          paddingTop: '8px',
        }} aria-hidden="true">
          <div style={{
            display: 'flex',
            gap: '20px',
            filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))',
          }}>
            {[...Array(8)].map((_, i) => (
              <span
                key={i}
                style={{
                  width: '12px',
                  height: '12px',
                  borderRadius: '50%',
                  boxShadow: '0 0 8px currentColor, 0 0 16px currentColor, inset 0 -2px 4px rgba(0,0,0,0.2)',
                  animation: `lightTwinkle${i} 3s ease-in-out infinite`,
                  animationDelay: `${i * 0.3}s`,
                }}
                aria-hidden="true"
              />
            ))}
          </div>
          <div style={{
            position: 'absolute',
            top: '16px',
            left: '10%',
            right: '10%',
            height: '2px',
            background: 'linear-gradient(90deg, transparent 0%, #cbd5e1 10%, #cbd5e1 90%, transparent 100%)',
            borderRadius: '50px',
          }} />
        </div>

        {/* New Year Banner */}
        {isNewYear && (
          <div style={{
            position: 'fixed',
            top: '60px',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 10001,
            pointerEvents: 'auto',
            animation: 'bannerSlideDown 0.5s ease-out',
          }} role="status" aria-live="polite">
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '8px 16px',
              background: 'linear-gradient(135deg, #1e3a5f 0%, #2d5a8a 100%)',
              borderRadius: '10px',
              boxShadow: '0 4px 20px rgba(30, 58, 95, 0.3)',
              border: '1px solid rgba(255, 215, 66, 0.3)',
            }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f5d742" strokeWidth="2" aria-hidden="true">
                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
              </svg>
              <span style={{
                color: '#ffffff',
                fontSize: '13px',
                fontWeight: 500,
                lineHeight: 1.4,
                whiteSpace: 'nowrap',
              }}>
                Happy New Year! Wishing you a year full of learning and success!
              </span>
            </div>
          </div>
        )}

        {/* Inline keyframes for winter */}
        <style jsx global>{`
          @keyframes bannerSlideDown {
            from { opacity: 0; transform: translateX(-50%) translateY(-20px); }
            to { opacity: 1; transform: translateX(-50%) translateY(0); }
          }
          ${[...Array(8)].map((_, i) => `
          @keyframes lightTwinkle${i} {
            0%, 100% { opacity: 0.6; transform: scale(1); }
            50% { opacity: 1; transform: scale(1.1); }
          }`).join('')}
          ${snowflakesRef.current.map((flake, idx) => `
          @keyframes snowfall-${flake.id} {
            0% { transform: translateY(-10vh) rotate(0deg); opacity: ${flake.opacity}; }
            100% { transform: translateY(110vh) rotate(360deg); opacity: 0; }
          }`).join('')}
        `}</style>
      </div>
    );
  }

  // Spring - Petals
  if (season === 'spring') {
    return (
      <div className="seasonal-overlay" style={baseStyle} aria-hidden="true">
        {!reducedMotion && petalsRef.current.map((petal) => (
          <div
            key={petal.id}
            style={{
              position: 'absolute',
              top: '-15px',
              left: `${petal.left}%`,
              width: `${petal.size}px`,
              height: `${petal.size * 1.25}px`,
              background: petal.color,
              borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%',
              opacity: 0.25,
              animation: `petalFloat${petal.id} ${petal.duration}s ease-in-out infinite`,
              animationDelay: `${petal.delay}s`,
              pointerEvents: 'none',
            }}
            aria-hidden="true"
          />
        ))}
        <style jsx global>{`
          ${petalsRef.current.map((petal) => `
          @keyframes petalFloat${petal.id} {
            0% { transform: translateY(0) rotate(0deg) scale(1); opacity: 0.25; }
            50% { transform: translateY(-20vh) rotate(180deg) scale(1.2); opacity: 0.4; }
            100% { transform: translateY(-40vh) rotate(360deg) scale(1); opacity: 0; }
          }`).join('')}
        `}</style>
      </div>
    );
  }

  // Summer - Sun rays
  if (season === 'summer') {
    return (
      <div className="seasonal-overlay" style={baseStyle} aria-hidden="true">
        {!reducedMotion && [...Array(RAY_COUNT)].map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              top: '5%',
              left: '50%',
              width: '2px',
              height: '60px',
              background: 'linear-gradient(to bottom, #fbbf24, transparent)',
              transformOrigin: 'top center',
              transform: `rotate(${i * 45}deg)`,
              opacity: 0.15,
              animation: `rayRotate${i} 30s linear infinite`,
              animationDelay: `${i * 3}s`,
              pointerEvents: 'none',
            }}
            aria-hidden="true"
          />
        ))}
        <style jsx global>{`
          ${[...Array(RAY_COUNT)].map((_, i) => `
          @keyframes rayRotate${i} {
            0%, 100% { opacity: 0.1; }
            50% { opacity: 0.2; }
          }`).join('')}
        `}</style>
      </div>
    );
  }

  // Autumn - Falling leaves
  if (season === 'autumn') {
    return (
      <div className="seasonal-overlay" style={baseStyle} aria-hidden="true">
        {!reducedMotion && leavesRef.current.map((leaf) => (
          <div
            key={leaf.id}
            style={{
              position: 'absolute',
              top: '-20px',
              left: `${leaf.left}%`,
              width: `${leaf.size}px`,
              height: `${leaf.size * 0.7}px`,
              background: leaf.color,
              borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%',
              opacity: 0.35,
              animation: `leafFall${leaf.id} ${leaf.duration}s ease-in-out infinite`,
              animationDelay: `${leaf.delay}s`,
              pointerEvents: 'none',
            }}
            aria-hidden="true"
          />
        ))}
        <style jsx global>{`
          ${leavesRef.current.map((leaf) => `
          @keyframes leafFall${leaf.id} {
            0% { transform: translateY(-10vh) rotate(0deg) scale(1); opacity: 0.35; }
            25% { transform: translateY(20vh) rotate(90deg) scale(1.1); opacity: 0.45; }
            50% { transform: translateY(50vh) rotate(180deg) scale(1); opacity: 0.35; }
            75% { transform: translateY(80vh) rotate(270deg) scale(0.9); opacity: 0.25; }
            100% { transform: translateY(110vh) rotate(360deg) scale(0.8); opacity: 0; }
          }`).join('')}
        `}</style>
      </div>
    );
  }

  return null;
}

export default SeasonalDecorations;