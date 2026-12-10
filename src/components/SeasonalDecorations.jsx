// SeasonalDecorations.jsx
// Premium Cinematic Winter Theme for Dave English Academy
// Realistic snowfall, atmospheric depth, sophisticated blue-white palette
// NO cartoon elements, NO emoji, NO clip-art, NO flat illustrations

import { useSeasonalTheme } from './SeasonalThemeProvider';
import { useEffect, useRef, useMemo } from 'react';

const SNOWFLAKE_COUNT = 50;
const TREE_COUNT = 2;
const PARTICLE_COUNT = 30;

function createSnowflakes(count) {
  const flakes = [];
  for (let i = 0; i < count; i++) {
    // Three depth layers for parallax effect
    const depth = Math.random();
    let size, opacity, speed, sway, blur, color;
    
    if (depth < 0.33) {
      // Foreground - large, fast, sharp
      size = 12 + Math.random() * 18;      // 12-30px
      opacity = 0.6 + Math.random() * 0.3; // 0.6-0.9
      speed = 12 + Math.random() * 10;     // 12-22s
      sway = 20 + Math.random() * 30;      // 20-50px sway
      blur = 0;
      color = 'rgba(255, 255, 255, 1)';
    } else if (depth < 0.66) {
      // Midground - medium
      size = 6 + Math.random() * 10;       // 6-16px
      opacity = 0.35 + Math.random() * 0.25; // 0.35-0.6
      speed = 18 + Math.random() * 15;     // 18-33s
      sway = 12 + Math.random() * 20;      // 12-32px sway
      blur = 0.5;
      color = 'rgba(255, 255, 255, 0.9)';
    } else {
      // Background - small, slow, soft
      size = 3 + Math.random() * 6;        // 3-9px
      opacity = 0.15 + Math.random() * 0.2;  // 0.15-0.35
      speed = 25 + Math.random() * 20;     // 25-45s
      sway = 6 + Math.random() * 12;       // 6-18px sway
      blur = 1;
      color = 'rgba(230, 240, 255, 0.8)';  // subtle blue tint for distance
    }

    flakes.push({
      id: i,
      left: Math.random() * 100,
      size,
      opacity,
      speed,
      sway,
      swaySpeed: 3 + Math.random() * 4,    // 3-7s sway period
      blur,
      color,
      delay: Math.random() * 8,
      rotation: Math.random() * 360,
      spinSpeed: 0.5 + Math.random() * 1.5,
      depth,
    });
  }
  return flakes;
}

function createTrees(count) {
  const trees = [];
  for (let i = 0; i < count; i++) {
    trees.push({
      id: i,
      // Position trees at bottom corners, slightly offset
      left: i === 0 ? 3 + Math.random() * 5 : 92 + Math.random() * 5, // 3-8% or 92-97%
      scale: 0.7 + Math.random() * 0.3,   // 0.7-1.0
      opacity: 0.15 + Math.random() * 0.1, // 0.15-0.25
      snowOpacity: 0.3 + Math.random() * 0.2, // snow on branches
    });
  }
  return trees;
}

function createAtmosphericParticles(count) {
  const particles = [];
  for (let i = 0; i < count; i++) {
    particles.push({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: 1 + Math.random() * 2,         // 1-3px
      opacity: 0.05 + Math.random() * 0.1, // very subtle
      speed: 30 + Math.random() * 30,      // 30-60s
      delay: Math.random() * 10,
    });
  }
  return particles;
}

const overlayStyles = {
  position: 'fixed',
  inset: 0,
  pointerEvents: 'none',
  zIndex: 9999,
  overflow: 'hidden',
};

