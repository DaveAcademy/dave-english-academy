// practiceSession.js — Phase 4.0 Stage 3: pure practice-session logic.
// Selection (weak-first), per-mode stat aggregation, session summary.
// No storage, no React — fully testable.

// Personal per-mode stats shape (from practiceStore hydration):
// stats = { '<entryId>::<mode>': { attempts, correct, streak, last } }

// Weak entry+mode: ≥2 attempts and accuracy < 50%.
export function isWeak(rec) {
  return !!rec && rec.attempts >= 2 && rec.correct / rec.attempts < 0.5;
}

// Entries with weak (entry, mode) pairs, strongest need first
// (lowest accuracy, then fewest attempts).
export function weakEntries(stats, entries) {
  const byId = new Map(entries.map(e => [e.id, e]));
  const weak = [];
  for (const [k, rec] of Object.entries(stats || {})) {
    if (!isWeak(rec)) continue;
    const entryId = k.split('::')[0];
    const mode = k.split('::')[1];
    const entry = byId.get(entryId);
    if (!entry) continue;
    weak.push({ entry, mode, accuracy: rec.correct / rec.attempts, attempts: rec.attempts });
  }
  return weak.sort((a, b) => a.accuracy - b.accuracy || a.attempts - b.attempts)
    .map(w => ({ entry: w.entry, mode: w.mode }));
}

// Build one practice session (max `count` exercises):
// 1. weak (entry, mode) pairs first — exactly the weak mode for that entry
// 2. then fresh entries in the library learning order, cycling the four modes
// Deterministic given `seed`.
export function buildSession(stats, entries, level = 'B', count = 10, seed = 'p') {
  let h = 2166136261;
  for (const ch of seed) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); }
  const rng = () => { h = Math.imul(h ^ (h >>> 15), 1 | h); h = (h + 0x6D2B79F5) | 0; let t = Math.imul(h ^ (h >>> 7), 61 | h); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const byId = new Map(entries.map(e => [e.id, e]));
  const items = [];
  const used = new Set();
  for (const w of weakEntries(stats, entries)) {
    if (items.length >= count) break;
    items.push({ entry: w.entry, mode: w.mode });
    used.add(w.entry.id + '::' + w.mode);
  }
  const MODE_CYCLE = ['meaning-recall', 'fill-blank', 'listening', 'sentence-building'];
  let cycle = 0;
  const fresh = entries
    .filter(e => e.cefr === level || level === 'all')
    .sort((a, b) => a.learningOrder - b.learningOrder);
  for (const entry of fresh) {
    if (items.length >= count) break;
    const mode = MODE_CYCLE[cycle % MODE_CYCLE.length];
    cycle++;
    const key = entry.id + '::' + mode;
    if (used.has(key)) continue;
    used.add(key);
    items.push({ entry, mode });
  }
  // fill any remainder from the full pool regardless of level filter
  if (items.length < count) {
    for (const entry of [...entries].sort(() => rng() - 0.5)) {
      if (items.length >= count) break;
      const mode = MODE_CYCLE[cycle % MODE_CYCLE.length];
      cycle++;
      const key = entry.id + '::' + mode;
      if (used.has(key)) continue;
      used.add(key);
      items.push({ entry, mode });
    }
  }
  return items.slice(0, count);
}

// Aggregate one completed session's results for the summary screen.
// results: [{ mode, pass, skipped }]
export function sessionSummary(results) {
  const byMode = {};
  for (const r of results) {
    byMode[r.mode] = byMode[r.mode] || { attempts: 0, correct: 0, skipped: 0 };
    byMode[r.mode].attempts++;
    if (r.skipped) byMode[r.mode].skipped++;
    else if (r.pass) byMode[r.mode].correct++;
  }
  const total = results.length;
  const correct = results.filter(r => !r.skipped && r.pass).length;
  const skipped = results.filter(r => r.skipped).length;
  return { total, correct, skipped, byMode };
}
