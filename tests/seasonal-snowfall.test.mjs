// Focused tests for the decorative seasonal snowfall config/helpers.
// Run: node tests/seasonal-snowfall.test.mjs

import {
  SEASONAL_SNOWFALL_CONFIG,
  SNOWFALL_EXCLUDED_ROUTES,
  generateSnowflakes,
  getSnowfallDensity,
  getSnowfallSeasonState,
  getSnowfallViewportBucket,
  isExcludedSnowfallPath,
  isSnowfallSeasonActive,
  isSnowfallSuspended,
  msUntilSnowfallBoundary,
  readSnowfallEnabled,
  setSnowfallSuspended,
  writeSnowfallEnabled,
} from '../src/lib/seasonalSnowfall.js';

let passed = 0;
function check(cond, msg) {
  if (!cond) throw new Error(`FAIL: ${msg}`);
  passed += 1;
  console.log(`ok - ${msg}`);
}

const cfg = SEASONAL_SNOWFALL_CONFIG;
const uzbek = (iso) => new Date(iso);

// ---- Central configuration ----
check(cfg.enabled === true, 'snowfall is enabled by default');
check(cfg.startDate === '2026-12-25T00:00:00+05:00', 'season starts Dec 25 2026 00:00 Uzbekistan time');
check(cfg.endDateExclusive === '2027-02-16T00:00:00+05:00', 'season ends after Feb 15 2027 Uzbekistan time');
check(cfg.density.mobile >= 20 && cfg.density.mobile <= 25, 'mobile density 20-25');
check(cfg.density.tablet >= 35 && cfg.density.tablet <= 45, 'tablet density 35-45');
check(cfg.density.desktop >= 60 && cfg.density.desktop <= 70, 'desktop density 60-70');

// ---- Season boundaries (Tashkent = UTC+05:00) ----
check(!isSnowfallSeasonActive(uzbek('2026-12-24T18:59:59.999Z')), '1ms before Dec 25 local is inactive');
check(isSnowfallSeasonActive(uzbek('2026-12-24T19:00:00.000Z')), 'Dec 25 00:00 local is active');
check(isSnowfallSeasonActive(uzbek('2027-02-15T18:59:59.999Z')), 'Feb 15 23:59:59.999 local is active (inclusive)');
check(!isSnowfallSeasonActive(uzbek('2027-02-15T19:00:00.000Z')), 'Feb 16 00:00 local is inactive (expired)');
check(getSnowfallSeasonState(uzbek('2026-12-24T18:00:00Z')).reason === 'before-season', 'reason before-season');
check(getSnowfallSeasonState(uzbek('2026-12-25T12:00:00Z')).reason === 'active', 'reason active');
check(getSnowfallSeasonState(uzbek('2027-02-16T12:00:00Z')).reason === 'after-season', 'reason after-season');
check(
  getSnowfallSeasonState(uzbek('2026-12-25T12:00:00Z'), { ...cfg, enabled: false }).reason === 'disabled',
  'config enabled=false disables snowfall',
);
check(!getSnowfallSeasonState(new Date('invalid')).active, 'invalid date is inactive');
check(
  getSnowfallSeasonState(uzbek('2026-12-25T12:00:00Z'), { ...cfg, startDate: 'bad', endDateExclusive: 'bad' }).reason === 'invalid',
  'invalid season dates are inactive',
);

// ---- Next boundary delays ----
const start = Date.parse(cfg.startDate);
const end = Date.parse(cfg.endDateExclusive);
check(
  msUntilSnowfallBoundary(new Date(start - 1000)) === 1000,
  'msUntilBoundary counts down to season start',
);
check(
  msUntilSnowfallBoundary(new Date(start + 5000)) === end - (start + 5000),
  'msUntilBoundary counts down to season end',
);
check(msUntilSnowfallBoundary(new Date(end)) === null, 'msUntilBoundary is null after season ends');
check(msUntilSnowfallBoundary(new Date(end + 1000)) === null, 'msUntilBoundary is null after expiration');
check(
  msUntilSnowfallBoundary(new Date(start + 5000), { ...cfg, enabled: false }) === null,
  'msUntilBoundary is null when disabled',
);

