# Owner Actions Required

**The release is fully prepared. Nothing below was executed — each item needs you.**

## Required for the production release

1. **Authorize the production rollout** (runbook: `production-rollout-runbook.md`).
   Everything is staged; steps 1–9 take ~30–45 minutes and can be executed by an
   operator session on your instruction.
2. **Add the Vocabulary Library flag** — Vercel → `dave-english-academy` → Settings →
   Environment Variables → **Production** scope: `VITE_VOCAB_LIBRARY_PREVIEW=true`
   (before the step-7 deploy). Without it the section stays hidden in production.
3. **Merge/deploy branch decision** — the release branch is
   `feature/vocabulary-library-owner-review` @ `d5e402a` + release-prep commits. Per repo
   rule, production deploys come from `release/dashboard-redesign`; authorize merging this
   branch into it (normal merge, no force) as part of step 0.

## Required for staging hygiene (independent of the release)

4. **Rotate the staging JWT secret** — Supabase Dashboard → `houmgtsywbxtgsccrkpi` →
   Settings → API → JWT Settings → Rotate. The leaked staging `service_role` JWT (from the
   Vocabulary Library session) is **still valid**; there is no API/CLI rotation path.
   Afterwards update `VITE_SUPABASE_ANON_KEY` in **Vercel Preview scope** and redeploy the
   Preview.
5. **Delete the UAT test account** from staging (Dashboard → Authentication → Users →
   `vocab-uat-*`) — Phase 1.34 leftover.
6. **Set your own staging password** via Preview "Forgot password" (allow-list already
   fixed; your production password cannot match the staging snapshot hash).

## Optional / later

7. **Enable Reading in production** — the module ships flag-gated and OFF. Its DB
   migrations are already in production's ledger. When the Reading release review is
   accepted: set `VITE_READING_PREVIEW=true` (production scope) and redeploy.
8. **Rollback familiarity** — skim `rollback-runbook.md`; baselines are captured and the
   reverse SQL is pre-expanded.
