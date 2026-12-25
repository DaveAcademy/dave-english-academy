// seasonalSnowfall.js
// Centralized configuration and pure helpers for the decorative seasonal
// snowfall overlay. No dependencies, no network requests, no database writes.
//
// The overlay is fully independent from the app's visual system: remove the
// component + this file + the one mount line in App.jsx to revert.

export const SEASONAL_SNOWFALL_CONFIG = Object.freeze({
  // Master on/off switch for the whole feature.
  enabled: true,

  // Active season in Uzbekistan time (Asia/Tashkent, UTC+05:00, no DST).
  // December 25, 2026 00:00:00 through February 15, 2027 23:59:59.999,
  // inclusive. After endDateExclusive the overlay switches itself off without
  // any deployment or network call.
  startDate: '2026-12-25T00:00:00+05:00',
  endDateExclusive: '2027-02-16T00:00:00+05:00',

  // Snowflake counts per viewport class.
  density: Object.freeze({ desktop: 34, tablet: 20, mobile: 12 }),
  breakpoints: Object.freeze({ tabletMin: 640, desktopMin: 1024 }),

  // Visual tuning knobs.
  speedMultiplier: 1, // >1 = faster fall, <1 = slower fall
  opacity: 1, // 0..1 global multiplier on each flake's transparency
  fallDurationSeconds: Object.freeze({ min: 15, max: 29 }),
  crystalRatio: 0.4, // share of recognizable snowflake shapes (rest are tiny particles)
  crystalSizePx: Object.freeze({ min: 7, max: 13.5 }),
  particleSizePx: Object.freeze({ min: 1.6, max: 3.8 }),
  driftPx: Object.freeze({ min: 14, max: 46 }),

  // Local-only user preference key (never sent to the server).
  storageKey: 'dave-academy-seasonal-snowfall',
});

// Routes where the decoration is hidden to protect concentration: active
// exams, placement tests, homework, online tests, lesson study, reading
// exercises, vocabulary library and game play. List pages (e.g. /lessons,
// /games) keep the decoration; active task screens do not.
export const SNOWFALL_EXCLUDED_ROUTES = Object.freeze([
  /^\/exams(?:\/|$)/,
  /^\/my-exams(?:\/|$)/,
  /^\/homework(?:\/|$)/,
  /^\/my-homework(?:\/|$)/,
  /^\/online-tests(?:\/|$)/,
  /^\/placement(?:\/|$)/,
  /^\/placement-review(?:\/|$)/,
  /^\/reading(?:\/|$)/,
  /^\/vocab-library(?:\/|$)/,
  /^\/lessons\/[^/]+(?:\/|$)/, // Lesson Hub (list page /lessons is allowed)
  /^\/my-lessons\/[^/]+(?:\/|$)/, // Student Lesson Hub
  /^\/word-scramble(?:\/|$)/,
  /^\/vocabulary-quiz(?:\/|$)/,
  /^\/word-match(?:\/|$)/,
  /^\/speed-challenge(?:\/|$)/,
  /^\/word-builder(?:\/|$)/,
  /^\/sentence-scramble(?:\/|$)/,
  /^\/hangman(?:\/|$)/,
  /^\/grammar-battle(?:\/|$)/,
  /^\/picture-quiz(?:\/|$)/,
  /^\/picture-word(?:\/|$)/,
  /^\/geography(?:\/|$)/,
]);

function getDefaultStorage() {
  try {
    return typeof globalThis !== 'undefined' && globalThis.localStorage ? globalThis.localStorage : null;
  } catch {
    return null;
  }
}

export function getSnowfallWindow(config = SEASONAL_SNOWFALL_CONFIG) {
  const startMs = Date.parse(config?.startDate ?? '');
  const endMs = Date.parse(config?.endDateExclusive ?? '');
  return { startMs, endMs };
}

// Returns { active, reason } for any instant. Reason is useful for QA and
// diagnostics: disabled | invalid | before-season | active | after-season.
export function getSnowfallSeasonState(now = new Date(), config = SEASONAL_SNOWFALL_CONFIG) {
  if (!config?.enabled) return { active: false, reason: 'disabled' };
  const nowMs = now instanceof Date ? now.getTime() : Date.parse(now);
  const { startMs, endMs } = getSnowfallWindow(config);
  if (
    !Number.isFinite(nowMs) ||
    !Number.isFinite(startMs) ||
    !Number.isFinite(endMs) ||
    endMs <= startMs
  ) {
    return { active: false, reason: 'invalid' };
  }
  if (nowMs < startMs) return { active: false, reason: 'before-season' };
  if (nowMs >= endMs) return { active: false, reason: 'after-season' };
  return { active: true, reason: 'active' };
}

export function isSnowfallSeasonActive(now = new Date(), config = SEASONAL_SNOWFALL_CONFIG) {
  return getSnowfallSeasonState(now, config).active;
}

