# FINAL API-KEY MIGRATION PLAN — Staging legacy keys → new Supabase API keys

**Date:** 2026-12-02 · **Commit base:** `d3037eb` → tooling updated this phase
**Staging:** `houmgtsywbxtgsccrkpi` · **JWT Signing Keys: LIVE** (JWKS returns 2 ES256 EC keys)
**Legacy keys: still present and valid** (anon + service_role JWTs, `iat` 2026-09-16) — NOT revoked
**Production: untouched.** Every production key/env stays as-is; this plan is staging-only.

---

## 1. Frontend migration (legacy anon key → staging publishable key)

### Current uses of the legacy anon key (complete)

| # | Location | Current value | Evidence |
|---|---|---|---|
| F1 | **Vercel Preview scope** `VITE_SUPABASE_ANON_KEY` | legacy staging anon JWT (HS256) | deployed bundle `au5j5l09x` embeds `eyJ…` legacy JWT next to the staging URL (`bundle-key-classify.cjs`) |
| F2 | `.env.phase4.local` (local staging config, gitignored) | **already the staging publishable key** (`sb_publishable_…`) | env file; validated by all Phase 4 API tests |
| F3 | App source | keys only via `import.meta.env` — zero hardcoded keys (1,579-file scan) | `scan-committed-jwts.cjs` |

Production-scope envs (`.env.development.local`, `.env.vercel`, Vercel Production) hold
**production** legacy JWTs — out of scope here and untouched.

### Required change

- **F1 only:** set Vercel **Preview** scope `VITE_SUPABASE_ANON_KEY` = the staging
  **publishable** key (`sb_publishable_…`, name `default`), then redeploy the Preview.
- **No code change:** the app passes the key to `createClient` via `import.meta.env`;
  supabase-js **2.110.1** (repo + lockfile) works with `sb_publishable_` keys — validated
  empirically: every Phase-4 staging access test (login, RPC gates, PDF downloads) ran
  through `createClient` using the publishable key.
- Post-change check: deployed bundle contains **no staging `eyJ…` JWT** and
  `sb_publishable_` present; login + full regression pass.

## 2. Backend migration (legacy service_role key → staging secret key)

### Current uses of the legacy service_role key (complete)

| # | Location | How the key is obtained |
|---|---|---|
| B1 | 10 ops scripts in `lesson-library/` + `lesson-library/production-release/` (importers, audit, preflight, verify, baseline, reconciliation) | Management API `api-keys` endpoint → **legacy `service_role` first, new `sb_secret_` fallback** (updated this phase; previously secret-first, which failed — see compatibility note) |
| B2 | Edge Function `admin-create-user` (deployed staging + prod) | platform-injected `SUPABASE_SERVICE_ROLE_KEY` at runtime |
| B3 | Management API itself (`staging-sql.cjs`, all DB inspections) | owner CLI **access token** — unrelated to JWT keys, unaffected |

No `service_role` key is hardcoded anywhere (scan-verified). Staging has one new-format
secret key (`sb_secret_…`, name `default`).

### Required changes

- **B1:** none today (legacy-first works while legacy keys exist). After legacy
  **deactivation** the scripts automatically fall back to the `sb_secret_` key — with one
  caveat: supabase-js **2.110.1** sends it as a Bearer token, which new-format secret keys
  reject ("Invalid API key" — reproduced). Remediation at that point: upgrade
  `@supabase/supabase-js` (≥ 2.117 handles new-format keys correctly — the deployed Edge
  Function bundle already runs 2.117.3) or switch the scripts to Management-API queries.
- **B2:** redeploy the Edge Function after migration so the platform injects current keys
  (see §3). If the injected `SUPABASE_SERVICE_ROLE_KEY` remains a revoked legacy JWT after
  redeploy, set the new secret as a function secret (`supabase secrets set …`) and read it
  in `index.ts` — one-line change, prepared but NOT applied.

## 3. Edge Function compatibility (`admin-create-user` — the only deployed function)

- **No local JWT verification** (deployed source verified): no `SUPABASE_JWT_SECRET`, no
  HMAC/JWKS checks. Authorization = platform gateway (`verify_jwt=true`) + PostgREST
  `is_admin()` + injected service key for privileged calls.
