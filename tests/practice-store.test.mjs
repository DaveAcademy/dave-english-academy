// Phase 4.0 Stage 2 — practiceStore tests (mock Supabase client, no network).
// Covers: per-mode counters, hydration + merge, offline fallback, forged
// user_id protection (uid always from auth.getUser, never from input),
// honest persisted flag, cache-corruption safety.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  loadPracticeCache, savePracticeCache, nextPracticeRecord, practiceKey,
  hydratePractice, recordPractice, mergePracticeRecords,
} from '../src/features/vocab-library/practiceStore.js';

const TODAY = new Date().toISOString().slice(0, 10);
const MOCK_UID = '22222222-2222-2222-2222-222222222222';

// ---------- mock localStorage ----------
function mockStorage() {
  const store = {};
  globalThis.localStorage = {
    getItem: (k) => (k in store ? store[k] : null),
    setItem: (k, v) => { store[k] = v; },
    removeItem: (k) => { delete store[k]; },
    _store: store,
  };
  return store;
}

// ---------- mock Supabase client ----------
function mockSupabase(rows = [], opts = {}) {
  const calls = { upserts: [], selects: 0 };
  const thenable = () => ({
    then: (res, rej) => {
      calls.selects++;
      if (opts.failRead) { rej(new Error('network down')); return; }
      res({ data: rows, error: null });
    },
  });
  const builder = () => ({
    select: () => ({ eq: () => thenable() }),
    upsert: (payload) => ({
      then: (res) => {
        calls.upserts.push(payload);
        return Promise.resolve(opts.failWrite ? { error: { message: 'write failed' } } : { error: null }).then(res);
      },
    }),
  });
  return {
    from: builder,
    auth: { getUser: async () => ({ data: { user: { id: MOCK_UID } } }) },
    calls,
  };
}

test('nextPracticeRecord: counter arithmetic — correct and wrong paths', () => {
  const r1 = nextPracticeRecord(null, true, Date.parse('2026-12-07T00:00:00Z'));
  assert.deepEqual(r1, { attempts: 1, correct: 1, streak: 1, last: '2026-12-07' });
  assert.equal(r1.attempts, 1); assert.equal(r1.correct, 1); assert.equal(r1.streak, 1);
  const r2 = nextPracticeRecord(r1, true);
  assert.equal(r2.attempts, 2); assert.equal(r2.correct, 2); assert.equal(r2.streak, 2);
  const r3 = nextPracticeRecord(r2, false);
  assert.equal(r3.attempts, 3); assert.equal(r3.correct, 2, 'correct unchanged on wrong');
  assert.equal(r3.streak, 0, 'streak resets on wrong');
  assert.ok(r3.correct <= r3.attempts, 'correct <= attempts invariant');
});
test('practiceKey: stable composite key', () => {
  assert.equal(practiceKey('B1/B1-001', 'listening'), 'B1/B1-001::listening');
});

// ---------- merge semantics (re-export of mergeProgress over mode keys) ----------
test('mergePracticeRecords: newest last wins per mode key, tie → higher correct', () => {
  const local = { 'E1::meaning-recall': { attempts: 1, correct: 1, streak: 1, last: '2026-12-01' } };
  const remote = { 'E1::meaning-recall': { attempts: 2, correct: 2, streak: 0, last: '2026-12-02' } };
  assert.equal(mergePracticeRecords(local, remote)['E1::meaning-recall'].attempts, 2);
  const tie = mergePracticeRecords(
    { w: { attempts: 1, correct: 1, streak: 0, last: '2026-12-01' } },
    { w: { attempts: 1, correct: 0, streak: 0, last: '2026-12-01' } });
  assert.equal(tie.w.correct, 1, 'same-day tie → higher correct wins');
});
test('mergePracticeRecords: modes merge independently', () => {
  const merged = mergePracticeRecords(
    { 'E1::listening': { attempts: 1, correct: 0, streak: 0, last: '2026-12-01' } },
    { 'E1::fill-blank': { attempts: 2, correct: 2, streak: 1, last: '2026-12-02' } });
  assert.ok(merged['E1::listening'] && merged['E1::fill-blank']);
});

