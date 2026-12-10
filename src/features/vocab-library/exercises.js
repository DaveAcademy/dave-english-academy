// exercises.js — Phase 4.0 Stage 1: pure exercise generators for the four
// practice modes (Meaning Recall, Listening, Fill in the Blank, Sentence
// Building). No storage, no React, no network — fully deterministic given a
// seeded RNG, so every generator is unit-testable.
//
// Design contract (approved Phase 4.0 plan):
// - Exercise = { mode, entryId, prompt, answer, accepted[], choices[], hintLevel, explain }
// - Recognition (choices) never implies mastery; mastery stays with the recall SRS.
// - Level adaptation: 'D' (choices + first-letter hints), 'A' (choices, no hints),
//   'B' (typing primary), 'C' (typing only, strictest).
// - Fill in the Blank is generated ONLY when the headword occurs verbatim in
//   example_en (case-insensitive, word-bounded) — otherwise the generator
//   returns null and callers substitute a Meaning Recall exercise.
// - Sentence Building validation is honest and deterministic (word usage,
//   length, not-a-copy). It does NOT claim semantic or AI grading.

import { normalizeTranslationAnswer } from '../../lib/normalizeTranslation.js';

// ---------- deterministic RNG (mulberry32) ----------
export function seededRng(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export function hashSeed(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
export function rngFor(entryId, mode) { return seededRng(hashSeed(entryId + '::' + mode)); }

// ---------- Uzbek / typing tolerance ----------
// Uzbek apostrophe variants (ʻ ʼ ' ' `) collapse to the canonical letter so
// "so'z", "soʻz" and "so`z" compare equal.
export function normalizeUz(s) {
  return String(s ?? '')
    .replace(/['\u02BC\u02BB`]/g, '\u02BB')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}
export function levenshtein(a, b) {
  if (a === b) return 0;
  const m = a.length, n = b.length;
  if (!m) return n; if (!n) return m;
  let prev = new Array(n + 1), cur = new Array(n + 1);
  for (let j = 0; j <= n; j++) prev[j] = j;
  for (let i = 1; i <= m; i++) {
    cur[0] = i;
    for (let j = 1; j <= n; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    [prev, cur] = [cur, prev];
  }
  return prev[n];
}
// A typed answer matches when it equals the target after normalization,
// or is a single-character typo of it (only for targets of 4+ characters —
// short words must be typed exactly). `rejectSet` (optional) holds the
// normalized forms of OTHER real words: a 1-typo match that would spell a
// different valid word is rejected (bormoq vs kormoq must not pass).
export function matchesTyped(target, given, rejectSet = null) {
  const t = normalizeUz(target);
  const g = normalizeUz(given);
  if (!g) return false;
  if (t === g) return true;
  if (t.length >= 4 && levenshtein(t, g) <= 1) {
    if (rejectSet && rejectSet.has(g)) return false;
    return true;
  }
  return false;
}
// Strip a trailing parenthetical ("dori ichmoq (take medicine)" → "dori ichmoq")
// so sense texts can serve as accepted answers.
export function baseUz(s) {
  return String(s ?? '').replace(/\s*\([^)]*\)\s*/g, ' ').replace(/\s+/g, ' ').trim();
}

// ---------- accepted-answer builder ----------
export function acceptedMeanings(entry) {
  const out = [entry.uzbek];
  for (const s of entry.senses || []) {
    if (s.text) { out.push(s.text, baseUz(s.text)); }
  }
  const b = baseUz(entry.uzbek);
  if (b) out.push(b);
  return [...new Set(out.filter(Boolean))];
}

// ---------- word forms for Sentence Building (stem-tolerant usage check) ----------
// Common irregular English forms: base word → irregular realizations (both
// directions accepted during the usage check).
const IRREGULAR_FORMS = {
  go: ['went', 'gone', 'goes'], see: ['saw', 'seen', 'sees'], take: ['took', 'taken', 'takes'],
  make: ['made', 'makes'], come: ['came', 'comes'], get: ['got', 'gets'],
  give: ['gave', 'given', 'gives'], find: ['found', 'finds'], think: ['thought', 'thinks'],
  tell: ['told', 'tells'], feel: ['felt', 'feels'], leave: ['left', 'leaves'],
  keep: ['kept', 'keeps'], hold: ['held', 'holds'], write: ['wrote', 'written', 'writes'],
  speak: ['spoke', 'spoken', 'speaks'], eat: ['ate', 'eaten', 'eats'], drink: ['drank', 'drunk', 'drinks'],
  run: ['ran', 'runs'], swim: ['swam', 'swum', 'swims'], buy: ['bought', 'buys'],
  bring: ['brought', 'brings'], teach: ['taught', 'teaches'], catch: ['caught', 'catches'],
  build: ['built', 'builds'], sit: ['sat', 'sits'], stand: ['stood', 'stands'],
  understand: ['understood', 'understands'], become: ['became', 'becomes'],
  begin: ['began', 'begun', 'begins'], break: ['broke', 'broken', 'breaks'],
  choose: ['chose', 'chosen', 'chooses'], drive: ['drove', 'driven', 'drives'],
  fall: ['fell', 'fallen', 'falls'], fly: ['flew', 'flown', 'flies'],
  grow: ['grew', 'grown', 'grows'], hear: ['heard', 'hears'], know: ['knew', 'known', 'knows'],
  lose: ['lost', 'loses'], meet: ['met', 'meets'], pay: ['paid', 'pays'],
  say: ['said', 'says'], sell: ['sold', 'sells'], send: ['sent', 'sends'],
  sleep: ['slept', 'sleeps'], spend: ['spent', 'spends'], throw: ['threw', 'thrown', 'throws'],
  wear: ['wore', 'worn', 'wears'], win: ['won', 'wins'], be: ['was', 'were', 'been'],
  have: ['had', 'has'], do: ['did', 'done', 'does'],
};
export function wordForms(word) {
  const w = word.toLowerCase().trim();
  const forms = new Set([w]);
  if (IRREGULAR_FORMS[w]) for (const f of IRREGULAR_FORMS[w]) forms.add(f);
  for (const [base, list] of Object.entries(IRREGULAR_FORMS)) {
    if (list.includes(w)) { forms.add(base); for (const f of list) forms.add(f); }
  }
  forms.add(w + 's');
  if (w.endsWith('y') && w.length > 2) { forms.add(w.slice(0, -1) + 'ies'); forms.add(w.slice(0, -1) + 'i'); }
  if (w.endsWith('e')) { forms.add(w + 'd'); forms.add(w.slice(0, -1) + 'ing'); }
  else { forms.add(w + 'ed'); forms.add(w + 'ing'); }
  if (/[bcdfgklmnprstz]$/.test(w) && w.length >= 3) { forms.add(w + w.slice(-1) + 'ing'); forms.add(w + w.slice(-1) + 'ed'); }
  if (w.endsWith('s')) forms.add(w.slice(0, -1));
  return forms;
}
// Deterministic sentence validation. NOT semantic grading — it checks honest
// mechanical criteria and reports exactly which one failed.
export const MIN_WORDS_BY_LEVEL = { D: 3, A: 4, B: 5, C: 8 };
function validateSentence(entry, sentence, level = 'B') {
  const text = String(sentence ?? '').trim();
  const minWords = MIN_WORDS_BY_LEVEL[level] ?? 4;
  if (!text) return { pass: false, reason: 'empty' };
  const stripped = text.replace(/[.!?]+$/, '');
  if (stripped.length === 0) return { pass: false, reason: 'empty' };
  // strip common abbreviations so their internal periods are not mistaken
  // for sentence ends ("Dr. Smith" is one sentence)
  const abbrevStripped = text.replace(/\b(Dr|Mr|Mrs|Ms|St|vs|etc|e\.g|i\.e|Inc|Ltd|Co)\./gi, '$1');
  // a mid-text sentence ender (followed by more text) = multiple sentences
  if (/([.!?])\s*\S/.test(abbrevStripped.replace(/[.!?]+\s*$/, ''))) return { pass: false, reason: 'single-sentence' };
  const words = stripped.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length < minWords) return { pass: false, reason: 'too-short' };
  // must use a form of the target word (stem-tolerant)
  const forms = wordForms(entry.english);
  const used = words.some(w => forms.has(w.replace(/[^a-z\u02BB\u02BC'-]/g, '')));
  if (!used) return { pass: false, reason: 'word-not-used' };
  // not a verbatim copy of the provided example
  if (stripped.toLowerCase() === String(entry.example_en || '').replace(/[.!?]+$/, '').toLowerCase()) {
    return { pass: false, reason: 'copied-example' };
  }
  return { pass: true, reason: 'ok' };
}

// ---------- distractors ----------
// Prefer same POS, then same level; always unique and never the answer itself.
export function pickDistractors(target, pool, count, field, rng) {
  const r = rng || seededRng(hashSeed(target.english + '|' + field));
  const candidates = pool.filter(p =>
    p.english !== target.english &&
    String(p[field] ?? '').trim() !== '' &&
    String(p[field] ?? '').toLowerCase() !== String(target[field] ?? '').toLowerCase());
  const same = candidates.filter(p => p.pos === target.pos);
  const sameLevel = same.filter(p => p.cefr === target.cefr);
  const ordered = [...shuffle(sameLevel, r), ...shuffle(same.filter(p => !sameLevel.includes(p)), r), ...shuffle(candidates.filter(p => !same.includes(p)), r)];
  const picked = [];
  const seen = new Set([String(target[field] ?? '').toLowerCase()]);
  for (const c of ordered) {
    const v = String(c[field] ?? '').toLowerCase();
    if (seen.has(v)) continue;
    seen.add(v);
    picked.push(c);
    if (picked.length >= count) break;
  }
  return picked;
}
export function shuffle(arr, rng) {
  const r = rng || seededRng(12345);
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

// ---------- mask helper (Fill in the Blank) ----------
export function maskWord(sentence, word) {
  const esc = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp('\\b' + esc + '\\b', 'gi'); // global: EVERY occurrence is masked
  if (!re.test(sentence)) return null;
  return sentence.replace(re, '_____');
}

// ---------- level adaptation ----------
export function choiceCountFor(level) {
  return { D: 3, A: 4 }[level] ?? 0; // B/C: typed, no choices
}
export function hintFor(level, word) {
  return level === 'D' ? word.charAt(0).toUpperCase() + '…' : '';
}

// ---------- Mode 1: Meaning Recall (EN → typed UZ) ----------
export function generateMeaningRecall(entry, level = 'B', pool = []) {
  if (!entry.uzbek) return null;
  const hint = hintFor(level, entry.english);
  // reject set: other entries' uzbek answers — a 1-typo that spells a
  // different real word is rejected (bormoq vs kormoq)
  const reject = new Set();
  for (const p of pool) {
    if (p.english === entry.english) continue;
    for (const a of acceptedMeanings(p)) { const n = normalizeUz(a); if (n.length >= 4) reject.add(n); }
  }
  return {
    mode: 'meaning-recall',
    entryId: entry.id,
    prompt: entry.english,
    promptSub: entry.pos,
    answer: entry.uzbek,
    accepted: acceptedMeanings(entry),
    choices: [],
    hintLevel: hint,
    reject: [...reject],
    explain: `${entry.english} — ${entry.uzbek}. ${entry.example_en} → ${entry.example_uz}`,
    level,
  };
}
// Typed-answer checker for Meaning Recall (normalizer + typo tolerance +
// optional reject set of other real words).
export function checkMeaningRecall(exercise, given, rejectSet = null) {
  if (!given || !String(given).trim()) return { pass: false, reason: 'empty' };
  for (const a of exercise.accepted) {
    if (matchesTyped(a, given, rejectSet)) return { pass: true, reason: normalizeUz(a) === normalizeUz(given) ? 'exact' : 'typo-tolerated' };
  }
  return { pass: false, reason: 'wrong' };
}

// ---------- Mode 2: Listening (audio → typed EN, or MCQ for D/A) ----------
// Reject set: other headwords (normalized) — a 1-typo that spells a different
// real word is rejected by the typed checker.
export function rejectEnglish(pool, entry) {
  const set = new Set();
  for (const p of pool) {
    if (p.english === entry.english) continue;
    const n = String(p.english ?? '').trim().toLowerCase();
    if (n.length >= 4) set.add(n);
  }
  return set;
}
export function generateListening(entry, level = 'B', pool = [], rng = null) {
  const r = rng || rngFor(entry.id, 'listening');
  const choicesCount = choiceCountFor(level);
  if (!entry.english) return null;
  const reject = [...rejectEnglish(pool, entry)];
  if (choicesCount > 0) {
    const distractors = pickDistractors(entry, pool, choicesCount - 1, 'english', r);
    if (distractors.length < Math.min(2, choicesCount - 1)) return null; // not enough distinct distractors
    const choices = shuffle([entry.english, ...distractors.map(d => d.english)], r);
    return {
      mode: 'listening', entryId: entry.id,
      prompt: { playText: entry.english }, promptSub: null,
      answer: entry.english, accepted: [entry.english], choices,
      hintLevel: '', reject,
      explain: `${entry.english} — ${entry.uzbek}`,
      level,
    };
  }
  return {
    mode: 'listening', entryId: entry.id,
    prompt: { playText: entry.english }, promptSub: null,
    answer: entry.english, accepted: [entry.english], choices: [],
    hintLevel: '', reject,
    explain: `${entry.english} — ${entry.uzbek}`,
    level,
  };
}
// Typed checker for listening (exact English, case-insensitive, 1-typo tolerance
// with a reject set of other real headwords).
export function checkListening(exercise, given, rejectSet = null) {
  if (exercise.choices.length > 0) {
    return given === exercise.answer ? { pass: true, reason: 'exact' } : { pass: false, reason: 'wrong-choice' };
  }
  if (!given || !String(given).trim()) return { pass: false, reason: 'empty' };
  const t = exercise.answer.toLowerCase();
  const g = String(given).trim().toLowerCase();
  if (t === g) return { pass: true, reason: 'exact' };
  if (t.length >= 4 && levenshtein(t, g) <= 1) {
    if (rejectSet && rejectSet.has(g)) return { pass: false, reason: 'word-conflict' };
    return { pass: true, reason: 'typo-tolerated' };
  }
  return { pass: false, reason: 'wrong' };
}

// ---------- Mode 3: Fill in the Blank ----------
// Returns null when the entry's example does not contain the headword
// verbatim — callers substitute a Meaning Recall exercise instead.
export function generateFillBlank(entry, level = 'B', pool = [], rng = null) {
  const r = rng || rngFor(entry.id, 'fill-blank');
  if (!entry.example_en || !entry.english) return null;
  const masked = maskWord(entry.example_en, entry.english);
  if (masked === null) return null;
  const reject = [...rejectEnglish(pool, entry)];
  const choicesCount = choiceCountFor(level);
  if (choicesCount > 0) {
    const distractors = pickDistractors(entry, pool, choicesCount - 1, 'english', r);
    if (distractors.length < Math.min(2, choicesCount - 1)) return null;
    const choices = shuffle([entry.english, ...distractors.map(d => d.english)], r);
    return {
      mode: 'fill-blank', entryId: entry.id,
      prompt: masked, promptSub: entry.example_uz ? `(${entry.example_uz})` : null,
      answer: entry.english, accepted: [entry.english], choices,
      hintLevel: '', reject,
      explain: `${entry.example_en} → ${entry.example_uz}`,
      level,
    };
  }
  return {
    mode: 'fill-blank', entryId: entry.id,
    prompt: masked, promptSub: entry.example_uz ? `(${entry.example_uz})` : null,
    answer: entry.english, accepted: [entry.english], choices: [],
    hintLevel: level === 'C' ? 'first-letter' : '', reject,
    explain: `${entry.example_en} → ${entry.example_uz}`,
    level,
  };
}
// Typed checker for fill-blank (exact English, case-insensitive, 1-typo
// tolerance with a reject set of other real headwords).
export function checkFillBlank(exercise, given, rejectSet = null) {
  if (exercise.choices.length > 0) {
    return given === exercise.answer ? { pass: true, reason: 'exact' } : { pass: false, reason: 'wrong-choice' };
  }
  if (!given || !String(given).trim()) return { pass: false, reason: 'empty' };
  const t = exercise.answer.toLowerCase();
  const g = String(given).trim().toLowerCase();
  if (t === g) return { pass: true, reason: 'exact' };
  if (t.length >= 4 && levenshtein(t, g) <= 1) {
    if (rejectSet && rejectSet.has(g)) return { pass: false, reason: 'word-conflict' };
    return { pass: true, reason: 'typo-tolerated' };
  }
  return { pass: false, reason: 'wrong' };
}

// ---------- Mode 4: Sentence Building (production, honest MVP validation) ----------
export function generateSentenceBuilding(entry, level = 'B') {
  if (!entry.english || !entry.example_en) return null;
  return {
    mode: 'sentence-building', entryId: entry.id,
    prompt: { word: entry.english, uzbekHint: entry.uzbek, modelExample: entry.example_en, modelUz: entry.example_uz },
    promptSub: entry.pos,
    answer: null, // graded by validateSentence, not string equality
    accepted: [], choices: [],
    hintLevel: '',
    explain: '', // the model sentence is revealed AFTER the student submits
    level,
    minWords: MIN_WORDS_BY_LEVEL[level] ?? 4,
  };
}
export { validateSentence };

// ---------- session builder ----------
// Build a mixed practice session. Selection: given entries + pool; each
// generated exercise that comes back null is skipped (caller passes the
// whole pool so Listening/Fill-blank can pick distractors).
export function buildPracticeSession(entries, pool, level = 'B', count = 10, seed = 'session') {
  const r = seededRng(hashSeed(seed));
  const order = shuffle(entries, r).slice(0, count);
  const session = [];
  for (const entry of order) {
    // cycle modes deterministically: recall → fill/listening → sentence
    const slot = session.length % 4;
    let ex = null;
    if (slot === 0) ex = generateMeaningRecall(entry, level);
    else if (slot === 1) ex = generateFillBlank(entry, level, pool, rngFor(entry.id, 'fill-blank'));
    else if (slot === 2) ex = generateListening(entry, level, pool, rngFor(entry.id, 'listening'));
    else ex = generateSentenceBuilding(entry, level);
    if (slot === 1 && ex === null) ex = generateMeaningRecall(entry, level); // fallback per plan
    if (ex) session.push(ex);
  }
  return session;
}