// Milliseconds until the next season boundary (start or end), or null once
// the season is over or disabled/invalid.
export function msUntilSnowfallBoundary(now = new Date(), config = SEASONAL_SNOWFALL_CONFIG) {
  if (!config?.enabled) return null;
  const nowMs = now instanceof Date ? now.getTime() : Date.parse(now);
  const { startMs, endMs } = getSnowfallWindow(config);
  if (
    !Number.isFinite(nowMs) ||
    !Number.isFinite(startMs) ||
    !Number.isFinite(endMs) ||
    endMs <= startMs ||
    nowMs >= endMs
  ) {
    return null;
  }
  if (nowMs < startMs) return startMs - nowMs;
  return endMs - nowMs;
}

export function getSnowfallViewportBucket(viewportWidth, config = SEASONAL_SNOWFALL_CONFIG) {
  const width = Number(viewportWidth);
  if (!Number.isFinite(width)) return 'desktop';
  const breakpoints = config?.breakpoints ?? SEASONAL_SNOWFALL_CONFIG.breakpoints;
  if (width < breakpoints.tabletMin) return 'mobile';
  if (width < breakpoints.desktopMin) return 'tablet';
  return 'desktop';
}

export function getSnowfallDensity(viewportWidth, config = SEASONAL_SNOWFALL_CONFIG) {
  const bucket = getSnowfallViewportBucket(viewportWidth, config);
  const density = config?.density ?? SEASONAL_SNOWFALL_CONFIG.density;
  return Number(density[bucket]) || 0;
}

export function isExcludedSnowfallPath(pathname, patterns = SNOWFALL_EXCLUDED_ROUTES) {
  const path = typeof pathname === 'string' && pathname ? pathname : '/';
  return (patterns || []).some((pattern) => pattern.test(path));
}

// Local decorative preference. Defaults to enabled; only an explicit local
// "off" disables it. Storage errors (private mode, disabled storage) are
// ignored and fall back to enabled.
export function readSnowfallEnabled(storage = getDefaultStorage(), config = SEASONAL_SNOWFALL_CONFIG) {
  try {
    if (!storage) return true;
    return storage.getItem(config.storageKey) !== 'off';
  } catch {
    return true;
  }
}

export function writeSnowfallEnabled(enabled, storage = getDefaultStorage(), config = SEASONAL_SNOWFALL_CONFIG) {
  try {
    if (!storage) return;
    storage.setItem(config.storageKey, enabled ? 'on' : 'off');
  } catch {
    /* storage unavailable: preference simply won't persist */
  }
}

// Small deterministic PRNG so the decorative field is stable across renders
// and identical for the same count (no layout jitter on re-render).
function mulberry32(seed) {
  let t = seed >>> 0;
  return function next() {
    t = (t + 0x6d2b79f5) >>> 0;
    let x = t;
    x = Math.imul(x ^ (x >>> 15), x | 1);
    x ^= x + Math.imul(x ^ (x >>> 7), x | 61);
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}

const round = (value, places = 2) => {
  const factor = 10 ** places;
  return Math.round(value * factor) / factor;
};

// Generates all per-flake parameters once. No randomness per frame.
export function generateSnowflakes(count, config = SEASONAL_SNOWFALL_CONFIG) {
  const cfg = { ...SEASONAL_SNOWFALL_CONFIG, ...config };
  const safeCount = Math.max(0, Math.min(80, Math.floor(Number(count) || 0)));
  const rnd = mulberry32(0x5eed5f0a ^ safeCount);
  const speed = Number.isFinite(cfg.speedMultiplier) && cfg.speedMultiplier > 0 ? cfg.speedMultiplier : 1;
  const opacityScale = Number.isFinite(cfg.opacity) ? Math.max(0, Math.min(1, cfg.opacity)) : 1;
  const flakes = [];

  for (let i = 0; i < safeCount; i += 1) {
    const crystal = rnd() < cfg.crystalRatio;
    const sizeRange = crystal ? cfg.crystalSizePx : cfg.particleSizePx;
    const x = 2 + rnd() * 96; // vw, kept clear of hard edges so drift never clips abruptly
    const size = sizeRange.min + rnd() * (sizeRange.max - sizeRange.min);
    const baseDuration = cfg.fallDurationSeconds.min + rnd() * (cfg.fallDurationSeconds.max - cfg.fallDurationSeconds.min);
    const duration = baseDuration / speed;
    const delay = rnd() * duration; // negative delay in CSS -> field starts fully populated
    const driftMagnitude = cfg.driftPx.min + rnd() * (cfg.driftPx.max - cfg.driftPx.min);
    const drift = (rnd() < 0.5 ? -1 : 1) * driftMagnitude;
    const opacity = (0.36 + rnd() * 0.44) * opacityScale;
    const spinDirection = rnd() < 0.5 ? -1 : 1;
    const spinDuration = 18 + rnd() * 20;

    flakes.push({
      id: i,
      kind: crystal ? 'crystal' : 'particle',
      x: round(x, 2),
      size: round(size, 2),
      duration: round(duration, 2),
      delay: round(delay, 2),
      drift: round(drift, 1),
      opacity: round(opacity, 3),
      // Smooth loop for a six-fold snowflake: rotating by 60 degrees is seamless.
      spinAngle: spinDirection * 60,
      spinDuration: round(spinDuration, 2),
    });
  }
  return flakes;
}
