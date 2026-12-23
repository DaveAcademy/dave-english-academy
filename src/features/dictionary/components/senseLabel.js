// senseLabel.js - pure helpers for O9 alternate-translation display.
// Kept free of JSX and React so node tests can exercise the parsing rules
// directly (see tests/o9-alternates.test.mjs).

const KNOWN_POS = new Set([
  'noun', 'verb', 'adjective', 'adverb', 'phrase', 'preposition',
  'conjunction', 'pronoun', 'number', 'exclamation',
]);

// Parse one alternate-translation string. Convention (Batch 2 standard):
// "pos: translation" - e.g. "noun: sevgi". Unknown formats render verbatim.
export function parseSense(raw) {
  if (raw == null) return null;
  const s = String(raw).trim();
  if (!s) return null;
  const idx = s.indexOf(':');
  if (idx > 0) {
    const head = s.slice(0, idx).trim().toLowerCase();
    if (KNOWN_POS.has(head)) {
      const text = s.slice(idx + 1).trim();
      if (text) return { pos: head, text };
    }
  }
  return { pos: null, text: s };
}

// Collect the alternate senses of a dictionary row. Tolerates null,
// a single string, or an array (and arrays with embedded commas already
// split by Postgres text[]).
export function sensesOf(entry) {
  if (!entry) return [];
  const raw = entry.alternate_translations;
  if (raw == null) return [];
  const list = Array.isArray(raw) ? raw : [raw];
  return list.map(parseSense).filter(Boolean);
}

// True when a row has anything extra for SenseList to render.
export function hasSenseData(entry) {
  if (!entry) return false;
  return sensesOf(entry).length > 0 || !!(entry.usage_note && String(entry.usage_note).trim());
}
