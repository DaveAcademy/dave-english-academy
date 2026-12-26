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
  density: Object.freeze({ desktop: 64, tablet: 40, mobile: 22 }),
  breakpoints: Object.freeze({ tabletMin: 640, desktopMin: 1024 }),

  // Visual tuning knobs.
  speedMultiplier: 1, // >1 = faster fall, <1 = slower fall
  opacity: 1, // 0..1 global multiplier on each flake's transparency
  fallDurationSeconds: Object.freeze({ min: 14, max: 32 }),
  // Crystal designs are used for all flakes (recognizable snow crystals).
  // Sizes are distributed into three depth tiers for a layered look.
  sizeTiers: Object.freeze({
    small: Object.freeze({ min: 8, max: 12, weight: 0.42 }),
    medium: Object.freeze({ min: 14, max: 22, weight: 0.36 }),
    large: Object.freeze({ min: 24, max: 32, weight: 0.22 }),
  }),
  driftPx: Object.freeze({ min: 12, max: 54 }),

  // Local-only user preference key (never sent to the server).
  storageKey: 'dave-academy-seasonal-snowfall',
});

// Routes where snowfall is hidden: ONLY active student homework exercises,
// examinations, assessments, and reading exercises. Admin/teacher management
// sections and student overview/navigation pages keep snowfall.
export const SNOWFALL_EXCLUDED_ROUTES = Object.freeze([
  /^\/online-tests\/[^/]+(?:\/|$)/, // active online test runner (list /online-tests stays enabled)
  /^\/placement(?:\/|$)/, // placement assessment (landing + active attempt)
  /^\/reading\/[^/]+(?:\/|$)/, // active reading exercise (library /reading stays enabled)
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

// Temporary runtime suspension for active in-page exercises (e.g. homework
// doing mode on a list/overview route). Does not persist.
export function isSnowfallSuspended() {
  try { return document.documentElement.dataset.snowfallSuspended === '1'; } catch { return false; }
}

export function setSnowfallSuspended(suspended) {
  try {
    if (suspended) document.documentElement.dataset.snowfallSuspended = '1';
    else delete document.documentElement.dataset.snowfallSuspended;
    window.dispatchEvent(new CustomEvent('snowfall-suspend-change', { detail: { suspended: !!suspended } }));
  } catch { /* no-op */ }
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

function pickTier(rnd, tiers) {
  const entries = Object.entries(tiers || {});
  const total = entries.reduce((sum, [, t]) => sum + (Number(t?.weight) || 0), 0) || 1;
  let r = rnd() * total;
  for (const [name, t] of entries) {
    r -= Number(t?.weight) || 0;
    if (r <= 0) return { name, ...t };
  }
  const last = entries[entries.length - 1];
  return { name: last[0], ...last[1] };
}

// Generates all per-flake parameters once. No randomness per frame.
export function generateSnowflakes(count, config = SEASONAL_SNOWFALL_CONFIG) {
  const cfg = { ...SEASONAL_SNOWFALL_CONFIG, ...config };
  const safeCount = Math.max(0, Math.min(120, Math.floor(Number(count) || 0)));
  const rnd = mulberry32(0x5eed5f0a ^ safeCount);
  const speed = Number.isFinite(cfg.speedMultiplier) && cfg.speedMultiplier > 0 ? cfg.speedMultiplier : 1;
  const opacityScale = Number.isFinite(cfg.opacity) ? Math.max(0, Math.min(1, cfg.opacity)) : 1;
  const tiers = cfg.sizeTiers || SEASONAL_SNOWFALL_CONFIG.sizeTiers;
  const flakes = [];

  for (let i = 0; i < safeCount; i += 1) {
    const tier = pickTier(rnd, tiers);
    const x = 2 + rnd() * 96; // vw, kept clear of hard edges so drift never clips abruptly
    const size = tier.min + rnd() * (tier.max - tier.min);
    // Layering: large/near flakes fall a bit slower and read clearer; small/distant faster and softer.
    const tierSlow = tier.name === 'large' ? 1.18 : tier.name === 'medium' ? 1 : 0.86;
    const baseDuration = (cfg.fallDurationSeconds.min + rnd() * (cfg.fallDurationSeconds.max - cfg.fallDurationSeconds.min)) * tierSlow;
    const duration = baseDuration / speed;
    const delay = rnd() * duration; // negative delay in CSS -> field starts fully populated
    const driftMagnitude = cfg.driftPx.min + rnd() * (cfg.driftPx.max - cfg.driftPx.min);
    const drift = (rnd() < 0.5 ? -1 : 1) * driftMagnitude;
    const baseOpacity = tier.name === 'large' ? 0.52 + rnd() * 0.28 : tier.name === 'medium' ? 0.42 + rnd() * 0.32 : 0.28 + rnd() * 0.28;
    const opacity = baseOpacity * opacityScale;
    const spinDirection = rnd() < 0.5 ? -1 : 1;
    const spinDuration = (tier.name === 'large' ? 22 : 16) + rnd() * 18;
    const design = Math.floor(rnd() * 8); // 8 distinct crystal designs

    flakes.push({
      id: i,
      kind: 'crystal',
      tier: tier.name,
      design,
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
