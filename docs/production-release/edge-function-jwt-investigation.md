# Edge Function JWT Investigation — `admin-create-user` (staging)

**Date:** 2026-12-02 · **Read-only.** No code, functions, or keys modified.

## 1. Inventory

| Environment | Deployed Edge Functions |
|---|---|
| Staging `houmgtsywbxtgsccrkpi` | **1** — `admin-create-user` (`verify_jwt=true`, ACTIVE, deployed source identical to repo) |
| Production `usqzcsoolkbuxyiiawmx` | **1** — `admin-create-user` (same) |

The repo contains 11 Edge Functions under `supabase/functions/`; only `admin-create-user`
is deployed anywhere. Its runtime keys are platform-injected (`SUPABASE_URL`,
`SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` — no custom JWT secrets).

## 2. Does `admin-create-user` verify JWTs with the legacy secret?

**No.** Verified against the deployed bundle's own source (extracted from the deployed
sourcemap; byte-identical to `supabase/functions/admin-create-user/index.ts`):

- **No local JWT verification** — zero references to `SUPABASE_JWT_SECRET`, no
  `jwtVerify`/`decode` of caller tokens, no HMAC checks.
- Authorization model (all platform-side):
  1. Edge gateway `verify_jwt=true` — Supabase validates the caller JWT **before** the
     function runs, against the project's **current JWT signing keys** (native support for
     the new asymmetric keys; legacy key honored until revoked).
  2. `callerClient.rpc("is_admin")` — the caller's own JWT forwarded to PostgREST;
     `is_admin()` is a SECURITY DEFINER SQL function reading `auth.uid()` (claims resolved
     by the platform, no secret in SQL).
  3. Privileged work uses the injected `SUPABASE_SERVICE_ROLE_KEY` (current runtime value,
     not embedded).

**Revoking the legacy signing key does NOT break `admin-create-user`** — the function
contains no legacy-secret material. Callers (`supabase.functions.invoke` from
`src/lib/storageBridge.js`) present auto-refreshed session JWTs, which after rotation are
signed by the new keys and accepted by the gateway.

## 3. All components depending on the legacy JWT secret

| Component | Dependency | Breaks at revocation? |
|---|---|---|
| Deployed frontend bundle (Preview) | Embeds the legacy **anon JWT** as Bearer fallback | **Yes** — that key stops authenticating; redeploy with the replacement key (known remediation) |
| Edge Functions (env injection) | `SUPABASE_ANON_KEY` / `SUPABASE_SERVICE_ROLE_KEY` injected at deploy/boot | Only if NOT redeployed after rotation (stale env) — redeploy refreshes |
| Active user sessions | Access tokens signed by legacy secret | Pre-rotation access tokens fail at revocation; auth-js auto-refresh uses opaque (non-JWT) refresh tokens → users re-authenticate transparently |
| GoTrue / PostgREST / Storage gateways | Verify with current signing keys | Platform-managed; natively support new keys + legacy fallback window |
| DB SQL functions (`is_admin`, RLS via `auth.uid()`) | Claims resolved by PostgREST | No secret dependency |
| `telegram-webhook` | Own `TELEGRAM_WEBHOOK_SECRET` (not deployed) | No |
| Repo code (1,579 files scanned) | 0 references to `SUPABASE_JWT_SECRET`, 0 committed JWTs | No |

## 4. Compatibility with the new JWT Signing Keys

**Fully compatible.** All verification is platform-side (Edge gateway, GoTrue, PostgREST),
which support the new signing keys natively. `admin-create-user` requires **no code
changes**: no local crypto, no secret references, injected keys only.

## 5. Required changes (deployment-level only)

1. **Frontend redeploy after rotation** with the replacement anon/publishable key in env
   (already an owner action for the Preview; same applies to production when it rotates).
2. **Redeploy `admin-create-user` after rotation** so the injected
   `SUPABASE_SERVICE_ROLE_KEY` / `SUPABASE_ANON_KEY` are current:
   `supabase functions deploy admin-create-user --project-ref houmgtsywbxtgsccrkpi`.
3. No code edits. No secret changes in the function. No DB changes.

## 6. Safe order for JWT migration + revocation (staging)

1. (Optional) Deploy nothing yet — current function + app keep working with the legacy key.
2. Rotate/re-issue the JWT signing key **without immediate revocation** (Supabase issues
   the new key alongside the legacy fallback window).
3. Update `VITE_SUPABASE_ANON_KEY` in Vercel **Preview** scope → redeploy the Preview.
4. Redeploy the `admin-create-user` Edge Function (refreshes injected keys).
5. Verify: student login, Lesson Hub, PDF download, admin create-user flow, Vocabulary
   Library (the standard regression).
6. **Revoke the legacy signing key** (only after 5 passes).
7. Re-run the regression once more; confirm no user-visible logouts persist.

Revoking the legacy key at step 1 (before 3–5) would lock out the deployed Preview
(bundle JWT invalidated) and risk stale env inside the running function container — that
is the only breakage scenario, and it is ordering-dependent, not code-dependent.
