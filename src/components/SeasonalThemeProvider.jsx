// SeasonalThemeProvider.jsx
// Provides seasonal theme context ONLY - no DOM manipulation

import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { getActiveTheme, setThemeMode, getAvailableThemes, prefersReducedMotion } from '../utils/seasonalTheme';

const SeasonalThemeContext = createContext(null);

export function useSeasonalTheme() {
  const context = useContext(SeasonalThemeContext);
  if (!context) {
    throw new Error('useSeasonalTheme must be used within a SeasonalThemeProvider');
  }
  return context;
}

export function SeasonalThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => getActiveTheme());
  const [reducedMotion, setReducedMotion] = useState(false);

  // Listen for storage changes (admin changes in another tab)
  useEffect(() => {
    const handleStorage = (e) => {
      if (e.key === 'dave-seasonal-theme-mode' || e.key === 'dave-seasonal-manual-theme') {
        setTheme(getActiveTheme());
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  // Check reduced motion preference
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);
    const handler = (e) => setReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  // Update theme when season changes (check daily)
  useEffect(() => {
    const checkSeason = () => {
      const newTheme = getActiveTheme();
      if (newTheme.season !== theme.season || newTheme.isNewYear !== theme.isNewYear) {
        setTheme(newTheme);
      }
    };
    const interval = setInterval(checkSeason, 60 * 60 * 1000);
    return () => clearInterval(interval);
  }, [theme.season, theme.isNewYear]);

  const changeThemeMode = useCallback((mode, manualTheme = null) => {
    setThemeMode(mode, manualTheme);
    setTheme(getActiveTheme());
  }, []);

  const value = {
    ...theme,
    reducedMotion,
    availableThemes: getAvailableThemes(),
    setThemeMode: changeThemeMode,
  };

  return (
    <SeasonalThemeContext.Provider value={value}>
      {children}
    </SeasonalThemeContext.Provider>
  );
}