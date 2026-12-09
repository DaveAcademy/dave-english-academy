# Phase 4.0 Stage 4 — Final Consolidation & Release-Readiness Report

**Branch:** `feature/vocab-practice` @ `18546a5` (pushed) · **Staging only — Production untouched.**

---

## 1. Git integrity

| Item | Finding |
|---|---|
| Worktree | `s2-wt` @ `18546a5`, clean (all work committed) |
| Stage 3 code | Was uncommitted in the worktree — **now committed** (`18546a5`) and pushed; PracticePage.jsx, practiceSession.js, practice-session tests, VocabLibraryPage integration all preserved |
| Branch lineage | Linear: 158852c (plan) → ebdd785 (Stage 1) → b08b074 (docs) → 96294e5 (corrections) → 6aaf41e (docs) → 36aee9e (Stage 2) → c6a81d9 (docs) → 7205b43 (rename) → 8a4917b (Stage 3 docs) → 18546a5 (Stage 3 code) |
| Release baseline diff (`c695f83..18546a5`) | Vocabulary-only src files + docs + screenshots; **no Lessons/Homework/Dictionary src changes** (the Ranking/Pet `6f5f1cf` and lessons redesign `c695f83` are pre-existing on the release branch, already live in Production) |
| Unintended files | None — the full diff was reviewed file-by-file |
| Shared clone | Switched by the other session to `feature/homework-redesign` @ `ba9f613` — untouched; all Vocabulary work lives in the dedicated worktree/branch |

## 2. Migration & staging schema (verified live)

| Check | Result |
|---|---|
| Migration filename | `20261209000001_vocabulary_practice_table.sql` ✓ (renamed from future-dated 20261210000001; docs updated) |
| Table + RLS enabled | ✓ |
| 4 RLS policies (select/insert/update/delete, own-rows) | ✓ (live names confirmed) |
| CHECKs: mode enum, `correct ≤ attempts`, `attempts ≥ 0`, `streak ≥ 0`, entry_id 1–64 | ✓ all present (live constraint dump) |
| `updated_at` trigger | ✓ |
| Grants to authenticated | ✓ |
| `vocabulary_progress` | **8 columns unchanged, 8 rows (all B1–B6 original ids), untouched by Stage 2** ✓ |
| Dictionary V1 tables | No changes ✓ |
| Rollback verified | Drop → neighbors byte-identical → re-apply → restored ✓ (Phase 3.1-cycle + Stage 2 repeat) |

**Ledger note:** staging's `supabase_migrations` tracks up to `20261203000000`; Vocabulary migrations (20261201000001/2, 20261209000001) were applied manually and are untracked — consistent with the house manual-apply pattern. Backfill recommended at Production time.

## 3. Four-mode functional verification (CDP, real authenticated student, staging)

**Desktop 11/11**: Practice picker (4 mode cards + accuracy pills) · Meaning Recall typed session (progress bar, typed answer, instant feedback, Uzbek answer revealed) · session completion + per-mode summary · device-cache persistence · zero exceptions.
**Mobile (390×844) 11/11**: identical flow, no overflow.
**Rearm checks**: weak-first selection ✓ (unit), level filter ✓, per-mode independence ✓, no duplicate (entry, mode) pairs ✓, deterministic sessions ✓.

## 4. Persistence & offline verification

- `recordPractice` → DB write + device cache; DB failure → `persisted:false` + cache holds the record (unit-tested)
- Cross-device hydration: device-newer wins, DB-only rows hydrated, locally-newer rows pushed (unit-tested)
- Live REST: 4-mode upsert/read/delete as the real user ✓; forged `user_id` → 403 ✓
- Migration rollback: drop → re-apply cycle verified twice ✓

## 5. Final automated verification

| Suite | Result |
|---|---|
| Full regression at `18546a5` | **183/184** (1 = pre-existing placement-engine) |
| Production build | ✓ |
| Practice generators | 49/49 |
| Practice session logic | 7/7 |
| Practice store | 11/11 |
| RLS probes (staging) | pass |

## 6. Deployment isolation

| File in release range | Scope |
|---|---|
| `supabase/migrations/20261209000001_vocabulary_practice_table.sql` | Vocabulary (additive) |
| `src/features/vocab-library/*` (exercises, practiceStore, practiceSession, PracticePage, content updates) | Vocabulary |
| `tests/*` (exercises, practice-store, practice-session, vocab-content) | Vocabulary |
| `docs/vocabulary-library/*`, screenshots | Vocabulary docs |
| `scripts/build-vocab-content.mjs` | Vocabulary |
| `src/features/rankings/pages/MyRanking.jsx`, `src/lib/storageBridge.js`, `src/pages/portal/PetCollection.jsx`, `src/features/lessons/*`, `src/components/PdfViewer.jsx`, `src/index.css`, lessons locales | **Other sessions' already-live-in-Production changes** (`c695f83` lessons redesign, `6f5f1cf` Ranking/Pet log removal) — NOT new in this release |

**No uncommitted unrelated changes ride in the release** — the lessons/rankings changes were deployed to Production before this phase began.

## 7. Remaining risks

1. Pre-existing `placement-engine` test failure (separate track)
2. Cross-device counter race (same mode, same day) — accepted per plan
3. Sentence validation is mechanical, not semantic (per approved MVP scope)
4. Staging migration ledger backfill recommended at Production time

## 8. Production release recommendation

**RECOMMENDED FOR PRODUCTION RELEASE** upon owner approval. At the Production gate: apply `20261209000001` to the Production DB (additive), backfill the migration ledger, deploy `origin/release/dashboard-redesign` @ `18546a5` via the house script, and run the same live verification battery.

**Stopped — awaiting explicit Production approval.**
