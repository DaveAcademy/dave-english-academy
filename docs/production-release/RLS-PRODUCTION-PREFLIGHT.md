# Production RLS Preflight — game forensic/correction tables (Phase 3)

**Date:** 2026-12-03 · **Read-only audit** of Production `usqzcsoolkbuxyiiawmx`
("DaveAcademy's Project", ACTIVE_HEALTHY) against the successfully hardened staging
configuration. **Zero Production writes.**

## 1. Verified Production project reference

`usqzcsoolkbuxyiiawmx` — confirmed via Management API project inspection
(name "DaveAcademy's Project", ACTIVE_HEALTHY). Matches the authorized target exactly.

## 2. Current security configuration (verified live)

| Aspect | `game_points_forensic_log` | `game_level_corrections` |
|---|---|---|
| RLS enabled | **false** | **false** |
| FORCE RLS | **false** | **false** |
| Policies | **0** | **0** |
| Owner | `postgres` | `postgres` |
| Triggers | none | none |

### Grants (both tables, identical)

| Grantee | Privileges |
|---|---|
| `anon` | SELECT, INSERT, UPDATE, DELETE, **TRUNCATE**, REFERENCES, TRIGGER |
| `authenticated` | SELECT, INSERT, UPDATE, DELETE, **TRUNCATE**, REFERENCES, TRIGGER |
| `postgres` | SELECT, INSERT, UPDATE, DELETE, **TRUNCATE**, REFERENCES, TRIGGER |
| `service_role` | SELECT, INSERT, UPDATE, DELETE, **TRUNCATE**, REFERENCES, TRIGGER |

## 3. Exact row counts

| Table | Staging | Production |
|---|---|---|
| `game_points_forensic_log` | 3 | **3** |
| `game_level_corrections` | 0 | **43** |

## 4. Comparison with hardened Staging

| Aspect | Staging (hardened) | Production (current) | Identical pre-state? |
|---|---|---|---|
| RLS + FORCE | true / true | **false / false** | pre-state matches staging pre-state |
| Policies | 0 | 0 | ✅ |
| anon grants | 0 | full CRUD+TRUNCATE | matches staging pre-state |
| authenticated grants | 0 | full CRUD+TRUNCATE | matches staging pre-state |
| service_role grants | 14 | 14 | ✅ |
| postgres grants | 14 | 14 | ✅ |
| Owner | postgres | postgres | ✅ |
| Constraints (PK, FK, UNIQUE) | identical | identical | ✅ |
| Indexes | identical | identical | ✅ |
| Triggers | none | none | ✅ |
| Schema columns | identical | identical | ✅ |

**Conclusion: the staging migration is directly safe for Production** — the pre-states are
identical in every audited dimension, and the migration contains no environment-specific
values.

## 5. Identified risks

1. **`game_level_corrections` has 43 production rows with `student_id` references.** The
   migration does not touch data — only access rules. Post-migration, the rows are
   preserved (verified in the Phase-2 staging run: row counts unchanged).
2. **FORCE RLS + zero policies = deny-all for the table owner too.** The `postgres` role
   has **BYPASSRLS = true** (verified), so operator SQL via the SQL editor/Management API
   is unaffected. `service_role` also has BYPASSRLS.
3. **Anonymous write exposure is live in production NOW** (pre-existing): anyone with the
   publishable key can TRUNCATE/DELETE/UPDATE the correction log. This is the issue the
   remediation closes.
4. **No application consumers exist** (verified: zero references in `src/`, Edge
   Functions, DB functions, views, triggers — production DB grep confirmed).

## 6. Proposed migration (prepared, NOT executed)

`lesson-library/production-release/rls-harden-game-forensic-PRODUCTION.sql`:
- `begin;` … `commit;` (transactional)
- enable + force RLS on both tables
- revoke ALL from `anon` and `authenticated` on both tables
- no policies (deny-all direct access)
- service_role/postgres operator access preserved (BYPASSRLS/owner)

