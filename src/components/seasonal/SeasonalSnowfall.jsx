// SeasonalSnowfall.jsx
// Independent decorative snowfall overlay. Purely visual: fixed layer,
// pointer-events: none, aria-hidden, no data access, no dependencies beyond
// React/Router/i18n already used by the app. Component-scoped CSS lives in
// SeasonalSnowfall.css. Remove this component + lib + one App.jsx line to
// revert completely.

import { useCallback, useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Snowflake } from 'lucide-react';
import {
  SEASONAL_SNOWFALL_CONFIG,
  generateSnowflakes,
  getSnowfallSeasonState,
  getSnowfallViewportBucket,
  isExcludedSnowfallPath,
  isSnowfallSuspended,
  msUntilSnowfallBoundary,
  readSnowfallEnabled,
  writeSnowfallEnabled,
} from '../../lib/seasonalSnowfall.js';
import './SeasonalSnowfall.css';

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';
const MAX_TIMER_DELAY_MS = 6 * 60 * 60 * 1000;

// Labels are local to this decorative component so existing locale files and
// language settings remain untouched.
const LABELS = Object.freeze({
  en: { disable: 'Disable snowfall', enable: 'Enable snowfall' },
  uz: { disable: "Qor yog'ishini o'chirish", enable: "Qor yog'ishini yoqish" },
});

function useMediaPreference(query) {
  const [matches, setMatches] = useState(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
    return window.matchMedia(query).matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return undefined;
    const mql = window.matchMedia(query);
    const onChange = (event) => setMatches(event.matches);
    setMatches(mql.matches);
    if (mql.addEventListener) mql.addEventListener('change', onChange);
    else if (mql.addListener) mql.addListener(onChange);
    return () => {
      if (mql.removeEventListener) mql.removeEventListener('change', onChange);
      else if (mql.removeListener) mql.removeListener(onChange);
    };
  }, [query]);

  return matches;
}

function useViewportBucket(breakpoints) {
  const readBucket = useCallback(() => {
    if (typeof window === 'undefined') return 'desktop';
    return getSnowfallViewportBucket(window.innerWidth || breakpoints.desktopMin, {
      breakpoints,
    });
  }, [breakpoints]);

  const [bucket, setBucket] = useState(readBucket);

  useEffect(() => {
    const onResize = () => {
      const next = readBucket();
      setBucket((previous) => (previous === next ? previous : next));
    };
    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('orientationchange', onResize, { passive: true });
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('orientationchange', onResize);
    };
  }, [readBucket]);

  return bucket;
}

function useDocumentHidden() {
  const [hidden, setHidden] = useState(() => typeof document !== 'undefined' && document.visibilityState === 'hidden');

  useEffect(() => {
    const onChange = () => setHidden(document.visibilityState === 'hidden');
    document.addEventListener('visibilitychange', onChange);
    return () => document.removeEventListener('visibilitychange', onChange);
  }, []);

  return hidden;
}

