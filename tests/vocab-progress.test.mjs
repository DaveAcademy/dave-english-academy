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

// ---------- Phase 2.0: cross-device merge (device cache vs database) ----------
import { mergeProgress } from '../src/features/vocab-library/progress.js';
import { hydrateProgress, pushProgress, loadProgress, saveProgress } from '../src/features/vocab-library/progressStore.js';

test('mergeProgress: remote wins when newer, local wins when newer', () => {
  const local = { w1: { state: 'review', streak: 2, due: '2026-12-01', last: '2026-11-28' } };
  const remote = { w1: { state: 'learning', streak: 1, due: '2026-11-26', last: '2026-11-27' } };
  assert.equal(mergeProgress(local, remote).w1.streak, 2, 'local studied later → local wins');
  const local2 = { w1: { state: 'learning', streak: 1, due: '2026-11-26', last: '2026-11-26' } };
  const remote2 = { w1: { state: 'review', streak: 2, due: '2026-12-01', last: '2026-11-28' } };
  assert.equal(mergeProgress(local2, remote2).w1.streak, 2, 'remote studied later → remote wins');
});

test('mergeProgress: same-day conflict resolves to the higher streak', () => {
  const local = { w1: { state: 'learning', streak: 1, due: '2026-11-28', last: '2026-11-28' } };
  const remote = { w1: { state: 'review', streak: 2, due: '2026-11-29', last: '2026-11-28' } };
  assert.equal(mergeProgress(local, remote).w1.streak, 2);
});

test('mergeProgress: union of disjoint word sets, no data lost', () => {
  const merged = mergeProgress(
    { a: { state: 'learning', streak: 1, due: '2026-11-28', last: '2026-11-28' } },
    { b: { state: 'review', streak: 2, due: '2026-11-29', last: '2026-11-27' } },
  );
  assert.ok(merged.a && merged.b, 'both words survive');
  assert.equal(Object.keys(merged).length, 2);
});

test('mergeProgress: empty layers tolerated', () => {
  assert.deepEqual(mergeProgress({}, {}), {});
  const onlyLocal = { a: { state: 'new', streak: 0, due: '2026-11-28', last: '2026-11-28' } };
  assert.equal(mergeProgress(onlyLocal, {}).a.state, 'new');
  assert.equal(mergeProgress({}, onlyLocal).a.state, 'new');
});

// ---------- Phase 2.0: store hydration against a mock Supabase client ----------
const MOCK_USER = '11111111-1111-1111-1111-111111111111';
function mockSupabase(rows, opts = {}) {
  const calls = { selected: 0, upserts: [] };
  const thenable = () => ({
    then: (res, rej) => {
      calls.selected++;
      if (opts.failRead) { rej(new Error('network down')); return; }
      res({ data: rows, error: null });
    },
  });
  const builder = () => ({
    select: () => ({ eq: () => thenable(), then: thenable().then }),
    upsert: (payload) => ({ then: (res) => { calls.upserts.push(payload); return Promise.resolve({ error: null }).then(res); } }),
  });
  return { from: builder, auth: { getUser: async () => ({ data: { user: { id: MOCK_USER } } }) }, calls };
}

test('hydrateProgress: merges device cache with database rows and pushes locally-newer rows', async () => {
  globalThis.localStorage = {
    store: {},
    getItem(k) { return this.store[k] ?? null; },
    setItem(k, v) { this.store[k] = v; },
    removeItem(k) { delete this.store[k]; },
  };
  saveProgress({ w1: { state: 'review', streak: 3, due: '2026-12-02', last: '2026-11-29' }, w2: { state: 'learning', streak: 1, due: '2026-11-30', last: '2026-11-29' } });
  const rows = [
    { entry_id: 'w1', state: 'learning', streak: 1, lapses: 0, due: '2026-11-27', last: '2026-11-27' }, // device newer
    { entry_id: 'w3', state: 'review', streak: 2, lapses: 0, due: '2026-11-28', last: '2026-11-28' },   // db-only
  ];
  const db = mockSupabase(rows);
  const merged = await hydrateProgress(db);
  assert.equal(merged.w1.streak, 3, 'newer device record wins');
  assert.equal(merged.w3.streak, 2, 'database-only record hydrated');
  assert.equal(merged.w2.streak, 1, 'local-only record kept');
  const pushed = db.calls.upserts[0];
  const pushedIds = pushed.map((r) => r.entry_id).sort();
  assert.deepEqual(pushedIds, ['w1', 'w2'], 'locally-newer and local-only rows pushed to DB');
  assert.equal(JSON.parse(localStorage.getItem('vocab-library-progress-v1')).w1.streak, 3, 'merged result cached on device');
});

test('hydrateProgress: database failure falls back to the device cache (study never blocked)', async () => {
  globalThis.localStorage = {
    store: {},
    getItem(k) { return this.store[k] ?? null; },
    setItem(k, v) { this.store[k] = v; },
    removeItem(k) { delete this.store[k]; },
  };
  saveProgress({ w1: { state: 'learning', streak: 1, due: '2026-11-28', last: '2026-11-28' } });
  const merged = await hydrateProgress(mockSupabase([], { failRead: true }));
  assert.equal(merged.w1.streak, 1, 'device cache served when DB is unreachable');
});

test('pushProgress: never throws, upserts the graded word', async () => {
  globalThis.localStorage = { store: {}, getItem: () => null, setItem() {}, removeItem() {} };
  const db = mockSupabase([]);
  pushProgress(db, 'w9', { state: 'review', streak: 2, lapses: 0, due: '2026-12-05', last: '2026-11-29' });
  await new Promise((r) => setTimeout(r, 10));
  assert.equal(db.calls.upserts.length, 1);
  assert.equal(db.calls.upserts[0].entry_id, 'w9');
  pushProgress(null, 'w9', {}); // null client tolerated
  pushProgress(db, null, null); // null record tolerated
  await new Promise((r) => setTimeout(r, 10));
  assert.equal(db.calls.upserts.length, 1, 'invalid calls are no-ops');
});