// ---------- hydration ----------
test('hydratePractice: merges device cache with DB rows per mode and pushes locally-newer', async () => {
  const store = mockStorage();
  savePracticeCache({
    'E1::meaning-recall': { attempts: 3, correct: 3, streak: 2, last: '2026-12-03' }, // device newer
    'E2::listening': { attempts: 1, correct: 0, streak: 0, last: '2026-12-03' },      // local-only
  });
  const rows = [
    { entry_id: 'E1', mode: 'meaning-recall', attempts: 1, correct: 1, streak: 0, last: '2026-12-01' },
    { entry_id: 'E3', mode: 'fill-blank', attempts: 2, correct: 2, streak: 1, last: '2026-12-02' },
  ];
  const db = mockSupabase(rows);
  const merged = await hydratePractice(db);
  assert.equal(merged['E1::meaning-recall'].attempts, 3, 'device-newer wins');
  assert.equal(merged['E3::fill-blank'].attempts, 2, 'db-only hydrated');
  assert.equal(merged['E2::listening'].attempts, 1, 'local-only kept');
  const pushed = db.calls.upserts[0];
  const keys = pushed.map(r => `${r.entry_id}::${r.mode}`).sort();
  assert.deepEqual(keys, ['E1::meaning-recall', 'E2::listening'], 'locally-newer rows pushed');
  assert.ok(pushed.every(r => r.user_id === MOCK_UID), 'user_id always present (RLS with-check)');
  assert.equal(JSON.parse(localStorage.getItem('vocab-practice-v1'))['E1::meaning-recall'].streak, 2, 'merged cache saved');
});

test('hydratePractice: DB failure falls back to device cache (practice never blocked)', async () => {
  const store = mockStorage();
  savePracticeCache({ w: { attempts: 2, correct: 1, streak: 0, last: TODAY } });
  const merged = await hydratePractice(mockSupabase([], { failRead: true }));
  assert.equal(merged.w.attempts, 2, 'cache served when DB unreachable');
});

test('hydratePractice: cache corruption resets to empty without crashing', async () => {
  const store = mockStorage();
  store['vocab-practice-v1'] = '{not json';
  const merged = await hydratePractice(mockSupabase([]));
  assert.deepEqual(merged, {});
});

// ---------- recordPractice ----------
test('recordPractice: computes counters, writes cache AND db, reports persisted=true', async () => {
  const store = mockStorage();
  const db = mockSupabase([]);
  const { record, persisted } = await recordPractice(db, 'B1/B1-001', 'meaning-recall', true);
  assert.deepEqual(
    { attempts: record.attempts, correct: record.correct, streak: record.streak },
    { attempts: 1, correct: 1, streak: 1 });
  assert.equal(persisted, true, 'honest persisted flag on successful write');
  assert.equal(db.calls.upserts.length, 1);
  const row = db.calls.upserts[0];
  assert.equal(row.user_id, MOCK_UID, 'uid from auth.getUser (never from input)');
  assert.equal(row.entry_id, 'B1/B1-001');
  assert.equal(row.mode, 'meaning-recall');
  assert.equal(row.last, TODAY, 'UTC last date updated');
  assert.equal(JSON.parse(localStorage.getItem('vocab-practice-v1'))['B1/B1-001::meaning-recall'].attempts, 1, 'cache updated');
});
test('recordPractice: DB write failure → persisted=false, cache still holds the record', async () => {
  const store = mockStorage();
  const db = mockSupabase([], { failWrite: true });
  const { record, persisted } = await recordPractice(db, 'B9/B9-001', 'listening', true);
  assert.equal(persisted, false, 'honest: never claims success on failed write');
  assert.equal(record.attempts, 1, 'record still computed');
  assert.equal(JSON.parse(localStorage.getItem('vocab-practice-v1'))['B9/B9-001::listening'].attempts, 1, 'device cache holds it for catch-up');
});
test('recordPractice: offline (no client) → cache only, no crash', async () => {
  const store = mockStorage();
  const { persisted } = await recordPractice(null, 'B1/B1-001', 'fill-blank', true);
  assert.equal(persisted, false, 'no client → not persisted');
  assert.equal(JSON.parse(localStorage.getItem('vocab-practice-v1'))['B1/B1-001::fill-blank'].attempts, 1);
});

// ---------- cross-mode independence ----------
test('four modes persist independently under separate keys', async () => {
  const store = mockStorage();
  const db = mockSupabase([]);
  const modes = ['meaning-recall', 'listening', 'fill-blank', 'sentence-building'];
  for (const mode of modes) await recordPractice(db, 'B1/B1-001', mode, true);
  const cache = JSON.parse(localStorage.getItem('vocab-practice-v1'));
  for (const mode of modes) {
    const rec = cache[`B1/B1-001::${mode}`];
    assert.ok(rec && rec.attempts === 1, `${mode} persisted independently`);
  }
  assert.equal(db.calls.upserts.length, 4, '4 db upserts, one per mode');
});
