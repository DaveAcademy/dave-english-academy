import { useEffect, useState, useCallback } from 'react';

const KEY = 'dave-academy-theme';

function getInitial() {
  const stored = localStorage.getItem(KEY);
  if (stored === 'dark' || stored === 'light') return stored;
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function useTheme() {
  const [theme, setTheme] = useState(getInitial);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(KEY, theme);
  }, [theme]);

  const toggle = useCallback(() => setTheme((t) => (t === 'dark' ? 'light' : 'dark')), []);
  return { theme, toggle, isDark: theme === 'dark' };
}

// Apply theme before first render to avoid flash.
export function initTheme() {
  const t = getInitial();
  document.documentElement.setAttribute('data-theme', t);
}
