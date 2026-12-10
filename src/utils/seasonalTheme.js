// Seasonal Theme System for Dave English Academy
// Determines current season based on Asia/Tashkent timezone
// Supports admin override and temporary New Year decorations

const SEASONS = {
  WINTER: 'winter',
  SPRING: 'spring',
  SUMMER: 'summer',
  AUTUMN: 'autumn',
  NONE: 'none',
};

const STORAGE_KEYS = {
  THEME_MODE: 'dave-seasonal-theme-mode', // 'auto' | 'manual' | 'disabled'
  MANUAL_THEME: 'dave-seasonal-manual-theme', // one of SEASONS
};

const NEW_YEAR_START = { month: 12, day: 25 }; // Dec 25
const NEW_YEAR_END = { month: 1, day: 10 }; // Jan 10

/**
 * Get current date in Asia/Tashkent timezone (UTC+5)
 */
function getTashkentDate() {
  const now = new Date();
  // Tashkent is UTC+5 year-round (no DST)
  const tashkentOffset = 5 * 60; // minutes
  const localOffset = now.getTimezoneOffset(); // minutes, negative for east
  const offsetDiff = tashkentOffset + localOffset; // difference in minutes
  return new Date(now.getTime() + offsetDiff * 60 * 1000);
}

/**
 * Check if current date falls within New Year period (Dec 25 - Jan 10)
 */
export function isNewYearPeriod(date = getTashkentDate()) {
  const month = date.getMonth() + 1; // 1-12
  const day = date.getDate();

  if (month === 12 && day >= NEW_YEAR_START.day) return true;
  if (month === 1 && day <= NEW_YEAR_END.day) return true;
  return false;
}

/**
 * Get the current season based on month (Asia/Tashkent)
 * Winter: Dec, Jan, Feb (12, 1, 2)
 * Spring: Mar, Apr, May (3, 4, 5)
 * Summer: Jun, Jul, Aug (6, 7, 8)
 * Autumn: Sep, Oct, Nov (9, 10, 11)
 */
export function getCurrentSeason(date = getTashkentDate()) {
  const month = date.getMonth() + 1; // 1-12

  if (month === 12 || month === 1 || month === 2) return SEASONS.WINTER;
  if (month >= 3 && month <= 5) return SEASONS.SPRING;
  if (month >= 6 && month <= 8) return SEASONS.SUMMER;
  if (month >= 9 && month <= 11) return SEASONS.AUTUMN;
  return SEASONS.NONE;
}

/**
 * Get the active seasonal theme considering admin settings
 * @returns {Object} { season, isNewYear, isDisabled, mode, manualTheme }
 */
export function getActiveTheme() {
  const mode = localStorage.getItem(STORAGE_KEYS.THEME_MODE) || 'auto';
  const manualTheme = localStorage.getItem(STORAGE_KEYS.MANUAL_THEME);

  if (mode === 'disabled') {
    return {
      season: SEASONS.NONE,
      isNewYear: false,
      isDisabled: true,
      mode,
      manualTheme: null,
    };
  }

  if (mode === 'manual' && manualTheme && manualTheme !== SEASONS.NONE) {
    const isNY = isNewYearPeriod();
    return {
      season: manualTheme,
      isNewYear: isNY && manualTheme === SEASONS.WINTER,
      isDisabled: false,
      mode,
      manualTheme,
    };
  }

  // Auto mode
  const season = getCurrentSeason();
  const isNY = isNewYearPeriod() && season === SEASONS.WINTER;
  return {
    season,
    isNewYear: isNY,
    isDisabled: false,
    mode: 'auto',
    manualTheme: null,
  };
}

/**
 * Set theme mode (admin only)
 * @param {'auto' | 'manual' | 'disabled'} mode
 * @param {string} [manualTheme] - required when mode is 'manual'
 */
export function setThemeMode(mode, manualTheme = null) {
  localStorage.setItem(STORAGE_KEYS.THEME_MODE, mode);
  if (mode === 'manual' && manualTheme) {
    localStorage.setItem(STORAGE_KEYS.MANUAL_THEME, manualTheme);
  } else if (mode !== 'manual') {
    localStorage.removeItem(STORAGE_KEYS.MANUAL_THEME);
  }
  // Trigger storage event for other tabs
  window.dispatchEvent(new StorageEvent('storage', {
    key: STORAGE_KEYS.THEME_MODE,
    newValue: mode,
    storageArea: localStorage,
  }));
}

/**
 * Get available themes for admin dropdown
 */
export function getAvailableThemes() {
  return [
    { value: SEASONS.WINTER, label: 'Winter' },
    { value: SEASONS.SPRING, label: 'Spring' },
    { value: SEASONS.SUMMER, label: 'Summer' },
    { value: SEASONS.AUTUMN, label: 'Autumn' },
  ];
}

/**
 * Check if reduced motion is preferred
 */
export function prefersReducedMotion() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export { SEASONS, STORAGE_KEYS };