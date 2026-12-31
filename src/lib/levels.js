export { LEVELS } from '../features/games/utils/levels.js';

// On-screen name for a level key. Prefers the admin-renamable stored
// label (level_labels table, exposed as levelLabels from useAcademy())
// and falls back to the `t` lookup, then to `Level X` - so pages render
// identically where no custom label was ever saved.
export function levelDisplayName(level, labels, t) {
  if (!level) {
    if (typeof t === 'function') return t('common:noLevel', { defaultValue: 'No level' });
    return 'No level';
  }
  const stored = labels?.[level];
  if (typeof stored === 'string' && stored.trim()) return stored;
  if (typeof t === 'function') return t(`common:level${level}`, { defaultValue: `Level ${level}` });
  return `Level ${level}`;
}

// Short display token for a level key inside generic templates and literals
// (e.g. "Level {{level}}"). The legacy internal identifier A1 is the
// academy's D level; it stays mapped to D for display and for reads during
// the transition window.
const LEVEL_TOKENS = { A1: 'D' };
export function levelToken(level) {
  return LEVEL_TOKENS[level] ?? level;
}

// Canonical Academy level key: legacy A1 rows (pre-migration) read as D.
export function normalizeAcademyLevel(level) {
  return level === 'A1' ? 'D' : level;
}