// ---- Density breakpoints ----
check(getSnowfallViewportBucket(320) === 'mobile', '320 -> mobile');
check(getSnowfallViewportBucket(430) === 'mobile', '430 -> mobile');
check(getSnowfallViewportBucket(639) === 'mobile', '639 -> mobile');
check(getSnowfallViewportBucket(640) === 'tablet', '640 -> tablet');
check(getSnowfallViewportBucket(768) === 'tablet', '768 -> tablet');
check(getSnowfallViewportBucket(1023) === 'tablet', '1023 -> tablet');
check(getSnowfallViewportBucket(1024) === 'desktop', '1024 -> desktop');
check(getSnowfallViewportBucket(1440) === 'desktop', '1440 -> desktop');
check(getSnowfallDensity(390) === cfg.density.mobile, '390 density is mobile');
check(getSnowfallDensity(768) === cfg.density.tablet, '768 density is tablet');
check(getSnowfallDensity(1280) === cfg.density.desktop, '1280 density is desktop');
check(getSnowfallDensity(1440) === cfg.density.desktop, '1440 density is desktop');

// ---- Route exclusions ----
// Disabled only during active student homework exercises, examinations,
// assessments, and reading exercises.
for (const route of [
  '/online-tests/abc-123',   // active online test runner
  '/placement',               // placement assessment
  '/placement/attempt/42',    // active placement attempt
  '/reading/ex-1',            // active reading exercise
]) {
  check(isExcludedSnowfallPath(route) === true, `excluded: ${route}`);
}
for (const route of [
  '/',
  '/login',
  '/features',
  '/about',
  '/contact',
  '/explore',
  '/install',
  '/settings',
  '/students',
  '/groups',
  '/payments',
  '/attendance',
  '/lessons',
  '/lessons/12',
  '/my-lessons',
  '/my-lessons/12',
  '/vocabulary',
  '/games',
  '/game-results',
  '/rankings',
  '/recognition',
  '/reports',
  '/certificates',
  '/my-ranking',
  '/progress',
  '/dictionary',
  '/pet-collection',
  '/my-certificates',
  '/dashboard-v3',
  '/exams',
  '/exams/123',
  '/my-exams',
  '/homework',
  '/homework/123',
  '/my-homework',
  '/online-tests',
  '/placement-review',
  '/reading',
  '/vocab-library',
  '/word-scramble',
  '/vocabulary-quiz',
  '/word-match',
  '/speed-challenge',
  '/word-builder',
  '/sentence-scramble',
  '/hangman',
  '/grammar-battle',
  '/picture-quiz',
  '/picture-word',
  '/geography',
  '/geography/play',
  '/reading-analytics',
  '/online-test-analytics',
  '/exams-history', // must not match /exams prefix without a path boundary
  '/homework-help',
]) {
  check(isExcludedSnowfallPath(route) === false, `allowed: ${route}`);
}
check(Array.isArray(SNOWFALL_EXCLUDED_ROUTES) && SNOWFALL_EXCLUDED_ROUTES.length > 0, 'excluded routes are centralized in config');

// ---- Runtime suspension (no-op without DOM) ----
check(isSnowfallSuspended() === false, 'suspend defaults to false without DOM');
setSnowfallSuspended(true);
setSnowfallSuspended(false);
check(isSnowfallSuspended() === false, 'suspend setters no-op safely without DOM');

// ---- Local preference storage ----
function mockStorage(initial = {}) {
  const map = new Map(Object.entries(initial));
  return {
    getItem: (key) => (map.has(key) ? map.get(key) : null),
    setItem: (key, value) => map.set(key, String(value)),
  };
}
check(readSnowfallEnabled(mockStorage()) === true, 'missing preference defaults to enabled');
check(readSnowfallEnabled(mockStorage({ [cfg.storageKey]: 'off' })) === false, 'stored off disables');
check(readSnowfallEnabled(mockStorage({ [cfg.storageKey]: 'on' })) === true, 'stored on enables');
check(readSnowfallEnabled(mockStorage({ [cfg.storageKey]: 'garbage' })) === true, 'unknown value defaults to enabled');
const storage = mockStorage();
writeSnowfallEnabled(false, storage);
check(storage.getItem(cfg.storageKey) === 'off' && readSnowfallEnabled(storage) === false, 'write false stores off');
writeSnowfallEnabled(true, storage);
check(storage.getItem(cfg.storageKey) === 'on' && readSnowfallEnabled(storage) === true, 'write true stores on');
check(
  readSnowfallEnabled({ getItem() { throw new Error('blocked'); } }) === true,
  'storage read failure falls back to enabled',
);
let wrote = false;
writeSnowfallEnabled(false, { setItem() { wrote = true; throw new Error('blocked'); } });
check(wrote === true, 'storage write failure is caught without throwing');