const CRYSTAL_DESIGNS = [
  // 0: classic six-pointed
  (k) => (
    <g key={k} fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
      {[0, 60, 120].map((a) => (
        <g key={a} transform={`rotate(${a} 12 12)`}>
          <line x1="12" y1="2.6" x2="12" y2="21.4" />
          <line x1="12" y1="6.2" x2="9.7" y2="4.2" />
          <line x1="12" y1="6.2" x2="14.3" y2="4.2" />
          <line x1="12" y1="17.8" x2="9.7" y2="19.8" />
          <line x1="12" y1="17.8" x2="14.3" y2="19.8" />
          <line x1="12" y1="9.1" x2="10.6" y2="7.9" />
          <line x1="12" y1="9.1" x2="13.4" y2="7.9" />
          <line x1="12" y1="14.9" x2="10.6" y2="16.1" />
          <line x1="12" y1="14.9" x2="13.4" y2="16.1" />
        </g>
      ))}
      <circle cx="12" cy="12" r="1.05" fill="currentColor" stroke="none" />
    </g>
  ),
  // 1: intricate branched dendrite
  (k) => (
    <g key={k} fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round">
      {[0, 60, 120].map((a) => (
        <g key={a} transform={`rotate(${a} 12 12)`}>
          <line x1="12" y1="2.2" x2="12" y2="21.8" />
          <line x1="12" y1="5.2" x2="9.4" y2="3.1" />
          <line x1="12" y1="5.2" x2="14.6" y2="3.1" />
          <line x1="12" y1="8.2" x2="9.8" y2="6.4" />
          <line x1="12" y1="8.2" x2="14.2" y2="6.4" />
          <line x1="12" y1="10.2" x2="10.6" y2="9.0" />
          <line x1="12" y1="10.2" x2="13.4" y2="9.0" />
          <line x1="12" y1="18.8" x2="9.4" y2="20.9" />
          <line x1="12" y1="18.8" x2="14.6" y2="20.9" />
          <line x1="12" y1="15.8" x2="9.8" y2="17.6" />
          <line x1="12" y1="15.8" x2="14.2" y2="17.6" />
          <line x1="12" y1="13.8" x2="10.6" y2="15.0" />
          <line x1="12" y1="13.8" x2="13.4" y2="15.0" />
        </g>
      ))}
      <circle cx="12" cy="12" r="0.9" fill="currentColor" stroke="none" />
    </g>
  ),
  // 2: geometric hex plate
  (k) => (
    <g key={k} fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12,6.2 15.4,8.1 15.4,11.9 12,13.8 8.6,11.9 8.6,8.1" />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <g key={a} transform={`rotate(${a} 12 12)`}>
          <line x1="12" y1="2.8" x2="12" y2="5.2" />
          <line x1="12" y1="2.8" x2="10.8" y2="4.0" />
          <line x1="12" y1="2.8" x2="13.2" y2="4.0" />
        </g>
      ))}
      {[0, 60, 120].map((a) => (
        <line key={a} x1="12" y1="3.2" x2="12" y2="20.8" transform={`rotate(${a} 12 12)`} />
      ))}
      <circle cx="12" cy="12" r="1.1" fill="currentColor" stroke="none" />
    </g>
  ),
  // 3: delicate star-shaped crystal
  (k) => (
    <g key={k} fill="none" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round">
      {[0, 60, 120].map((a) => (
        <g key={a} transform={`rotate(${a} 12 12)`}>
          <line x1="12" y1="2.8" x2="12" y2="21.2" />
          <line x1="12" y1="5.8" x2="10.2" y2="4.4" />
          <line x1="12" y1="5.8" x2="13.8" y2="4.4" />
          <line x1="12" y1="18.2" x2="10.2" y2="19.6" />
          <line x1="12" y1="18.2" x2="13.8" y2="19.6" />
        </g>
      ))}
      {[30, 90, 150, 210, 270, 330].map((a) => (
        <line key={a} x1="12" y1="7.2" x2="12" y2="9.6" transform={`rotate(${a} 12 12)`} />
      ))}
      <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" />
    </g>
  ),
  // 4: needle starburst
  (k) => (
    <g key={k} fill="none" stroke="currentColor" strokeWidth="1.0" strokeLinecap="round" strokeLinejoin="round">
      {[0, 30, 60, 90, 120, 150].map((a) => (
        <line key={a} x1="12" y1="3.2" x2="12" y2="20.8" transform={`rotate(${a} 12 12)`} opacity={a % 60 === 0 ? 1 : 0.72} />
      ))}
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <g key={a} transform={`rotate(${a} 12 12)`}>
          <line x1="12" y1="6.8" x2="10.9" y2="5.8" />
          <line x1="12" y1="6.8" x2="13.1" y2="5.8" />
        </g>
      ))}
      <circle cx="12" cy="12" r="0.9" fill="currentColor" stroke="none" />
    </g>
  ),
  // 5: stellar dendrite with diamond tips
  (k) => (
    <g key={k} fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round">
      {[0, 60, 120].map((a) => (
        <g key={a} transform={`rotate(${a} 12 12)`}>
          <line x1="12" y1="2.4" x2="12" y2="21.6" />
          <path d="M12 4.8 L10.6 6.6 L12 8.0 L13.4 6.6 Z" fill="none" />
          <path d="M12 16.0 L10.6 17.4 L12 19.2 L13.4 17.4 Z" fill="none" />
          <line x1="12" y1="9.4" x2="10.2" y2="8.0" />
          <line x1="12" y1="9.4" x2="13.8" y2="8.0" />
          <line x1="12" y1="14.6" x2="10.2" y2="16.0" />
          <line x1="12" y1="14.6" x2="13.8" y2="16.0" />
        </g>
      ))}
      <circle cx="12" cy="12" r="1.0" fill="currentColor" stroke="none" />
    </g>
  ),
  // 6: rosette plate
  (k) => (
    <g key={k} fill="none" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12,7.2 16.2,9.6 16.2,14.4 12,16.8 7.8,14.4 7.8,9.6" />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <g key={a} transform={`rotate(${a} 12 12)`}>
          <line x1="12" y1="2.8" x2="12" y2="7.2" />
          <line x1="12" y1="3.8" x2="10.6" y2="5.2" />
          <line x1="12" y1="3.8" x2="13.4" y2="5.2" />
        </g>
      ))}
      <circle cx="12" cy="12" r="1.1" fill="currentColor" stroke="none" />
    </g>
  ),
  // 7: fern-like detailed crystal
  (k) => (
    <g key={k} fill="none" stroke="currentColor" strokeWidth="1.05" strokeLinecap="round" strokeLinejoin="round">
      {[0, 60, 120].map((a) => (
        <g key={a} transform={`rotate(${a} 12 12)`}>
          <line x1="12" y1="2.4" x2="12" y2="21.6" />
          <line x1="12" y1="4.8" x2="10.2" y2="3.4" />
          <line x1="12" y1="4.8" x2="13.8" y2="3.4" />
          <line x1="12" y1="7.0" x2="9.8" y2="5.4" />
          <line x1="12" y1="7.0" x2="14.2" y2="5.4" />
          <line x1="12" y1="9.0" x2="10.4" y2="7.8" />
          <line x1="12" y1="9.0" x2="13.6" y2="7.8" />
          <line x1="12" y1="19.2" x2="10.2" y2="20.6" />
          <line x1="12" y1="19.2" x2="13.8" y2="20.6" />
          <line x1="12" y1="17.0" x2="9.8" y2="18.6" />
          <line x1="12" y1="17.0" x2="14.2" y2="18.6" />
          <line x1="12" y1="15.0" x2="10.4" y2="16.2" />
          <line x1="12" y1="15.0" x2="13.6" y2="16.2" />
        </g>
      ))}
      <circle cx="12" cy="12" r="1.0" fill="currentColor" stroke="none" />
    </g>
  ),
];

