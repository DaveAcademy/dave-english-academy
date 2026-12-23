import { useEffect, useState, useCallback } from 'react';

const KEY = 'dave-theme';

function readStored() {
  try {
    const stored = localStorage.getItem(KEY);
    if (stored === 'dark' || stored === 'light') return stored;
    if (stored === 'system') return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  } catch { /* ignore */ }
  // First-time visitors default to Light Mode (regardless of OS/browser preference).
  return 'light';
}

export function useTheme() {
  const [theme, setTheme] = useState(readStored);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem(KEY, theme); } catch { /* ignore */ }
  }, [theme]);

  const toggle = useCallback(() => setTheme((t) => (t === 'dark' ? 'light' : 'dark')), []);
  return { theme, toggle, isDark: theme === 'dark' };
}

// Apply theme before first render to avoid flash.
export function initTheme() {
  const t = readStored();
  document.documentElement.setAttribute('data-theme', t);
}