// ---- Flake generation ----
const desktopFlakes = generateSnowflakes(cfg.density.desktop);
const mobileFlakes = generateSnowflakes(cfg.density.mobile);
check(desktopFlakes.length === cfg.density.desktop, 'desktop flake count matches density');
check(mobileFlakes.length === cfg.density.mobile, 'mobile flake count matches density');
check(JSON.stringify(generateSnowflakes(cfg.density.desktop)) === JSON.stringify(desktopFlakes), 'generation is deterministic');
check(
  desktopFlakes.every((f) => f.kind === 'crystal') && desktopFlakes.every((f) => Number.isInteger(f.design) && f.design >= 0 && f.design <= 7),
  'all flakes are crystal designs (0-7)',
);
check(new Set(desktopFlakes.map((f) => f.design)).size >= 6, 'at least 6 distinct crystal designs used');
check(
  desktopFlakes.every((f) => f.tier === 'small' || f.tier === 'medium' || f.tier === 'large'),
  'all flakes have a size tier',
);
check(
  desktopFlakes.some((f) => f.tier === 'small' && f.size >= 8 && f.size <= 12) &&
    desktopFlakes.some((f) => f.tier === 'medium' && f.size >= 14 && f.size <= 22) &&
    desktopFlakes.some((f) => f.tier === 'large' && f.size >= 24 && f.size <= 32),
  'mixed sizes: small 8-12, medium 14-22, large 24-32 present',
);
check(
  desktopFlakes.every((f) => f.x >= 2 && f.x <= 98),
  'horizontal start positions stay inside viewport bounds',
);
const minDur = cfg.fallDurationSeconds.min * 0.86; // small tier uses 0.86 multiplier
const maxDur = cfg.fallDurationSeconds.max * 1.18; // large tier uses 1.18 multiplier
check(
  desktopFlakes.every((f) => f.duration >= Math.floor(minDur) && f.duration <= Math.ceil(maxDur) + 1),
  'fall durations stay within configured range (tier-adjusted)',
);
check(
  desktopFlakes.every((f) => f.delay >= 0 && f.delay <= f.duration),
  'negative start delays cover the full fall cycle',
);
check(
  desktopFlakes.every((f) => f.opacity > 0 && f.opacity <= 1),
  'flake opacity stays subtle and bounded',
);
check(
  desktopFlakes.every((f) => Math.abs(f.drift) >= cfg.driftPx.min && Math.abs(f.drift) <= cfg.driftPx.max),
  'drift stays within gentle configured range',
);
check(
  desktopFlakes.every((f) => f.spinAngle === 60 || f.spinAngle === -60),
  'crystal spin loops seamlessly on six-fold symmetry',
);
check(
  mobileFlakes.every((f) => Math.abs(f.drift) <= cfg.driftPx.max),
  'mobile drift remains gentle',
);
check(
  desktopFlakes.filter((f) => f.tier === 'large').every((f) => f.opacity >= 0.5) &&
    desktopFlakes.filter((f) => f.tier === 'small').every((f) => f.opacity <= 0.62),
  'layering: large flakes clearer, small flakes softer',
);
const fast = generateSnowflakes(10, { ...cfg, speedMultiplier: 2 });
const normal = generateSnowflakes(10);
check(fast[0].duration === Math.round((normal[0].duration / 2) * 100) / 100, 'speedMultiplier=2 halves fall duration');
const dim = generateSnowflakes(10, { ...cfg, opacity: 0.5 });
check(dim[0].opacity <= 0.5 && dim[0].opacity > 0, 'opacity multiplier scales flake transparency');
check(generateSnowflakes(0).length === 0, 'zero density yields no flakes');

console.log(`\n${passed} checks passed`);