function SnowflakeGlyph({ design = 0 }) {
  const idx = Math.abs(Number(design) || 0) % CRYSTAL_DESIGNS.length;
  const render = CRYSTAL_DESIGNS[idx];
  return (
    <svg className="seasonal-snow__glyph" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {render(idx)}
    </svg>
  );
}

export default function SeasonalSnowfall({ config = SEASONAL_SNOWFALL_CONFIG }) {
  const location = useLocation();
  const { i18n } = useTranslation();

  const prefersReducedMotion = useMediaPreference(REDUCED_MOTION_QUERY);
  const documentHidden = useDocumentHidden();
  const viewportBucket = useViewportBucket(config.breakpoints);

  const [seasonActive, setSeasonActive] = useState(
    () => getSnowfallSeasonState(new Date(), config).active,
  );
  const [userEnabled, setUserEnabled] = useState(() => readSnowfallEnabled(undefined, config));

  // Re-check at the exact season boundary (and periodically for long waits),
  // so snowfall stops automatically after the seasonal window without a deploy.
  useEffect(() => {
    if (!config.enabled) {
      setSeasonActive(false);
      return undefined;
    }
    let timer = null;
    const check = () => {
      if (timer) {
        clearTimeout(timer);
        timer = null;
      }
      const now = new Date();
      setSeasonActive(getSnowfallSeasonState(now, config).active);
      const delay = msUntilSnowfallBoundary(now, config);
      if (delay != null) {
        timer = window.setTimeout(check, Math.min(Math.max(delay, 250), MAX_TIMER_DELAY_MS));
      }
    };
    const onVisibility = () => {
      if (document.visibilityState === 'visible') check();
    };
    check();
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      if (timer) clearTimeout(timer);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [config]);

  // Keep the local preference in sync if another tab toggles it.
  useEffect(() => {
    const onStorage = (event) => {
      if (event.key === config.storageKey) setUserEnabled(readSnowfallEnabled(undefined, config));
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [config]);

  const [suspended, setSuspended] = useState(() => isSnowfallSuspended());
  useEffect(() => {
    const onSuspend = () => setSuspended(isSnowfallSuspended());
    window.addEventListener('snowfall-suspend-change', onSuspend);
    return () => window.removeEventListener('snowfall-suspend-change', onSuspend);
  }, []);

  const excluded = isExcludedSnowfallPath(location.pathname) || suspended;
  const canDecorate = config.enabled && seasonActive && !prefersReducedMotion && !excluded;
  const showOverlay = canDecorate && userEnabled;
  const showToggle = canDecorate;
  const density = config.density[viewportBucket] ?? config.density.desktop;

  const flakes = useMemo(
    () => (showOverlay ? generateSnowflakes(density, config) : []),
    [showOverlay, density, config],
  );

  const toggle = useCallback(() => {
    setUserEnabled((previous) => {
      const next = !previous;
      writeSnowfallEnabled(next, undefined, config);
      return next;
    });
  }, [config]);

  const language = String(i18n?.resolvedLanguage || i18n?.language || 'uz').toLowerCase();
  const labels = language.startsWith('en') ? LABELS.en : LABELS.uz;
  const toggleLabel = showOverlay ? labels.disable : labels.enable;

  return (
    <>
      {showOverlay && (
        <div
          className="seasonal-snow"
          data-seasonal-snow="layer"
          data-paused={documentHidden ? 'true' : 'false'}
          aria-hidden="true"
        >
          {flakes.map((flake) => (
            <span
              key={flake.id}
              className={`seasonal-snow__flake seasonal-snow__flake--${flake.kind} seasonal-snow__flake--${flake.tier || 'small'}`}
              style={{
                '--snow-x': `${flake.x}vw`,
                '--snow-size': `${flake.size}px`,
                '--snow-fall': `${flake.duration}s`,
                '--snow-delay': `-${flake.delay}s`,
                '--snow-dx1': `${flake.drift}px`,
                '--snow-dx2': `${roundPx(flake.drift * -0.72)}px`,
                '--snow-dx3': `${roundPx(flake.drift * 0.56)}px`,
                '--snow-dx4': `${roundPx(flake.drift * -0.34)}px`,
                '--snow-opacity': flake.opacity,
                '--snow-spin': `${flake.spinDuration}s`,
                '--snow-spin-angle': `${flake.spinAngle}deg`,
              }}
            >
              <span className="seasonal-snow__spin">
                <SnowflakeGlyph design={flake.design} />
              </span>
            </span>
          ))}
        </div>
      )}
      {showToggle && (
        <button
          type="button"
          className={`seasonal-snow-toggle${showOverlay ? '' : ' is-off'}`}
          data-seasonal-snow="toggle"
          aria-label={toggleLabel}
          title={toggleLabel}
          onClick={toggle}
        >
          <Snowflake size={17} strokeWidth={1.7} aria-hidden="true" />
        </button>
      )}
    </>
  );
}

function roundPx(value) {
  return Math.round(value * 10) / 10;
}