function Snowflake({ flake, reducedMotion }) {
  if (reducedMotion) return null;
  
  return (
    <span
      key={flake.id}
      style={{
        position: 'absolute',
        top: '-10px',
        left: `${flake.left}%`,
        width: `${flake.size}px`,
        height: `${flake.size}px`,
        pointerEvents: 'none',
        userSelect: 'none',
        opacity: flake.opacity,
        filter: flake.blur > 0 ? `blur(${flake.blur}px)` : 'none',
        animation: `
          snowfall-${flake.id} ${flake.speed}s linear infinite,
          sway-${flake.id} ${flake.swaySpeed}s ease-in-out infinite,
          spin-${flake.id} ${20 / flake.spinSpeed}s linear infinite
        `,
        animationDelay: `${flake.delay}s`,
        transformOrigin: 'center',
      }}
      aria-hidden="true"
    >
      <svg 
        width={flake.size} 
        height={flake.size} 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke={flake.color} 
        strokeWidth={flake.depth < 0.33 ? 1.5 : flake.depth < 0.66 ? 1 : 0.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ width: '100%', height: '100%' }}
      >
        {/* Six-pointed snowflake */}
        <line x1="12" y1="2" x2="12" y2="22" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
        <line x1="19.07" y1="4.93" x2="4.93" y2="19.07" />
        {/* Tips */}
        <line x1="12" y1="2" x2="12" y2="5" strokeWidth={flake.depth < 0.33 ? 1 : 0.5} />
        <line x1="12" y1="19" x2="12" y2="22" strokeWidth={flake.depth < 0.33 ? 1 : 0.5} />
        <line x1="2" y1="12" x2="5" y2="12" strokeWidth={flake.depth < 0.33 ? 1 : 0.5} />
        <line x1="19" y1="12" x2="22" y2="12" strokeWidth={flake.depth < 0.33 ? 1 : 0.5} />
        <line x1="4.93" y1="4.93" x2="7.05" y2="7.05" strokeWidth={flake.depth < 0.33 ? 1 : 0.5} />
        <line x1="16.95" y1="16.95" x2="19.07" y2="19.07" strokeWidth={flake.depth < 0.33 ? 1 : 0.5} />
        <line x1="16.95" y1="7.05" x2="19.07" y2="4.93" strokeWidth={flake.depth < 0.33 ? 1 : 0.5} />
        <line x1="7.05" y1="16.95" x2="4.93" y2="19.07" strokeWidth={flake.depth < 0.33 ? 1 : 0.5} />
      </svg>
    </span>
  );
}

function EvergreenTree({ tree }) {
  return (
    <div
      style={{
        position: 'fixed',
        bottom: 0,
        left: `${tree.left}%`,
        transform: `translateX(-50%) scale(${tree.scale})`,
        zIndex: 10000,
        pointerEvents: 'none',
        opacity: tree.opacity,
        filter: 'drop-shadow(0 10px 30px rgba(0, 10, 30, 0.15))',
      }}
      aria-hidden="true"
    >
      <svg width="200" height="280" viewBox="0 0 100 140" fill="none">
        <defs>
          <linearGradient id="treeGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0B1D2E" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#0F2A3E" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#081622" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="snowGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#E8F0FA" stopOpacity="0.7" />
          </linearGradient>
        </defs>
        
        {/* Trunk */}
        <rect x="47" y="115" width="6" height="25" fill="#2D1B0E" rx="1" />
        
        {/* Tree layers - 5 tiers */}
        <path d="M50 5 L15 35 L85 35 Z" fill="url(#treeGradient)" />
        <path d="M50 20 L10 50 L90 50 Z" fill="url(#treeGradient)" />
        <path d="M50 35 L5 65 L95 65 Z" fill="url(#treeGradient)" />
        <path d="M50 50 L0 80 L100 80 Z" fill="url(#treeGradient)" />
        <path d="M50 65 L0 95 L100 95 Z" fill="url(#treeGradient)" />
        
        {/* Snow on branches */}
        <ellipse cx="50" cy="35" rx="35" ry="4" fill="url(#snowGradient)" opacity={tree.snowOpacity} />
        <ellipse cx="50" cy="50" rx="40" ry="5" fill="url(#snowGradient)" opacity={tree.snowOpacity * 0.9} />
        <ellipse cx="50" cy="65" rx="45" ry="5" fill="url(#snowGradient)" opacity={tree.snowOpacity * 0.8} />
        <ellipse cx="50" cy="80" rx="50" ry="6" fill="url(#snowGradient)" opacity={tree.snowOpacity * 0.7} />
        <ellipse cx="50" cy="95" rx="55" ry="6" fill="url(#snowGradient)" opacity={tree.snowOpacity * 0.6} />
        
        {/* Subtle highlight on left side */}
        <path d="M50 5 L30 35 L50 35 Z" fill="rgba(100, 180, 220, 0.08)" />
        <path d="M50 20 L25 50 L50 50 Z" fill="rgba(100, 180, 220, 0.06)" />
        <path d="M50 35 L20 65 L50 65 Z" fill="rgba(100, 180, 220, 0.05)" />
        <path d="M50 50 L15 80 L50 80 Z" fill="rgba(100, 180, 220, 0.04)" />
        <path d="M50 65 L10 95 L50 95 Z" fill="rgba(100, 180, 220, 0.03)" />
      </svg>
    </div>
  );
}

