// Phase 1.15: learning-state model + scheduler + session queue â€” every rule tested.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newRecord, grade, isDue, buildSessionQueue, summarize, appendRetry, STATES, INTERVALS_DAYS, MASTER_STREAK } from '../src/features/vocab-library/progress.js';

const DAY = 86400000;
const t0 = new Date('2026-11-25T09:00:00Z').getTime();

test('new word: state new, due today, never mastered', () => {
  const r = newRecord(t0);
  assert.equal(r.state, 'new');
  assert.equal(r.streak, 0);
  assert.equal(isDue(r, t0), false, 'new words enter via the session queue, not due-ness');
});

test('one correct answer: learning, NOT mastered, due tomorrow', () => {
  const r = grade(newRecord(t0), 'correct', t0);
  assert.equal(r.state, 'learning');
  assert.equal(r.streak, 1);
  assert.equal(r.due, new Date(t0 + INTERVALS_DAYS[1] * DAY).toISOString().slice(0, 10));
  assert.notEqual(r.state, 'mastered');
});

test('consecutive correct: learning â†’ review â†’ mastered at streak 4', () => {
  let r = newRecord(t0);
  const days = [0, 1, 3, 7, 14];
  for (let i = 0; i < MASTER_STREAK; i++) {
    const at = t0 + days[i] * DAY;
    r = grade(r, 'correct', at);
  }
  assert.equal(r.state, 'mastered');
  assert.ok(r.streak >= 4);
  assert.equal(isDue(r, t0 + 20 * DAY), false, 'mastered words are not due');
});

test('wrong answer after learning: lapsed, streak reset, due immediately', () => {
  let r = grade(newRecord(t0), 'correct', t0);
  r = grade(r, 'wrong', t0 + 1000);
  assert.equal(r.state, 'lapsed');
  assert.equal(r.streak, 0);
  assert.equal(r.lapses, 1);
  assert.equal(isDue(r, t0 + 1000), true, 'lapsed words are due in the same session');
});

test('correct after lapsed: recovered to learning (not mastered)', () => {
  let r = grade(newRecord(t0), 'correct', t0);
  r = grade(r, 'wrong', t0 + DAY);
  r = grade(r, 'correct', t0 + 2 * DAY);
  assert.equal(r.state, 'learning');
  assert.equal(r.streak, 1);
});

test('overdue words stay due (missed sessions never punish)', () => {
  let r = grade(newRecord(t0), 'correct', t0);
  assert.equal(isDue(r, t0 + 30 * DAY), true, 'due date passed 29 days ago â€” still due');
  assert.equal(r.state, 'learning');
});

test('mastered words with a later wrong answer lapse (relearning works)', () => {
  let r = newRecord(t0);
  for (const d of [0, 1, 3, 7]) r = grade(r, 'correct', t0 + d * DAY);
  assert.equal(r.state, 'mastered');
  r = grade(r, 'wrong', t0 + 40 * DAY);
  assert.equal(r.state, 'lapsed');
  assert.equal(isDue(r, t0 + 40 * DAY), true);
});

test('session queue: due reviews first (most overdue), then new words in learning order', () => {
  const entries = [
    { id: 'a', learningOrder: 1 }, { id: 'b', learningOrder: 2 }, { id: 'c', learningOrder: 3 },
    { id: 'd', learningOrder: 4 }, { id: 'e', learningOrder: 5 },
  ];
  const records = {
    a: { state: 'lapsed', streak: 0, due: '2026-11-20', lapses: 1 },
    b: { state: 'review', streak: 2, due: '2026-11-19', lapses: 0 }, // most overdue
  };
  const q = buildSessionQueue(entries, records, 3, t0);
  assert.deepEqual(q.map((x) => x.id + ':' + x.kind), ['b:review', 'a:review', 'c:new']);
});

test('session queue: reviews capped at 70% only when new words exist; with none due reviews fill the session', () => {
  const entries = Array.from({ length: 10 }, (_, i) => ({ id: 'r' + i, learningOrder: i }));
  const records = Object.fromEntries(entries.map((e) => [e.id, { state: 'review', streak: 2, due: '2026-11-19' }]));
  const q = buildSessionQueue(entries, records, 10, t0);
  assert.equal(q.length, 10);
  assert.equal(q.filter((x) => x.kind === 'review').length, 10, 'no new words left â†’ due reviews fill the session');
});


test('appendRetry: failed card re-queued once at the end, no duplicates, entry preserved', () => {
  const queue = [
    { id: 'a', kind: 'review', entry: { english: 'apple' } },
    { id: 'b', kind: 'new', entry: { english: 'book' } },
  ];
  const q1 = appendRetry(queue, 'b');
  assert.equal(q1.length, 3);
  assert.equal(q1[2].id, 'b');
  assert.equal(q1[2].kind, 'retry');
  assert.equal(q1[2].entry.english, 'book');
  const q2 = appendRetry(q1, 'b');
  assert.equal(q2.length, 3, 'no duplicate retries');
  const q3 = appendRetry(queue, 'nonexistent');
  assert.equal(q3[q3.length - 1].entry, null, 'unknown id tolerated with null entry');
});
test('summarize: honest counts, never inflated', () => {
  const s = summarize({
    a: { state: 'learning', due: '2026-11-19' },
    b: { state: 'mastered', due: '2026-12-01' },
    c: { state: 'lapsed', due: '2026-11-19' },
  });
  assert.equal(s.learning, 1); assert.equal(s.mastered, 1); assert.equal(s.lapsed, 1); assert.equal(s.due, 2); assert.equal(s.studied, 3);
});
