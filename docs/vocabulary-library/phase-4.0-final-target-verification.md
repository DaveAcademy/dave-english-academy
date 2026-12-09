# Phase 4.0 — Final Production Target Verification (READ-ONLY)

**Date:** 2026-12-08 · No files, branches, databases, migrations or deployments modified.

---

## 1. Why the deploy target is the release branch, not `feature/vocab-practice`

Production deploys for this academy run through the house script (`npm run deploy:production`), which deploys a clean worktree of **`origin/release/dashboard-redesign`** — never a feature branch. The reason is documented in the script itself: feature branches can diverge or miss changes that are already live; deploying the release branch guarantees Production is exactly the reviewed lineage.

However — see §3: the correct release content is currently spread across **two lineages**, so the deploy must be built from a **merge**, and the plan below reflects that.

## 2. Is `18546a5` the complete implementation? — YES, for Vocabulary Practice

`feature/vocab-practice` tip `18546a5` (+docs `e767f9a`) contains the complete Stage 1–3 implementation:
- `exercises.js` (4 generators + all Stage 1 corrections B1–B4/D1)
- `practiceStore.js` (per-mode persistence, device-cache merge, offline catch-up)
- `practiceSession.js` (weak-first selection)
- `PracticePage.jsx` (4-mode UI, feedback, summaries)
- `20261209000001_vocabulary_practice_table.sql` (renamed migration)
- 49 generator + 7 session + 11 store tests; full regression 183/184

Verified: all five Stage 1 corrections present in the committed code; 49/49 generator tests at `18546a5`; production build ✓.

## 3. Actual Production baseline — corrected finding

**The live Production deployment (`ftqi3kka1` / `dpl_8EP78JqouW3UzZNRVCrdsEzJoY5o`, created 15 min ago by the other session) was NOT built from `83be42a` and NOT from `origin/release/dashboard-redesign` (`8160d42`).** It was a working-directory CLI deploy from the shared clone, containing a **mix of both lineages**. Live-bundle markers (read-only fetch):

| Marker | Live |
|---|---|
| 1,678-entry expansion (Word types) | ✓ live |
| Collocation reclassification | ✓ live |
| Lessons redesign | ✓ live |
| Your Log removal | ✓ live |
| Dictionary quick-reference + UZ apostrophe normalization (`83be42a` lineage) | ✓ live |
| Stage 3 Practice (Meaning Recall / practiceStore) | ✗ not live |
| Staging leak | ✗ none |

**`83be42a` itself is NOT deployed and NOT an ancestor of the vocab branch.** It lives on `release/your-log-removal-v2` and contains only the **565-entry** content — deploying it would REMOVE the live 1,678-entry expansion. The owner's premise is corrected: the deployed "Your Log V2" release is a working-directory deploy whose exact SHA is unrecoverable (CLI uploads carry no git metadata).

## 4. Exact commits/files that would enter Production

Deploying `feature/vocab-practice` tip (`18546a5` + corrections) over the **live** state adds ONLY:
- `src/features/vocab-library/`: PracticePage.jsx (A), practiceSession.js (A), exercises.js (A), practiceStore.js (A), VocabLibraryPage.jsx/content.js/content.json (M — practice toggle, type groups, 1,678 content already live)
- `supabase/migrations/20261209000001_vocabulary_practice_table.sql` (A)
- `tests/`: exercises, practice-session, practice-store (A), vocab-content (M)
- `scripts/build-vocab-content.mjs` (M)

**No Homework Redesign, Dictionary UI Redesign, My Achievements or unrelated changes are included** — those live on other branches (`feature/homework-redesign` @ `ba9f613` is NOT in the vocab lineage, verified) and are NOT part of this release.

## 5. Migration requirements (Production DB, read-only verified)

Production tables today: `dictionary_entries` ✓, `vocabulary_topics` ✓, `vocabulary_entry_topics` ✓, `vocabulary_progress` ✓ — **`vocabulary_practice` ✗ absent**.

Required: apply `20261209000001_vocabulary_practice_table.sql` to Production (additive, idempotent, RLS-complete). Nothing else — the 1,678 approved entries and topic links are already in the Production DB (verified Phase 3.1/4.0).

## 6. Blockers / discrepancies

1. **Merge required before deploy (blocker):** the vocab branch lacks the `83be42a` dictionary work (quick-reference, UZ normalization) that is **already live**. Deploying the vocab branch alone would remove those live improvements. Fix: merge `origin/release/your-log-removal-v2` into `feature/vocab-practice` (expected conflicts limited to dictionary/locale files — resolvable by keeping both sides' features), verify build + tests, then deploy the merge commit.
2. Migration ledger drift (cosmetic; backfill at deploy time).
3. Pre-existing placement-engine test failure (separate track).

## 7. Exact commands (NOT executed)

```
# 1. merge the live dictionary work into the vocab branch (dedicated worktree)
git worktree add $TEMP/vp-rel feature/vocab-practice
git -C $TEMP/vp-rel merge origin/release/your-log-removal-v2
#    resolve conflicts: keep dictionary quick-ref + UZ normalization AND vocab practice files

# 2. apply the migration to Production (dashboard SQL editor or UTF-8-safe applier)
#    content: supabase/migrations/20261209000001_vocabulary_practice_table.sql

# 3. backfill the migration ledger (optional but recommended)

# 4. deploy (house script — clean worktree of origin/release/dashboard-redesign after merge is pushed)
npm run deploy:production

# 5. verify: live bundle markers + student journey (same battery as Phase 3.1/4.0)
```

## 8. Final release recommendation

**CONDITIONAL GO:** the Vocabulary Practice implementation (`18546a5`) is complete and verified; the single blocker is the merge with `release/your-log-removal-v2` (live dictionary improvements) before deploying, so Production keeps both the practice system AND the already-live dictionary/Your-Log work. Migration `20261209000001` must be applied to the Production DB before or with the deploy.

**Stopped — read-only audit complete; awaiting Production approval.**
