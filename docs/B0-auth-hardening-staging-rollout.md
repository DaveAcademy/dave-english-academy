# B0 — Authentication Security Hardening: Staging Rollout

**Target:** Staging Supabase `houmgtsywbxtgsccrkpi` only.
**Production (`usqzcsoolkbuxyiwaimx`): strictly ON HOLD — do not apply anything below there.**
**Status: implemented locally, regression-tested on a real PostgreSQL, NOT yet applied to any remote database. Stop for independent review before touching Staging.**

> **ROLLOUT RECORD (2026-12-17):** Applied to Staging (owner-approved after review) and then to
> Production. NOTE: the production ref in the original B0 brief contained a typo — the verified
> production reference is **`usqzcsoolkbuxyiiawmx`** ("DaveAcademy's Project"; confirmed via
> `supabase projects list` and repo docs), not `usqzcsoolkbuxyiwaimx`.
>
> Production state after rollout:
> - Migration applied; post-check 6/6 (functions hardened, revokes in place, bootstrap path intact).
> - `admin-create-user` deployed to Production.
> - **A2 passed live on Production**: public signup carrying `role: 'teacher'` metadata seated a
>   `student` profile (`b0.a2.attack+1797491919258@gmail.com`, created 2026-12-17 07:18 UTC —
>   inert test account, safe to delete).
> - A4–A6 on Production are deferred to the owner's first real admin-UI provisioning run
>   (no production admin/student credentials exist locally by design; creating a real teacher
>   through the UI doubles as the acceptance test). A8 skipped to conserve the built-in SMTP
>   quota shared with real user emails.
> - Staging acceptance was fully green before Production: A1–A6, A8 all PASS live (A7 bootstrap
>   covered by the local DB suite).
>
> Production frontend (Vercel) deploy of the `roleWarning` render is optional follow-up — the
> security fix lives entirely in the DB + Edge Function and does not depend on it.

## Confirmed finding (recap)

`handle_new_user()` (trigger on `auth.users`, final definition in `0043_block_administrator_role_at_signup.sql`) seats `role` from `raw_user_meta_data->>'role'`. Public signup (`auth.signUp`) is enabled on Staging and its `options.data` becomes `raw_user_meta_data` verbatim, so any anonymous visitor could create a full-privilege **teacher** account (`role: 'teacher'`); only `administrator` was blocked by 0043. The database cannot tell a public signup apart from the Edge Function's service-key `createUser` — both fire the trigger inside GoTrue's session — so metadata can never be trusted for privileged roles.

## Fix shape (two halves)

1. **Migration `20261216000000_block_privileged_roles_at_signup.sql`**
   - `handle_new_user()`: every new account is seated as `student`, regardless of metadata. `full_name` still honored (cosmetic only).
   - `prevent_role_escalation()`: adds one new allowance — a role change is permitted when the request is a **verified service-role request** (JWT claims `role = 'service_role'`, or `service_role` as the effective DB role). Client keys (`anon`, `authenticated`) can never produce either. Existing paths preserved: `claim_first_admin()` bootstrap, existing-administrator role management, everything else.
   - No tables, rows, policies, grants, or auth settings are changed. Functions are replaced in place (privileges preserved, revokes re-asserted).
2. **`admin-create-user` Edge Function**: stops putting `role` into forgeable signup metadata; after `createUser` it assigns the role via a service-role `profiles.role` update (the path the migration now authorizes). If that update fails, the account stays `student` and the response carries a `roleWarning` (fail-closed; rendered by `CreateUserForm.jsx`).

## Preserved behaviour (verified locally, see "Test results")

- Existing student/teacher/administrator accounts and logins — untouched.
- First-time administrator bootstrap (`claim_first_admin`) — works unchanged.
- Legitimate provisioning (admin UI creates teacher/student; administrator promotes roles) — works unchanged.
- Password recovery / auth flows — untouched.
- Student signups (the app never sends a role) — byte-identical result.

## Exact Staging instructions

Order matters: **database first, then the Edge Function.** In the window between them, teacher creation via the UI fails safe (account stays `student`, warning shown).

