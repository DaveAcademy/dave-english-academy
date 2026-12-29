# Reading Final Rollback and Transaction Analysis — 2026-11-22

**Basis:** the five frozen migrations; the production-channel probes; and a **new executed rollback rehearsal** (`C:\Users\miste\.local\dave-academy-recovery-2026-11-22\rollback-rehearsal\`) in which the full deploy → real student usage (1 attempt, 10 graded answers, scored via the actual RPC flow) → documented drop-rollback → re-apply was performed end-to-end. All numbers below are from that rehearsal unless cited otherwise.

## 1. Object inventory (exactly what each migration creates; nothing existing is modified)

| Migration | Creates | Modifies existing objects |
|---|---|---|
| M1 `20261126000000_reading_foundation` | 5 tables (`reading_exercises`, `reading_vocab`, `reading_questions`, `reading_attempts`, `reading_answers`), 8 indexes (incl. the partial-unique one-live-attempt index), 11 RLS policies, 1 function (`reading_staff_can_read`), grants | **None** (`drop policy if exists` guards target only `reading_*` policies) |
| M2 `20261126000100_reading_rpcs` | 13 functions (`reading_norm_answer`, `grade_reading_answer`, `finalize_reading_attempt`, `reading_attempt_payload` + 9 public RPCs), revokes/grants | **None** |
| M3–M5 `20261126000200/210/220` | Pure INSERTs: 60 exercises, 580 questions, 360 vocab | **None** |

## 2. The four recovery classes — what each means for Reading

1. **Transaction rollback before commit** — automatic and complete. Each migration runs in its own `begin;…commit;`; any failure (SQL error, timeout, backend death) rolls back that migration entirely. **Proven repeatedly** (rehearsals S03–S07, S06c: after a mid-transaction backend kill, 0 rows survived and the database accepted queries immediately).
2. **Manual rollback after a committed migration** (drop Reading objects + delete the 5 ledger rows) — **executed today against real student data**. Consequences, verified:
   - Removes all Reading structure and content; structure+content are fully restorable by re-applying the five files (verified: 60 exercises back, ledger 5 rows).
   - **DESTROYS student Reading data**: the student's attempt (with score), 10 graded answers — **permanently lost**. Verified: `AFTER_ROLLBACK student_attempts` — table dropped; `AFTER_REAPPLY student_attempts_RECOVERED=0`.
   - **Homework and all other modules untouched**: homework 98 rows + 35 policies intact, students 63 intact (verified after rollback).
   - Rollback of the full five-migration set: **rehearsed**. Rollback of a single individual migration: **NOT rehearsed** (and unnecessary under the preferred principle below).
3. **Forward recovery through corrective SQL** — **the preferred principle** whenever any Reading data exists: a defective function is replaced by a new corrective migration (`create or replace function` — no data touched); interrupted seeds re-apply idempotently (proven S08); ledger rows are backfilled from the A1 archive (proven S09); a dropped policy is restored from migration source (proven S12). Zero student-data loss in every rehearsed forward path.
4. **Full database restoration** from the pre-deployment export — rehearsed (8-second restore, verified). Restores the **entire pre-Reading state**: it also discards every post-export change, including any student Reading data **and any other production activity after the export** — therefore used only as the last resort with owner authorization.

## 3. Explicit data-loss statement

**Yes — rollback by dropping Reading objects destroys student Reading data** (attempts, answers, scores, results). It does **not** touch Homework, payments, attendance, points, XP, or any other module's data (verified). Because of this, the runbook's rollback section follows the preferred principle: **preserve student data; use forward recovery whenever possible; drop-rollback only for pre-usage defects or with the owner's explicit acceptance of Reading-data loss** (and only after taking a fresh export, which preserves a copy of that data point-in-time).

## 4. Transaction boundaries — per-migration, not one encompassing transaction

The five migrations are **five separate transactions** (one wrapped file each), **not** one encompassing transaction. The production channel was probed on 2026-11-22: a file error → HTTP 400 + exit 1, whole file aborted; the wrapper is mandatory (without it statements autocommit individually).

| Failure point | Committed | Rolled back | Ledger contains | Retry safe? | Exact recovery |
|---|---|---|---|---|---|
| M1 fails | Nothing | All of M1 | Unchanged (339) | Yes | Fix cause; re-run M1 |
| M2 fails (M1 committed) | M1 structure | All of M2 | M1 row (if recorded) | Yes | Fix; re-run M2. (If M1's ledger row also failed: see ledger row below) |
| M3 fails (M1+M2 committed) | Structure + RPCs | M3 seeds | M1+M2 rows | Yes | Fix; re-run M3 |
| M4 fails (first three committed) | + A1 content | M4 | 3 rows | Yes | Fix; re-run M4 |
| M5 fails (first four committed) | + A2 content | M5 | 4 rows | Yes | Fix; re-run M5 |
| Ledger recording fails after SQL commits | That migration's schema **and data** | Nothing | **Missing row** → detector halts | **No** (re-running the migration fails loudly — non-idempotent `create table`) | **Forward recovery**: backfill the ledger row from the A1 archive, then resume from the NEXT migration (rehearsed S09: exercises=60, ledger=5 after recovery) |
| Connection terminates mid-file | Nothing for that file | The open transaction (automatic) | Prior migrations' rows intact | Yes | Re-run that migration (proven S06c) |

**Deployment is resumable at every point**: completed migrations stay committed; the failed unit rolls back. **Ledger consistency has three states** (A) SQL fails before commit → changes roll back and the ledger must remain unchanged (it does — the ledger INSERT is a separate step that never runs after a failed apply); (B) SQL commits and the ledger INSERT succeeds → migration and ledger are consistent; (C) SQL commits and the ledger INSERT fails → **the ledger is temporarily BEHIND committed reality** — the deployment must halt, the migration must **not** be re-run (its `create table` statements are deliberately non-idempotent and will fail loudly), and recovery proceeds by (1) verifying the committed state with read-only checks, (2) backfilling the ledger row from the verified A1 archive, (3) byte-comparing fingerprints, and (4) resuming at the **next** migration only after consistency is restored (rehearsed S09). Partial deployment states are safe: tables/RPCs without seeds leave Reading functional-but-empty; the frontend shows the empty library (loading/empty states verified).

## 5. Is the fresh export sufficient to recover the relevant state?

- **Before deployment**: yes — it restores the complete pre-Reading state (schema byte-stable, all module data).
- **After students have used Reading**: the export taken pre-deployment does **not** contain their attempts/answers (created later). Those exist only in the live database. Therefore: **take a fresh export before any destructive recovery decision**; prefer forward recovery; use drop-rollback only with owner-accepted Reading-data loss.

## 6. Recovery operations that remain unverified (honest register)

1. Rollback of a **single individual migration** (not needed under forward-first; unverified).
2. Restoration of student Reading data after a drop-rollback (no mechanism exists short of a post-usage export — by definition unverified until one is taken).
3. Full-platform recovery (Auth/Storage/secrets) — unchanged, owner-gated (R1).
4. Gateway-level JWT verification for Reading — unchanged (R4).

## 7. Runbook consistency

The runbook's claims match the rehearsed channel exactly: five separate wrapped transactions (not one), halt-on-any-error with automatic per-file rollback, ledger recorded per migration with byte-exact comparison, forward-first recovery, drop-rollback documented with its data-loss consequence and the fresh-export precondition.
