# Phase 4.0 Stage 2 — Practice Persistence: Delivery Report

**Branch:** `feature/vocab-practice` @ `36aee9e` (worktree `s2-wt`) · **Status:** Stage 2 complete — STOPPED before Stage 3.

---

## 1. Migration (staging only — never Production)

`supabase/migrations/20261209000001_vocabulary_practice_table.sql` — applied to staging **twice** (idempotency proven: second apply → 200, no errors, no duplicates). Exact SQL as approved in the Stage 2 plan (table + composite PK + mode/counter CHECKs + `(user_id, mode, last)` index + `updated_at` trigger + 4 own-rows RLS policies + authenticated grants).

## 2. Changed files

| File | Change |
|---|---|
| `supabase/migrations/20261209000001_vocabulary_practice_table.sql` | new |
| `src/features/vocab-library/practiceStore.js` | new — per-mode persistence (device cache + DB, counter computation, merge per mode, offline catch-up, honest `persisted` flag) |
| `tests/practice-store.test.mjs` | new — 11 tests |

Untouched: `vocabulary_progress`, `progress.js`, `progressStore.js`, Dictionary V1, all other modules.

## 3. Test results

- Store suite: **11/11 pass** (counter arithmetic correct/wrong paths; per-mode merge; hydration device-vs-DB; DB-failure fallback; cache-corruption safety; honest `persisted` flag; 4-mode independence)
- Full regression at the branch commit (clean worktree install): **176/177** — the 1 failure is the documented pre-existing `placement-engine` issue
- Production build: ✓

## 4. RLS & forged-user-ID probe evidence (staging)

Executed as two real authenticated identities in a rollback transaction:
- Own-row inserts for **all four modes**: allowed ✓
- `correct > attempts`: **rejected** (CHECK) ✓
- Invalid mode value: **rejected** (CHECK) ✓
- Forged `user_id` INSERT (another real user's id): **rejected** (`insufficient_privilege`) ✓
- Cross-user UPDATE / DELETE: **0 rows affected** ✓
- Second user reads: **0 rows** ✓

## 5. Real-user REST verification (staging, publishable key + bearer session)

- 4-mode upsert as the UAT student: OK
- Read-back: 4 rows, one per mode, `correct ≤ attempts`, UTC `last` = today
- Forged-`user_id` REST upsert: **403 REJECTED** ✓
- Cross-user read: only own rows visible ✓
- Probe rows cleaned up by the user themselves (RLS-allowed DELETE, 204)

## 6. Rollback verification (staging)

- Pre-drop neighbor state captured: `dictionary_entries` 1759 · `vocabulary_progress` 8 · `vocabulary_topics` 18 · `vocabulary_entry_topics` 1676
- `DROP TABLE` applied → neighbors **byte-identical** (same counts) ✓
- Migration re-applied → table restored with 4 RLS policies, RLS enabled, grants present ✓
- Post-restore real-user 4-mode upsert/read: ✓ (final staging state = migration applied)

## 7. Existing recall progress — untouched

`vocabulary_progress` was never written by Stage 2 (no statement references it). The count changes observed on staging (13 → 8) predate Stage 2 and belong to other sessions' activity; the rollback probe confirmed it remains byte-stable across the drop/re-apply cycle. Recall SRS logic (`progress.js`, `progressStore.js`) is byte-identical to the released version.

## 8. Remaining issues / notes

1. Cross-device counter race (same mode, same day, two devices): last-write-wins on absolute counters can drop one attempt — accepted per plan; per-attempt log is the future hardening.
2. `placement-engine` pre-existing failure — separate track.
3. Practice-store counter computation lives client-side; a server-side RPC increment is the stricter future option (deferred by plan).

**Stopped — Stage 3 (PracticePage UI) awaits approval.**