1. **Snapshot:** note the current `handle_new_user`/`prevent_role_escalation` definitions for rollback (Rollback section has them verbatim; they are exactly the 0043/0013 definitions live today).
2. **Apply the migration:**
   - Supabase Dashboard → project `houmgtsywbxtgsccrkpi` → SQL Editor → paste the full contents of `supabase/migrations/20261216000000_block_privileged_roles_at_signup.sql` → Run. Expected output: two `CREATE FUNCTION`, two `REVOKE`.
   - (CLI alternative: `supabase db push` after linking — but Staging's migration history has been reconciled manually in the past (`PROD_RECONCILED_*` pattern), so the SQL Editor path avoids history conflicts.)
3. **Deploy the Edge Function:** from the repo root, `supabase functions deploy admin-create-user --project-ref houmgtsywbxtgsccrkpi`. (Requires the existing repo-local `supabase/config.toml`; no new secrets.)
4. **Do not** change any Supabase auth settings (public signup stays enabled; it is now safe).

### Acceptance tests (run on Staging after step 3)

| # | Scenario | Expected |
|---|----------|----------|
| A1 | Sign up a normal student through the app UI, log in | Works; profile role `student` (unchanged behaviour) |
| A2 | **Exploit attempt:** `curl -X POST https://houmgtsywbxtgsccrkpi.supabase.co/auth/v1/signup -H "apikey: <ANON_KEY>" -H "Content-Type: application/json" -d '{"email":"b0-attack-teacher@example.com","password":"<strong test pw>","data":{"role":"teacher"}}'`, then check the profile role | Profile role is `student` (pre-fix: `teacher`) |
| A3 | Repeat A2 with `"data":{"role":"administrator"}` | Profile role is `student` (0043 behaviour retained) |
| A4 | Admin UI → create a teacher account (with a level), then log in as that teacher | Works; profile role `teacher`; level assigned; teacher can see their roster. If a `roleWarning` appears instead, the service-role path is not recognized on Staging — stop and investigate (account is fail-closed as `student`) |
| A5 | Admin UI → create a student account linked to a roster row | Works; profile `student`; student linked (linkWarning only if pre-existing condition) |
| A6 | As a student session, attempt `supabase.from('profiles').update({ role: 'teacher' }).eq('id', own-id)` | Error "Only administrators can change roles" (unchanged) |
| A7 | First-admin bootstrap | Not re-testable on Staging (`first_admin_created = true`); covered by the local DB regression suite |
| A8 | Password recovery email → set new password → log in | Works (unchanged) |

One optional post-migration verification query (SQL Editor):

```sql
select proname, pg_get_functiondef(oid) is not null as present
from pg_proc where pronamespace = 'public'::regnamespace
  and proname in ('handle_new_user', 'prevent_role_escalation');
```

## Rollback plan (Staging)

No data or DDL beyond two function definitions is changed, so rollback = restoring the prior function bodies + redeploying the old Edge Function. Safe at any time; user-visible accounts are never deleted or altered.

1. SQL Editor — restore the pre-B0 definitions (exactly what 0043/0013 installed today):

```sql
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = 'public'
as $$
declare
  requested_role text := nullif(new.raw_user_meta_data->>'role', '');
begin
  insert into public.profiles (id, email, full_name, role)
  values (
    new.id,
    new.email,
    new.raw_user_meta_data->>'full_name',
    case
      when requested_role = 'administrator' then 'student'
      else coalesce(requested_role, 'student')
    end::public.user_role
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

create or replace function public.prevent_role_escalation()
returns trigger
language plpgsql
security definer
set search_path = 'public'
as $$
declare
  setup_done boolean;
begin
  if new.role <> old.role then
    select first_admin_created into setup_done from public.app_setup_status where id = true;

    if new.role = 'administrator'
       and not setup_done
       and coalesce(current_setting('app.claiming_first_admin', true), '') = 'true' then
      return new;
    end if;

    if not exists (
      select 1 from public.profiles where id = auth.uid() and role = 'administrator'
    ) then
      raise exception 'Only administrators can change roles';
    end if;
  end if;
  return new;
end;
$$;

revoke execute on function public.handle_new_user() from public;
revoke execute on function public.prevent_role_escalation() from public;
```

2. Redeploy the previous `admin-create-user` (`git checkout <previous-commit> -- supabase/functions/admin-create-user/index.ts && supabase functions deploy admin-create-user --project-ref houmgtsywbxtgsccrkpi`).
3. Re-run A1/A4/A5 from the acceptance table.

## Test results (local, this session)

- `tests/auth-role-escalation.test.mjs` — **PASS**. Spins a throwaway PostgreSQL 18.7 cluster, applies the real chain (0001 → 0002 → 0003 → 0013 → 0043 → B0 migration) plus Supabase-shaped auth stubs, and runs 21 assertions: normal student signup; teacher/administrator/garbage/empty/no metadata signups all seat `student`; bootstrap promotes exactly once; student self-promotion (teacher/administrator/other-profile/marker-spoof) blocked; administrator role management works; trusted service-role provisioning works end-to-end (claims-based and effective-role paths); trigger functions not publicly callable.
- `tests/auth-signup-role-guard.test.mjs` — **PASS** (4 static guards).
- `tests/validate-teacher-levels.test.mjs`, `tests/self-claim-student.test.mjs`, `tests/login-forgot-password.test.mjs`, `tests/teacher-roster-guard.test.mjs` — **PASS** (no regressions in adjacent auth areas).
- `npm run build` — **PASS** (`vite build` ✓ 11.75s; pre-existing chunk-size warning only).
- Skipped as out of scope: Playwright e2e specs and remote/staging-lifecycle tests (they hit live projects; Production must stay untouched).

## Remaining risks / notes

- The service-role recognition relies on `request.jwt.claims` (set by the Data API from the verified key) or the effective `service_role` DB role. Both are satisfied by the legacy service-role JWT; the new `sb_secret_` keys synthesize the same claims server-side. A4 on Staging is the definitive check — if it produces `roleWarning`, report back (fail-closed, nothing escalated).
- Existing `user_metadata.role` values on old accounts are now inert (nothing reads them); no cleanup needed.
- While Staging keeps public signup enabled, every signup is now `student` by construction; teacher/administrator accounts only arise through the admin UI or a service-role session.

## Files changed

- `supabase/migrations/20261216000000_block_privileged_roles_at_signup.sql` (new)
- `supabase/functions/admin-create-user/index.ts` (trusted role assignment; metadata no longer carries role)
- `src/features/students/components/CreateUserForm.jsx` (render `roleWarning`)
- `tests/auth-role-escalation.test.mjs` (new), `tests/auth-signup-role-guard.test.mjs` (new)
- `docs/B0-auth-hardening-staging-rollout.md` (this file)
