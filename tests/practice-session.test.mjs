// Phase 4.0 Stage 3 — practice-session logic tests (dedicated worktree copy).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isWeak, weakEntries, buildSession, sessionSummary } from '../src/features/vocab-library/practiceSession.js';

const ENTRIES = Array.from({ length: 12 }, (_, i) => ({
  id: `B7/B7-0${String(i + 10).padStart(2, '0')}`,
  english: `word${i}`, uzbek: `tarjima${i}`, pos: i % 2 ? 'verb' : 'noun',
  cefr: i < 6 ? 'A2' : 'B1', example_en: `Use word${i} here.`, example_uz: `Bu yerda tarjima${i}.`,
  learningOrder: i * 100, senses: [],
}));

test('isWeak: ≥2 attempts and <50% accuracy', () => {
  assert.equal(isWeak({ attempts: 2, correct: 0 }), true);
  assert.equal(isWeak({ attempts: 4, correct: 2 }), false);
  assert.equal(isWeak({ attempts: 1, correct: 0 }), false);
  assert.equal(isWeak(null), false);
});

test('weakEntries: only weak pairs, sorted weakest-first, existing entries only', () => {
  const stats = {
    'B7/B7-010::meaning-recall': { attempts: 5, correct: 1 },
    'B7/B7-011::listening': { attempts: 3, correct: 2 },
    'GHOST::fill-blank': { attempts: 9, correct: 0 },
    'B7/B7-012::fill-blank': { attempts: 2, correct: 2 },
  };
  const weak = weakEntries(stats, ENTRIES);
  assert.equal(weak.length, 1);
  assert.equal(weak[0].entry.id, 'B7/B7-010');
});

test('buildSession: weak pairs first with their exact mode', () => {
  const stats = {
    'B7/B7-010::listening': { attempts: 4, correct: 1 },
    'B7/B7-011::fill-blank': { attempts: 3, correct: 0 },
  };
  const session = buildSession(stats, ENTRIES, 'A2', 6, 's1');
  assert.equal(session[0].entry.id, 'B7/B7-011');
  assert.equal(session[0].mode, 'fill-blank');
  assert.equal(session[1].entry.id, 'B7/B7-010');
  assert.equal(session[1].mode, 'listening');
});

test('buildSession: respects count and level filter', () => {
  const session = buildSession({}, ENTRIES, 'A2', 4, 's2');
  assert.equal(session.length, 4);
  assert.ok(session.every(x => x.entry.cefr === 'A2'));
});

test('buildSession: deterministic for a fixed seed', () => {
  const a = buildSession({}, ENTRIES, 'B1', 8, 'seed-x');
  const b = buildSession({}, ENTRIES, 'B1', 8, 'seed-x');
  assert.deepEqual(a.map(x => x.entry.id + ':' + x.mode), b.map(x => x.entry.id + ':' + x.mode));
});

test('buildSession: no duplicate (entry, mode) pairs', () => {
  const session = buildSession({}, ENTRIES, 'all', 12, 's3');
  const keys = session.map(x => x.entry.id + '::' + x.mode);
  assert.equal(new Set(keys).size, keys.length);
});

test('sessionSummary: per-mode aggregation with skips', () => {
  const s = sessionSummary([
    { mode: 'meaning-recall', pass: true },
    { mode: 'meaning-recall', pass: false },
    { mode: 'listening', pass: true },
    { mode: 'fill-blank', skipped: true },
  ]);
  assert.equal(s.total, 4);
  assert.equal(s.correct, 2);
  assert.equal(s.skipped, 1);
  assert.equal(s.byMode['meaning-recall'].attempts, 2);
});