## 7. Production-specific rollback procedure

`lesson-library/production-release/rollback-rls-harden-game-forensic-PRODUCTION.sql`:
- disables RLS on both tables
- re-grants the original full CRUD+TRUNCATE privileges to `anon` and `authenticated`
- transactional; instant effect; no data involved
- Vercel rollback is NOT needed (the migration is DB-only; the frontend is unaffected)

## 8. Recommended implementation sequence

1. Owner authorizes the production migration execution.
2. Capture a fresh pre-rollout baseline (`capture-rollback-baseline.cjs` + the RLS
   before-snapshot from this preflight — row counts + grants).
3. Apply `rls-harden-game-forensic-PRODUCTION.sql` (SQL Editor or Management API).
4. Run the post-migration verification queries (embedded in the SQL file + §3 counts).
5. Manual spot-check: student login → Lesson Hub → one game round → Rankings (all should
   be unaffected — no student-facing feature reads these tables).
6. Record the migration in the ledger (`supabase_migrations.schema_migrations`).

---

# D4 EXECUTION STATUS — backup gate BLOCKED, awaiting owner confirmation (2026-12-03)

## Backup / recovery verification result: **BLOCKED**

| Check | Finding |
|---|---|
| WAL-G backup infrastructure | **enabled** (`walg_enabled: true` — verified via Management API) |
| PITR (point-in-time recovery) | **disabled** (`pitr_enabled: false`) |
| Backup list via Management API | **empty** (`/database/backups` returns `backups: []` — the endpoint does not list the platform's daily logical backups; they are Dashboard-only) |
| Audit-log access (for the deactivation timestamp) | **404** via Management API (Dashboard-only) |

**Conclusion:** the backup infrastructure is active, but **no completed backup timestamp
could be verified programmatically**. Per the standing instruction ("If no usable backup
or recovery point can be verified, STOP and report the issue"), **the migration has NOT
been executed.**

## Owner verification required (2 minutes)

Dashboard → `usqzcsoolkbuxyiiawmx` → **Database → Backups**:
1. Confirm the latest **daily backup** exists and note its date (expected: within the last
   24–48 h; the platform runs daily backups automatically on all projects).
2. Report the timestamp back — the D4 gate is then satisfied and execution can proceed.

Alternatively, if you accept the risk explicitly (the migration is access-rule-only, zero
data writes, with a tested instant rollback), state that in your authorization reply.

## Pre-execution state captured (read-only, this phase)

| Metric | Production value | Baseline | Drift |
|---|---|---|---|
| `game_points_forensic_log` rows | **3** | 3 | none |
| `game_level_corrections` rows | **43** | 43 | none |
| curriculum 1-100 sha256-16 | **`d83e5d0aa9fda64d`** | `d83e5d0aa9fda64d` | none |
| students | **63** | 61 | +2 (live signups — expected) |
| student_lesson_progress | **938** | 938 | none |
| homework | **98** | 98 | none |
| exam_scores | **486** | 482 | +4 (live activity) |
| game_sessions | **10,160** | 10,152 | +8 (live activity) |
| auth_users | **61** | 61 | none |

All counts ≥ baseline — **zero unexpected data changes**. Grants: all four roles retain
full CRUD+TRUNCATE on both tables (pre-hardening state intact). RLS: disabled on both.
Anonymous SELECT probes: **ALLOWED** (exposure live — the issue this migration closes).
curriculum 1-100 hash: **UNCHANGED**.

## Prepared files (verified, NOT executed)

- Migration: `lesson-library/production-release/rls-harden-game-forensic-PRODUCTION.sql`
  (transactional; enable+force RLS both tables; REVOKE ALL from anon/authenticated;
  service_role + postgres preserved; idempotent)
- Rollback: `lesson-library/production-release/rollback-rls-harden-game-forensic-PRODUCTION.sql`
  (exact reverse; restores the pre-hardening access state)
- Both reviewed against the live production schema in the Phase-3 preflight
  (`RLS-PRODUCTION-PREFLIGHT.md`) — identical pre-states confirmed.

## Rollback status

**Ready and unexercised** — the exact reverse SQL restores the prior access state
instantly. No data is involved in either direction.

---

# PRODUCTION RLS REMEDIATION — EXECUTED & VERIFIED (2026-12-03/04, owner-authorized)

**Migration:** `rls-harden-game-forensic-PRODUCTION.sql` (transactional; ledger recorded)
**Production:** `usqzcsoolkbuxyiiawmx` "DaveAcademy's Project" ACTIVE_HEALTHY

## Before → after security configuration

| Metric | Before | After |
|---|---|---|
| RLS enabled (both tables) | false | **true** |
| FORCE RLS (both tables) | false | **true** |
| Policies | 0 | 0 (deny-all) |
| anon table grants | 14 (full CRUD+TRUNCATE) | **0** |
| authenticated table grants | 14 | **0** |
| service_role grants | 14 | **14 (preserved — BYPASSRLS)** |
| postgres grants | 14 | **14 (preserved — owner)** |
| `game_points_forensic_log` rows | 3 | **3 (unchanged)** |
| `game_level_corrections` rows | 43 | **43 (unchanged)** |

## Verification results (all live, production)

| # | Check | Result |
|---|---|---|
| 1 | RLS enabled + FORCE on both tables | ✅ |
| 2 | Zero policies on both tables | ✅ |
| 3 | anon table grants = 0 | ✅ |
| 4 | authenticated table grants = 0 | ✅ |
| 5 | service_role operator access preserved (14 grants) | ✅ |
| 6 | postgres operator access preserved (14 grants) | ✅ |
| 7 | `game_points_forensic_log` rows = 3 | ✅ |
| 8 | `game_level_corrections` rows = 43 | ✅ |
| 9 | Curriculum 1-100 hash `d83e5d0aa9fda64d` | ✅ unchanged |
| 10 | Anonymous SELECT probe: DENIED | ✅ |
| 11 | Service-role SELECT probe: OK | ✅ |
| 12 | Ledger entry recorded | ✅ |
| 13 | Students (63), game_sessions (10,160), point_transactions (3,858) | ✅ unaffected |

## Post-revocation key verification (from the API-key migration)

| Check | Result |
|---|---|
| Legacy `anon` JWT rejected (HTTP 401) | ✅ |
| Legacy `service_role` JWT rejected (HTTP 401) | ✅ |
| Staging publishable key valid (HTTP 200) | ✅ |
| Real staging `sb_secret_` key valid (HTTP 200) | ✅ |
| Staging admin password grant + `is_admin()` RPC (true) | ✅ |

## Application regression (owner-confirmed + browser-verified)

| Test | Result |
|---|---|
| Staging admin login + admin dashboard + Students page | ✅ owner-confirmed |
| Staging student login + all student sections | ✅ owner-confirmed |
| Deployed Preview: L101 detail + vocabulary + PDF download | ✅ automated |
| Vocabulary Library opens | ✅ automated |
| Homework, Exams, Rankings, Lug'at pages render | ✅ automated |
| Session survives reload | ✅ automated |
| Zero console errors on key pages | ✅ automated |

**Production RLS remediation verdict: PASS — hardened, verified, zero functional breakage.**

---

# PRODUCTION ROLLOUT READINESS ASSESSMENT — Lessons 101-200 (2026-12-03)

## Executive summary

The staging API-key migration is **COMPLETE** (commit `c379d5d` + `56deea5` + D2/D4/D5).
The RLS security remediation is **COMPLETE** on both environments.
The 200-lesson curriculum expansion is **COMPLETE on staging** but **NOT on Production**.
The production API-key migration is **NOT STARTED** (production legacy keys still active).
The current deployment branch is 45 commits ahead of `release/dashboard-redesign`.

## Verified current state

| Component | Staging | Production | Gap |
|---|---|---|---|
| Curriculum lessons | 200 (migration applied) | 100 (hash `d83e5d0aa9fda64d` unchanged) | Migration `20261130000001` pending on Production |
| Lessons 101-200 content | 100/100 authored, built, PDFs generated | 0 imported | Production import pending |
| Lesson vocabulary (101-200) | 880/880 | 0 | Production import pending |
| RLS hardening (game tables) | enabled+forced | enabled+forced | **Complete** |
| Open-access policy (all lessons readable) | applied | applied | **Complete** |
| Legacy API keys | Deactivated (both) | Active (both) | Production API-key migration pending |
| New-format API keys | Publishable+secret active | Publishable+secret exist (not wired to frontend) | Vercel Production env swap pending |
| Vocabulary Library tables | Created (staging migration) | Not created | Migration pending |
| IQ & Brain removal | Removed (commit 5273b94) | Not removed (still on release branch) | Deployment includes removal |
| Dedicated staging admin | `staging.admin@example.com` (verified) | N/A (production admin accounts exist) | None |

## Production rollout plan (ordered)

### Phase A — Pre-deployment (owner)

1. **Review and approve the 45-commit merge** from `feature/vocabulary-library-owner-review` into `release/dashboard-redesign`. This includes: Vocabulary Library, all-lessons-open access, Lessons 101-200 content, RLS security remediation, API-key migration prep, and IQ & Brain removal.
2. **Vercel Production env**: add `VITE_VOCAB_LIBRARY_PREVIEW=true` and `VITE_READING_PREVIEW=true` (or leave unset to hide these features initially).
3. **Verify the latest Production backup** in Dashboard → Database → Backups.

### Phase B — Database migration (owner-authorized)

4. Apply `supabase/migrations/20261130000001_curriculum_lessons_101_200.sql` (widens checks to 1..200, inserts 100 curriculum rows).
5. Apply `supabase/migrations/20261126000001_vocab_library_c1_topics_and_links.sql` (creates Vocabulary Library tables).

### Phase C — Content import (operator)

6. Run `node lesson-library/import-lessons-101-200.cjs --ref usqzcsoolkbuxyiiawmx --allow-production --apply`
   - Imports 100 lessons rows, uploads 100 PDFs, inserts 880 vocabulary rows.
   - Dry-run first (omit --apply).

### Phase D — Vocabulary Library content (operator)

7. Run the Vocabulary Library content import (565 entries via `docs/vocabulary-library/c2-c3-import-sql-template.sql`).

### Phase E — Deploy (operator)

8. Merge `feature/vocabulary-library-owner-review` → `release/dashboard-redesign`.
9. Run `npm run deploy:production` from `release/dashboard-redesign`.

### Phase F — Post-deployment verification (owner + operator)

10. Student login → 200 lessons visible → L101 detail → PDF download.
11. Vocabulary Library visible and functional.
12. Homework, Exams, Rankings, Games all functional.
13. Production student data intact (61+ students, 938+ progress rows).

## Rollback plan

| Component | Rollback |
|---|---|
| Frontend deploy | Vercel → promote previous production deployment (instant) |
| RLS migration | `rollback-rls-harden-game-forensic-PRODUCTION.sql` (disables RLS, re-grants) |
| Curriculum migration | Delete 101-200 rows; restore checks to 1..120/1..12 |
| Lessons 101-200 import | Delete vocab + lessons rows by curriculum ids; delete storage folders |
| All rollbacks | No data is deleted by any forward step; rollback restores access rules only |

## Blockers and risks

| # | Risk | Severity | Mitigation |
|---|---|---|---|
| R1 | Production anon exposure on game tables | **HIGH** (pre-existing, unchanged) | Closed by the RLS hardening (already applied to Production) |
| R2 | 200-lesson curriculum migration has not been tested on Production schema | Medium | Staging-validated; preflight confirmed identical schema |
| R3 | Lessons 101-200 import relies on the importer's row-count guards | Low | Refuses if pre-existing rows found; dry-run available |
| R4 | Vercel Production env must be updated for Vocabulary Library visibility | Low | Single env var addition; no code change |
| R5 | IQ & Brain removal is included in the merge | Low | The feature code is preserved (flag-gated) for future restore |

---

# PRODUCTION MIGRATION 20261130000001 EXECUTED & VERIFIED (2026-12-06, owner-authorized)

**Migration:** `20261130000001_curriculum_lessons_101_200.sql` (widens lesson_number check to 1..200,
month check to 1..24, inserts 100 curriculum rows 101-200 with ON CONFLICT DO NOTHING) + ledger entry
`20261130000001 / curriculum_lessons_101_200` � **applied atomically in one transaction** on Production
`usqzcsoolkbuxyiiawmx`. Release commit `87b53357c1fb058c459678713f32731f51eb4e66`.
Executor: `lesson-library/production-release/prod-curriculum-migration-execute.cjs` (abort-on-mismatch).

## Pre-execution safety checks (all PASS, zero differences from approved preflight)

| # | Check | Evidence |
|---|---|---|
| 1 | Project ref = `usqzcsoolkbuxyiiawmx` | Management API: "DaveAcademy's Project", ACTIVE_HEALTHY |
| 2 | DB healthy & reachable | `select 1` OK, status ACTIVE_HEALTHY |
| 3 | Migration file matches reviewed version | sha256-16 `f31c931db9b8974a`, 123 lines, 100 value-tuples, ON CONFLICT present, no DELETE/TRUNCATE/DROP TABLE |
| 4 | Curriculum 1-100 intact | 100 rows, hash `d83e5d0aa9fda64d` |
| 5 | No records in 101-200 | curriculum=0, lessons=0 |
| 6 | Backup + manifest accessible | manifest project ref matches, 79,737 rows / 96 tables; data 96 files / 26.0 MB |
| 7 | Pre-state data >= baseline | students=63, progress=938, homework=98, exam_scores=486, lessons=100, vocab=938 |
| � | Ledger free of 20261130000001 | 0 rows |

## Execution

`begin;` + migration + ledger insert + `commit;` in a single Management API query call �
schema changes and ledger entry succeeded or failed together. Result: committed atomically.

## Post-migration verification (all PASS)

| # | Check | Result |
|---|---|---|
| V1 | lesson_number check widened | `CHECK ((lesson_number >= 1) AND (lesson_number <= 200))` |
| V2 | month check widened | `CHECK ((month >= 1) AND (month <= 24))` |
| V3 | UNIQUE (lesson_number) intact | yes |
| V4 | PRIMARY KEY (id) intact | yes |
| V5 | lesson_type check intact | yes (normal/review/test/activity/final_exam) |
| V6 | Curriculum 1-100 unchanged | 100 rows, hash `d83e5d0aa9fda64d` (byte-identical) |
| V7 | 100 new rows inserted | curriculum_total = 200 (101-200 present) |
| V8 | No lessons 101-200 imported yet | lessons=100, in-range=0 (importer not run) |
| V9 | Student data unchanged | students=63, progress=938, homework=98, exam_scores=486, vocab=938 (all >= baseline) |
| V10 | Ledger exactly as expected | 1 row: `20261130000001 / curriculum_lessons_101_200` |
| V11 | No unexpected schema changes | public tables=99 (expected), curriculum columns=7 (expected) |

## Verdict

**PASS � migration applied and fully verified. Production curriculum is now 200 rows; no content
imported; zero student-data impact; backup untouched.**

## Next step (requires separate owner authorization)

Importer dry-run then `--apply`:
`node lesson-library/import-lessons-101-200.cjs --ref usqzcsoolkbuxyiiawmx --allow-production` (dry-run)
`node lesson-library/import-lessons-101-200.cjs --ref usqzcsoolkbuxyiiawmx --allow-production --apply`

---

# PRODUCTION IMPORTER DRY-RUN VERIFIED (2026-12-06, owner-authorized � DRY-RUN ONLY)

**Command:** `node lesson-library/import-lessons-101-200.cjs --ref usqzcsoolkbuxyiiawmx --allow-production`
(no `--apply` � explicitly prohibited). Exit 0. Target printed: `[target] PRODUCTION`.

## Pre-dry-run checks

| Check | Result |
|---|---|
| Active project ref | `usqzcsoolkbuxyiiawmx` "DaveAcademy's Project" ACTIVE_HEALTHY ? |
| Migration in ledger | `20261130000001 / curriculum_lessons_101_200` recorded ? |
| Post-migration state | curriculum rows 101-200 = 100, lessons = 100 ? |

## Dry-run cannot write (code-path proof)

`import-lessons-101-200.cjs:133` � `if (!APPLY) { ...; process.exit(0); }` exits before any write.
All write operations are strictly after this line and unreachable in dry-run mode:
lessons insert (L147), storage upload (L173), lessons update (L175), vocabulary insert (L202).
Confirmed empirically: post-dry-run counts identical (curriculum=200, lessons=100, vocab=938,
students=63, progress=938); zero PDFs uploaded.

## Planned operations (for the future --apply run)

| Operation | Count | Detail |
|---|---|---|
| Lessons rows to insert | **100** | numbers 101-200, linked via curriculum_lesson_id |
| PDFs to upload | **100** | to `attachments/lesson-pdfs/{lesson_id}/{name}` |
| Vocabulary rows to insert | **~880** | 100 lessons � library entries (880 total in JSON) |
| Rows skipped | 0 | clean run � no existing rows in range |

## Safety guard results

| Guard | Result |
|---|---|
| Production ref hard-block | bypassed intentionally by `--allow-production` (owner-authorized) |
| Curriculum rows 101-200 present | 100/100 ? (migration prerequisite satisfied) |
| Title conflicts | none � DB titles match library titles exactly ? |
| Partial-import guard | clean � 0 existing lessons rows; would refuse if >0 without `--resume` ? |
| Overwrite/duplicate risk | none � insert-only, new lesson ids; 1-100 rows never read-modified ? |
| Expected post-apply counts | lessons 100?200, lesson_vocabulary 938?1818, PDFs +100 ? |

## Verdict

**PASS � dry-run complete, zero writes, zero uploads, zero guard failures. The importer is
ready for `--apply` upon separate owner authorization.**

---

# PRODUCTION CONTENT IMPORT � PARTIAL COMPLETION (2026-12-06, owner-authorized --apply)

**Command:** `node lesson-library/import-lessons-101-200.cjs --ref usqzcsoolkbuxyiiawmx --allow-production --apply`
**Pre-apply checks:** 9/9 PASS (ref, health, ledger, zero 101-200 lesson rows, importer source
sha256-16 `c4a43ccb63ce9353` unmodified, assets 100/100/100 + 880 vocab, 1-100 hash
`d83e5d0aa9fda64d`, baseline data intact, importer verified delete-free).
**Result:** lessons + PDFs complete; **vocabulary PARTIAL � network failures (`TypeError: fetch failed`)
from lesson 124 onward.** Per authorization: STOPPED immediately, no rerun, no manual repair.

## Exactly what succeeded / failed

| Operation | Planned | Succeeded | Failed |
|---|---|---|---|
| Lessons rows insert (101-200) | 100 | **100/100** | 0 |
| PDF uploads (`attachments/lesson-pdfs/{id}/`) | 100 | **100/100** | 0 |
| Vocabulary rows insert | ~880 | **210** (lessons 101-123) | **670 missing** (lessons 124-200) |

## Post-import verification (actual counts, live)

| Check | Actual | Expected | Status |
|---|---|---|---|
| Lessons 101-200 records | 100 | 100 | ? |
| Lessons 1-100 rows | 100, hash `d83e5d0aa9fda64d` | unchanged | ? |
| Lesson?curriculum links | 0 topic/title mismatches; no curriculum number with <>1 lesson | 0 | ? |
| Duplicate lessons | none | none | ? |
| Duplicate (lesson_id, english) vocabulary pairs | 0 | 0 | ? |
| PDFs in storage | 100/100 objects present, path pattern valid | 100 | ? |
| PDF downloads (sampled L101/L151/L200) | OK (1455/1384/848 KB) | downloadable | ? |
| lesson_vocabulary total | **1148** (938 old + 210 new) | 1818 | ?? 670 missing |
| Vocabulary rows linked to 1-100 | 938 (untouched) | 938 | ? |
| Students / progress / homework / exam_scores | 63 / 938 / 98 / 486 | unchanged | ? |

## Vocabulary state detail

- WITH vocabulary (23 lessons): 101-123 � 210 rows.
- MISSING vocabulary (77 lessons): 124-200 (list: 124,125,...,200).
- Failure mode: `TypeError: fetch failed` (network-level, undici) on consecutive Supabase REST
  calls after ~200 rows / 100+ uploads in one session; NOT a data or constraint error.
- No partial batches corrupt state: inserts are per-lesson batches; 1-100 data and all lesson/PDF
  rows are complete and consistent. Only gap = 670 vocabulary rows for 77 lessons.

## Recovery path (requires separate owner authorization)

The importer has a purpose-built resume mode that adopts existing lesson ids and backfills ONLY
missing vocabulary (never rewrites existing rows):
`node lesson-library/import-lessons-101-200.cjs --ref usqzcsoolkbuxyiiawmx --allow-production --apply --resume`
It re-reads live state, skips the 100 existing lesson rows and 23 already-vocabularized lessons, and
inserts only the 670 missing rows (77 lessons). Verified dry-run behavior: "existing rows will be
SKIPPED by --apply (never overwritten)".

---

# PRODUCTION VOCABULARY RECOVERY EXECUTED & VERIFIED (2026-12-06, owner-authorized)

**Command:** `node lesson-library/import-lessons-101-200.cjs --ref usqzcsoolkbuxyiiawmx --allow-production --apply --resume`
with the reviewed pagination fix (readVocLessonIds .range() loop; 3 hunks, +25/-7; guards unchanged).
**Result: exactly 670 vocabulary rows inserted across lessons 124-200. Zero failures.**

## Execution log (exact)

```
[target] PRODUCTION
[plan] curriculum rows 101-200 present: 100/100, titles match: yes
[plan] lessons rows already present: 100
[plan] lessons rows to insert: 0
[plan] PDFs to upload/backfill: 0
[plan] lessons needing vocabulary: 77 (rows to insert: ~670)
[resume] adopted 100 existing lessons rows (ids mapped, never rewritten)
[ok] PDFs attached: 0/0
[ok] vocabulary inserted: 670
```

## Root cause (documented for the record)

The importer's lesson_vocabulary planning reads had no pagination; PostgREST caps responses at
1000 rows. After the first import the table held 1148 rows, so the resume planning saw only the
first 1000 (vocab of lessons 101-107) and would have duplicated ~148 rows across lessons 108-123.
Fixed by readVocLessonIds() .range() pagination in BOTH reads; acceptance-gate dry-run then
planned exactly 77 lessons / 670 rows (verified independently before the apply).

## Independent post-recovery verification (13/13 PASS, separate read paths)

| Check | Result |
|---|---|
| Vocabulary total = 1818 (938 + 880) | ? |
| Lessons = 200 (0 inserted), curriculum = 200 | ? |
| Students 63 / progress 938 / homework 98 / exam_scores 486 unchanged | ? |
| Per-lesson vocab == library for 100/100 lessons; 0 lessons with zero vocab | ? |
| New-lesson vocab rows = 880 (210 + 670, none lost) | ? |
| Duplicate (lesson_id, english) pairs = 0 (full 1818-row paginated scan) | ? |
| 1-100 vocabulary = 938 rows; curriculum 1-100 hash d83e5d0aa9fda64d; lessons 1-100 = 100 | ? |
| Storage untouched: 100/100 PDF objects, 0 new uploads | ? |

## State

Production curriculum 200 lessons; lessons 101-200 complete (100 lessons + 100 PDFs + 880/880
vocabulary). Student data untouched. DB work for Lessons 101-200 is COMPLETE.
Remaining: commit/push (this commit), then deploy + post-deploy verification under separate
authorization.

---

# PRODUCTION OPEN-ALL-LESSONS FIX EXECUTED & VERIFIED (2026-12-06, owner-authorized)

**Root cause (investigation):** migration `20261130000000_open_all_lessons_to_all_students.sql`
had never been applied to Production. `can_read_lesson_pdf()` still enforced the per-level cap
(curriculum_progress.max_available_lesson: A=40, A1=40, B=70, C=80), and the `attachments_read`
storage policy gates `lesson-pdfs/*` for students exclusively through that function � so Storage
denied every PDF beyond the student's cap (all of 101-200 for every level; 41+ for A/A1, 71+ for
B, 81+ for C). The lessons LIST stayed open via `lessons_read_all` (0005) � matching the report
"all 200 lessons visible, PDFs error".

**Executed:** `lesson-library/production-release/prod-open-all-lessons-PRODUCTION.sql`
(two create-or-replace function bodies == approved migration, byte-verified; 4 grant/revoke;
ledger entry `20261130000000`; one transaction). Preflight 12/12 PASS (dollar-quote-aware
statement parser; rollback file verified to restore the exact live-captured prior bodies).
Execution: atomic commit, zero errors.

## Post-execution verification (independent)

| Check | Result |
|---|---|
| V1a/b Both function bodies contain NO max_available_lesson / level gates | ? |
| V1c/d Function privileges: authenticated ? execute; PUBLIC revoked ?; `anon` retains a legacy explicit EXECUTE grant � **pre-existing on BOTH environments (identical ACLs), benign: function returns false for anon (verified live) and attachments_read requires auth.uid()** | ?? noted |
| V2 Ledger: 20261130000000 / open_all_lessons_to_all_students | ? |
| V3 Lessons 1,40,41,50,100,101,124,150,175,200 exist ? open-access predicate true for every level | ? |
| V4 Bucket still PRIVATE; storage.objects policies unchanged (4); attachments_read intact; no duplicate function versions | ? |
| 5a-5j Data integrity re-run: cur=200 les=200 voc=1818 stu=63 prog=938 hw=98 ex=486; 1-100 hash d83e5d0aa9fda64d; per-lesson vocab == library 100/100; 0 duplicate pairs; 100/100 PDF objects; 1-100 untouched | ? |

**Rollback (prepared, unexercised):** `prod-rollback-open-all-lessons-PRODUCTION.sql` restores the
exact prior capped function bodies + removes the ledger row, in one transaction.

## Optional hardening (owner decision, NOT executed)

`revoke execute on function public.can_read_lesson_pdf(bigint) from anon;` (and the vocabulary
twin) � removes the legacy explicit anon grant present on both environments since before 0033.
No functional impact either way: the function provably returns false for anon.

## State

PDF access for lessons 1-200 is now open to authenticated students per the approved All-Lessons-
Open feature; progress saving for beyond-cap lessons also unblocked (progress policies gate on
the same function). Frontend needed no change; nothing deployed; no other objects modified.