- **`verify_jwt=true` after legacy revocation:** the Edge gateway verifies tokens against
  the project's **current signing keys** — the JWKS endpoint already publishes 2 ES256
  keys. Tokens signed by the new key pass; tokens signed by the revoked legacy secret
  fail. Browser sessions refresh automatically via opaque refresh tokens, so users obtain
  new-key tokens transparently.
- **`getClaims()`:** Supabase's recommendation for **client-side** verification of
  asymmetric tokens. Required only where code manually inspects tokens — this app and
  function do not. `@supabase/auth-js` 2.110.1 (repo) already includes `getClaims()` and
  asymmetric-key session handling; the deployed Edge bundle runs supabase-js **2.117.3**
  (includes new-format key handling). No change needed; absence of manual verification is
  safe here **because** verification is delegated to the gateway/PostgREST, which the
  platform upgrades server-side.
- Residual check after migration: exercise the admin create-user flow on staging (create a
  throwaway user, then delete it) — this proves the injected service key works post-migration.

## 4. Ordered migration plan (staging only)

| # | Step | Command / action | Expected result |
|---|---|---|---|
| 1 | Retrieve new keys | Management API `api-keys` (done): publishable `sb_publishable_…` + secret `sb_secret_…` exist | both present |
| 2 | Update Preview env | Vercel → Preview scope: `VITE_SUPABASE_ANON_KEY` = staging **publishable** key (owner action; CLI equivalent `vercel env rm VITE_SUPABASE_ANON_KEY preview && vercel env add VITE_SUPABASE_ANON_KEY preview`) | env updated |
| 3 | Redeploy Preview | `vercel --yes` | new deployment Ready; bundle has `sb_publishable_`, **no staging `eyJ…` JWT** |
| 4 | Redeploy Edge Function | `supabase functions deploy admin-create-user --project-ref houmgtsywbxtgsccrkpi` | function ACTIVE, updated timestamp fresh |
| 5 | Authenticated regression | `preview-regression.cjs` (URL updated to the new deployment) + `verify-access.cjs` | login, 200-lesson hub, PDF download, vocab library, homework/exams/rankings — all pass |
| 6 | Admin create-user flow check | staging admin panel: create + delete a throwaway user | account created (proves injected service key works) |
| 7 | Legacy-usage sweep | `bundle-key-classify.cjs` (no staging JWT in bundle); scripts grep (no `name==='service_role'`-only resolution left as sole path) | zero legacy usages |
| 8 | **Owner decision gate:** deactivate legacy anon/service_role keys + revoke the old JWT secret | Supabase dashboard (`houmgtsywbxtgsccrkpi` → Settings → API) | legacy keys gone; JWKS unchanged; all flows still green |

Only after step 8's deactivation: re-run steps 5–7 and upgrade the ops scripts'
supabase-js (B1 caveat) before the next scripted run.

## 5. Verification tests (step 5 detail)

- `verify-access.cjs` — student login (level A), all 200 curriculum slots visible, 0
  `can_read_lesson_pdf` denials, PDFs from 101-200 download (`%PDF`).
- `preview-regression.cjs` — full authenticated browser journey (14 checks).
- Admin create-user round-trip (step 6) — exercises the Edge Function's service-role path.

## 6. Rollback

- Preview env: restore the previous value (the legacy staging anon JWT — still valid until
  step 8) and redeploy. No DB or data involvement; Vercel retains the prior deployment for
  instant revert.
- Edge Function: redeploy the previous bundle (`supabase functions deploy` from the same
  repo state); injected legacy keys are still valid until step 8.
- After step 8 (deactivation) there is no key rollback — the legacy keys are gone; the
  rollback is re-issuing/re-enabling them in the dashboard (possible while the project
  keeps its JWT secret history) plus the same redeploys.

## 7. Unresolved risks

1. supabase-js **2.110.1** mishandles `sb_secret_` keys as Bearer (reproduced). Affects
   only the ops scripts after legacy deactivation; fix = dependency upgrade or
   Management-API queries. Web app unaffected (publishable key works).
2. Edge Function injected env values post-migration are platform-managed and not
   remotely inspectable — mitigated by the step-6 create-user round-trip.
3. `verify_jwt=true` relies on the gateway supporting ES256 JWKS — live on staging now
   (JWKS returns 2 ES256 keys) and exercised by every authenticated request since the
   migration.