function AtmosphericParticle({ particle, reducedMotion }) {
  if (reducedMotion) return null;
  
  return (
    <div
      key={particle.id}
      style={{
        position: 'absolute',
        top: `${particle.top}%`,
        left: `${particle.left}%`,
        width: `${particle.size}px`,
        height: `${particle.size}px`,
        background: 'rgba(200, 220, 255, 0.6)',
        borderRadius: '50%',
        pointerEvents: 'none',
        opacity: particle.opacity,
        animation: `drift-${particle.id} ${particle.speed}s ease-in-out infinite`,
        animationDelay: `${particle.delay}s`,
        filter: 'blur(0.5px)',
      }}
      aria-hidden="true"
    />
  );
}

function NewYearBanner() {
  return (
    <div
      style={{
        position: 'fixed',
        top: '80px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 10001,
        pointerEvents: 'auto',
        animation: 'bannerSlideDown 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      role="status"
      aria-live="polite"
    >
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '14px',
        padding: '14px 28px',
        background: 'linear-gradient(135deg, #0A1628 0%, #122A4A 50%, #0D1F3A 100%)',
        borderRadius: '16px',
        boxShadow: '0 12px 40px rgba(0, 15, 40, 0.5), 0 0 0 1px rgba(100, 180, 220, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
        border: '1px solid rgba(100, 180, 220, 0.3)',
        backdropFilter: 'blur(20px)',
      }}>
        <div style={{
          width: '44px',
          height: '44px',
          borderRadius: '12px',
          background: 'linear-gradient(135deg, #64B4DC 0%, #4A9BC8 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 20px rgba(100, 180, 220, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
        }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
            <circle cx="12" cy="12" r="3" fill="#FFFFFF" />
          </svg>
        </div>
        <div style={{ textAlign: 'left' }}>
          <p style={{
            margin: 0,
            color: '#FFFFFF',
            fontSize: '15px',
            fontWeight: 600,
            lineHeight: 1.3,
            letterSpacing: '-0.01em',
            textShadow: '0 1px 2px rgba(0, 0, 0, 0.3)',
          }}>
            Happy New Year!
          </p>
          <p style={{
            margin: '2px 0 0 0',
            color: 'rgba(200, 220, 255, 0.9)',
            fontSize: '12px',
            fontWeight: 400,
            lineHeight: 1.4,
          }}>
            Wishing you a year full of learning and success
          </p>
        </div>
      </div>
    </div>
  );
}

function SeasonalDecorations() {
  const { season, isNewYear, isDisabled, reducedMotion } = useSeasonalTheme();
  const snowflakesRef = useRef([]);
  const treesRef = useRef([]);
  const particlesRef = useRef([]);

  useEffect(() => {
    snowflakesRef.current = createSnowflakes(SNOWFLAKE_COUNT);
    treesRef.current = createTrees(TREE_COUNT);
    particlesRef.current = createAtmosphericParticles(PARTICLE_COUNT);
  }, []);

  if (isDisabled || season !== 'winter') return null;

  // Generate keyframes for all snowflakes
  const snowflakeKeyframes = useMemo(() => 
    snowflakesRef.current.map(flake => `
    @keyframes snowfall-${flake.id} {
      0% { transform: translateY(-10vh) rotate(${flake.rotation}deg); opacity: ${flake.opacity}; }
      100% { transform: translateY(110vh) rotate(${flake.rotation + 360}deg); opacity: 0; }
    }
    @keyframes sway-${flake.id} {
      0%, 100% { transform: translateX(0); }
      50% { transform: translateX(${flake.sway}px); }
    }
    @keyframes spin-${flake.id} {
      from { transform: rotate(${flake.rotation}deg); }
      to { transform: rotate(${flake.rotation + 360}deg); }
    }`
    ).join(''), [reducedMotion]);

  const particleKeyframes = useMemo(() => 
    particlesRef.current.map(p => `
    @keyframes drift-${p.id} {
      0% { transform: translate(0, 0) scale(1); opacity: ${p.opacity}; }
      25% { transform: translate(${5 + Math.random() * 10}px, -${10 + Math.random() * 10}vh) scale(1.2); opacity: ${p.opacity * 1.5}; }
      50% { transform: translate(${-5 - Math.random() * 10}px, -${20 + Math.random() * 15}vh) scale(0.8); opacity: ${p.opacity}; }
      75% { transform: translate(${5 + Math.random() * 10}px, -${30 + Math.random() * 10}vh) scale(1.1); opacity: ${p.opacity * 1.2}; }
      100% { transform: translate(0, -${40 + Math.random() * 10}vh) scale(1); opacity: 0; }
    }`
    ).join(''), [reducedMotion]);

  const bannerKeyframes = `
    @keyframes bannerSlideDown {
      from { opacity: 0; transform: translateX(-50%) translateY(-30px) scale(0.95); }
      to { opacity: 1; transform: translateX(-50%) translateY(0) scale(1); }
    }
  `;

  return (
    <div className="seasonal-overlay" style={overlayStyles} aria-hidden="true" data-reduced-motion={reducedMotion ? 'true' : 'false'}>
      {/* Atmospheric background particles */}
      {!reducedMotion && particlesRef.current.map(p => (
        <AtmosphericParticle key={p.id} particle={p} reducedMotion={reducedMotion} />
      ))}

      {/* Multi-layered snowfall */}
      {!reducedMotion && snowflakesRef.current.map(flake => (
        <Snowflake key={flake.id} flake={flake} reducedMotion={reducedMotion} />
      ))}

      {/* Evergreen trees - bottom corners */}
      {treesRef.current.map(tree => (
        <EvergreenTree key={tree.id} tree={tree} />
      ))}

      {/* Festive lights at top - subtle, elegant */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '40px',
        pointerEvents: 'none',
        zIndex: 10000,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-start',
        paddingTop: '6px',
      }} aria-hidden="true">
        <div style={{
          display: 'flex',
          gap: '28px',
          filter: 'drop-shadow(0 2px 8px rgba(0, 10, 30, 0.2))',
        }}>
          {[...Array(8)].map((_, i) => (
            <span
              key={i}
              style={{
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                background: i % 2 === 0 
                  ? 'radial-gradient(circle at 30% 30%, #FFF8E7 0%, #F5D742 50%, #D4A842 100%)'
                  : 'radial-gradient(circle at 30% 30%, #E8F0FA 0%, #64B4DC 50%, #4A9BC8 100%)',
                boxShadow: `
                  0 0 12px currentColor,
                  0 0 24px currentColor,
                  inset 0 -1px 2px rgba(0, 0, 0, 0.2)
                `,
                animation: `lightTwinkle${i} 4s ease-in-out infinite`,
                animationDelay: `${i * 0.4}s`,
              }}
              aria-hidden="true"
            />
          ))}
        </div>
        <div style={{
          position: 'absolute',
          top: '14px',
          left: '8%',
          right: '8%',
          height: '1px',
          background: 'linear-gradient(90deg, transparent 0%, rgba(100, 180, 220, 0.3) 10%, rgba(100, 180, 220, 0.3) 90%, transparent 100%)',
        }} />
      </div>

      {/* New Year Banner */}
      {isNewYear && <NewYearBanner />}

      {/* Inline keyframes */}
      <style jsx global>{`
        ${snowflakeKeyframes}
        ${particleKeyframes}
        ${bannerKeyframes}
        ${[...Array(8)].map((_, i) => `
        @keyframes lightTwinkle${i} {
          0%, 100% { opacity: 0.5; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.2); }
        }`).join('')}
      `}</style>
    </div>
  );
}

export default SeasonalDecorations;