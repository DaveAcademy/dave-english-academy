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

function SnowflakeGlyph() {
  return (
    <svg className="seasonal-snow__glyph" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
        {[0, 60, 120].map((angle) => (
          <g key={angle} transform={`rotate(${angle} 12 12)`}>
            <line x1="12" y1="2.6" x2="12" y2="21.4" />
            <path d="M12 5.4 9.9 3.3M12 5.4l2.1-2.1" />
            <path d="M12 8.3 10.3 6.6M12 8.3l1.7-1.7" />
            <path d="M12 18.6l-2.1 2.1M12 18.6l2.1 2.1" />
          </g>
        ))}
      </g>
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

  const excluded = isExcludedSnowfallPath(location.pathname);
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
              className={`seasonal-snow__flake seasonal-snow__flake--${flake.kind}`}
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
              {flake.kind === 'crystal' ? (
                <span className="seasonal-snow__spin">
                  <SnowflakeGlyph />
                </span>
              ) : null}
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
