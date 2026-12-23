# B1 — Student Data and Financial Privacy Hardening: Staging Rollout

**Target:** Staging Supabase `houmgtsywbxtgsccrkpi` first. Production `usqzcsoolkbuxyiiawmx` (note: the B1 brief's ref `usqzcsoolkbuxyiwaimx` carries the same typo as the B0 brief — verified ref has "ii") only after Staging acceptance.
**Status: implemented locally, regression-tested on a real PostgreSQL, NOT applied to any remote database. Stop for independent ChatGPT review before touching Staging.**

> **STAGING ROLLOUT RECORD (2026-12-17):** Owner waived the external ChatGPT checkpoint and
> authorized self-review. Self-review passed; both migrations applied to Staging
> `houmgtsywbxtgsccrkpi`: B1 (`20261217000000`) first, then the follow-up repoint
> (`20261217000001`) after live introspection found 11 policies still using raw
> `students.profile_id` subqueries (0028 had never been fully applied to Staging either) —
> those student self-reads were broken in the window between the two migrations and are fixed.
> Post-check 10/10; live acceptance P1–P9 all PASS (P10, the B0-signup re-check, is queued for a
> rate-limit retry and its assertion is also covered by the B0 suite + the live B0 A2 pass).
> Production: NOT touched — see the Production rollout section below (GO, conditionally, with
> the repoint migration as a hard prerequisite).

## What the verified live state is (Staging introspection, read-only)

- `students_view` is `security_invoker=true` (the 0081/20260921000000 rebuilds reverted 0016), 18 columns, monthly_fee masked per-row.
- `students` carries **column-level** grants: `authenticated` has SELECT/INSERT/UPDATE/REFERENCES on **all 21 columns** (incl. `monthly_fee`, `previous_fee`, `fee_effective_date`, `phone`, `parent_phone`, `telegram_chat_id`); `anon` has INSERT/UPDATE/REFERENCES. Table-level: none. So any authenticated caller reads every student's financial + personal data straight off `/rest/v1/students`, bypassing the view.
- Three INVOKER-security functions silently depended on those grants: `get_activity_feed(integer)`, `get_payment_collection_summary(date,date)` (both admin-guarded), `get_my_game_points()` (self-scoped).

## The fix (migration `20261217000000_student_privacy_hardening.sql`)

1. **`students_view` rebuilt with `security_invoker=false`** — runs as owner, enforces its own row scope (`is_admin() or is_teacher() or profile_id = auth.uid()`, the exact OR of the three existing policies — **teacher row scope NOT modified**) and the `monthly_fee` mask regardless of base-table privileges. Column list/order/types = exactly the live 18.
2. **Every base-table privilege revoked** from `authenticated` and `anon` — table-level and column-level, whatever shape the ad hoc grants took.
3. **Minimal grants restored:**
   - `authenticated`: SELECT on `students(id, level)` only (verified frontend needs: RETURNING id after admin writes in storageBridge.js; the signed-in student's own level for monthly-performance history), plus table-level INSERT/UPDATE/DELETE — every write remains RLS-gated by `students_admin_all` (administrators only).
   - `service_role`: ALL (trusted server-side role; Edge Functions provision/link students rows).
   - `anon`: nothing.
4. **Three functions → SECURITY DEFINER** with byte-identical bodies (plus search_path hardening per the 0157 convention): their own guards (`is_admin()` raise / self-row lookup) keep behavior and callers identical.

No application code changes are required: every base-table write in `storageBridge.js` filters/returns only `id` (one `level` self-read, now granted), and all reads go through `students_view` or SECURITY DEFINER RPCs.

## Preserved (proven by the regression suite)

Administrator financial access (real `monthly_fee` via view; collection summary), student self-service (own row via view, `get_my_game_points`), authorized payment-status RPCs (already definer), teacher row visibility through the view (masked financials — business scope untouched), student creation/editing/deletion (RETURNING id works), attendance/homework/messaging/certificates/dashboard/progress (view/definer paths), B0 protections.

## Exact Staging instructions

1. **Snapshot for rollback:** capture `pg_get_functiondef` of `handle_new_user`-era state is NOT needed here; the rollback section has the exact reverse statements (they reproduce today's live state).
2. **Apply:** Supabase Dashboard → `houmgtsywbxtgsccrkpi` → SQL Editor → paste the full contents of `supabase/migrations/20261217000000_student_privacy_hardening.sql` → Run. Expected: `CREATE VIEW`, four `REVOKE`-family outputs, three `GRANT`s, three `CREATE FUNCTION`. No Edge Function deploy is needed (B1 touches the database only).
3. **No auth settings changes. No frontend deploy required** (src/ is unchanged by B1).

### Acceptance tests (Staging, after step 2)

| # | Scenario | Expected |
|---|----------|----------|
| P1 | As a teacher session: `GET /rest/v1/students_view?select=*` | Own-scope rows per current policy, `monthly_fee` = null, `paid_through_date`/`phone` present (unchanged) |
| P2 | As a teacher session: `GET /rest/v1/students?select=monthly_fee` | **403/permission denied** (pre-fix: returned real fees) |
| P3 | As a student session: `GET /rest/v1/students_view?select=id,monthly_fee` | Own row only; `monthly_fee` null |
| P4 | As a student session: `GET /rest/v1/students?select=phone` | permission denied |
| P5 | Anonymous (anon key): `GET /rest/v1/students` and `/rest/v1/students_view` | permission denied / empty-permission error |
| P6 | As administrator: Students page loads, edit a student (incl. `monthly_fee`), create + delete a student | All work; view shows real fees; RETURNING id paths intact |
| P7 | As administrator: Payments collection summary + Activity feed pages | Load with data (definer functions) |
| P8 | As a linked student: My game points history | Loads (definer, own data) |
| P9 | Password reset + student login smoke | Unchanged |

## Rollback plan (exact reverse SQL — restores today's live state)

```sql
-- 1. Revert the three functions to invoker (byte-identical bodies minus SECURITY DEFINER;
--    re-add the grants they rely on below FIRST so the app never breaks in between).
grant select (id, profile_id, real_name, english_name, level, phone, parent_phone, join_date,
  payment_deadline, monthly_fee, status, notes, created_at, group_name, points, telegram_chat_id,
  previous_fee, fee_effective_date, semester_start_date, paid_through_date, group_id)
  on public.students to authenticated;
grant insert (id, profile_id, real_name, english_name, level, phone, parent_phone, join_date,
  payment_deadline, monthly_fee, status, notes, created_at, group_name, points, telegram_chat_id,
  previous_fee, fee_effective_date, semester_start_date, paid_through_date, group_id)
  on public.students to authenticated;
grant update (id, profile_id, real_name, english_name, level, phone, parent_phone, join_date,
  payment_deadline, monthly_fee, status, notes, created_at, group_name, points, telegram_chat_id,
  previous_fee, fee_effective_date, semester_start_date, paid_through_date, group_id)
  on public.students to authenticated;
grant references (id, profile_id, real_name, english_name, level, phone, parent_phone, join_date,
  payment_deadline, monthly_fee, status, notes, created_at, group_name, points, telegram_chat_id,
  previous_fee, fee_effective_date, semester_start_date, paid_through_date, group_id)
  on public.students to authenticated;
grant insert (id, profile_id, real_name, english_name, level, phone, parent_phone, join_date,
  payment_deadline, monthly_fee, status, notes, created_at, group_name, points, telegram_chat_id,
  previous_fee, fee_effective_date, semester_start_date, paid_through_date, group_id)
  on public.students to anon;
grant update (id, profile_id, real_name, english_name, level, phone, parent_phone, join_date,
  payment_deadline, monthly_fee, status, notes, created_at, group_name, points, telegram_chat_id,
  previous_fee, fee_effective_date, semester_start_date, paid_through_date, group_id)
  on public.students to anon;
grant references (id, profile_id, real_name, english_name, level, phone, parent_phone, join_date,
  payment_deadline, monthly_fee, status, notes, created_at, group_name, points, telegram_chat_id,
  previous_fee, fee_effective_date, semester_start_date, paid_through_date, group_id)
  on public.students to anon;

-- 2. Revert the view to today's live definition.
drop view if exists public.students_view;
create or replace view public.students_view
with (security_invoker = true) as
select
  id, profile_id, real_name, english_name, level, phone, parent_phone,
  telegram_chat_id, join_date, payment_deadline,
  case when is_admin() then monthly_fee else null end as monthly_fee,
  status, notes, group_name, group_id, points, created_at, paid_through_date
from public.students;
grant select on public.students_view to authenticated;

-- 3. Revert the functions: same bodies as in the B1 migration file but with
--    the `security definer` line removed (and get_my_game_points' search_path
--    line removed). Copy the current function bodies from
--    supabase/migrations/20261217000000_student_privacy_hardening.sql,
--    deleting the `security definer` attribute and, for get_my_game_points,
--    the `set search_path = 'public', 'pg_temp'` line.
```

Step 3 of the rollback is intentionally explicit-copy: three long bodies belong to the live functions, and copying them from the B1 file minus one line each avoids any transcription drift. (Full literal reverse-SQL can be generated on request.)

### Rollback for the repoint migration (`20261217000001`)

Reverses to the pre-repoint policy state (captured verbatim from Production introspection 2026-12-17; the same statements the policies had before the repoint — note this state is the unsafe pre-0028 one and is only for emergency use):

```sql
create or replace function public.is_own_student(p_student_id bigint)
returns boolean
language sql
stable
set search_path = 'public'
as $$
  select exists (select 1 from public.students s where s.id = p_student_id and s.profile_id = auth.uid());
$$;
revoke execute on function public.is_own_student(bigint) from public;
grant execute on function public.is_own_student(bigint) to authenticated;

drop function if exists public.own_student_level();

drop policy if exists students_self_read on public.students;
create policy students_self_read on public.students for select
  using (profile_id = auth.uid());
drop policy if exists payments_self_read on public.payments;
create policy payments_self_read on public.payments for select
  using (exists (select 1 from students s where s.id = payments.student_id and s.profile_id = auth.uid()));
drop policy if exists attendance_self_read on public.attendance;
create policy attendance_self_read on public.attendance for select
  using (exists (select 1 from students s where s.id = attendance.student_id and s.profile_id = auth.uid()));
drop policy if exists exam_scores_self_read on public.exam_scores;
create policy exam_scores_self_read on public.exam_scores for select
  using (exists (select 1 from students s where s.id = exam_scores.student_id and s.profile_id = auth.uid()));
drop policy if exists homework_status_self_read on public.homework_status;
create policy homework_status_self_read on public.homework_status for select
  using (exists (select 1 from students s where s.id = homework_status.student_id and s.profile_id = auth.uid()));
drop policy if exists certificates_self_read on public.certificates;
create policy certificates_self_read on public.certificates for select
  using (exists (select 1 from students s where s.id = certificates.student_id and s.profile_id = auth.uid()));
drop policy if exists lesson_attendance_self_read on public.lesson_attendance;
create policy lesson_attendance_self_read on public.lesson_attendance for select
  using (exists (select 1 from students s where s.id = lesson_attendance.student_id and s.profile_id = auth.uid()));
drop policy if exists class_group_student_select on public.class_group;
create policy class_group_student_select on public.class_group for select
  using (exists (select 1 from students s where s.profile_id = auth.uid() and s.level = class_group.level));
drop policy if exists class_session_student_select on public.class_session;
create policy class_session_student_select on public.class_session for select
  using (exists (select 1 from class_group cg join students s on s.level = cg.level
                 where cg.id = class_session.class_group_id and s.profile_id = auth.uid()));
drop policy if exists homework_student_select on public.homework;
create policy homework_student_select on public.homework for select
  using (exists (select 1 from students s where s.profile_id = auth.uid()
                 and (homework.level is null or homework.level = s.level)));
drop policy if exists iq_attempts_self_read on public.iq_attempts;
create policy iq_attempts_self_read on public.iq_attempts for select
  using (student_id in (select s.id from students s where s.profile_id = auth.uid()));
drop policy if exists iq_answers_self_read on public.iq_answers;
create policy iq_answers_self_read on public.iq_answers for select
  using (exists (select 1 from iq_attempts a join students s on s.id = a.student_id
                 where a.id = iq_answers.attempt_id and s.profile_id = auth.uid()));
drop policy if exists online_test_attempts_self_read on public.online_test_attempts;
create policy online_test_attempts_self_read on public.online_test_attempts for select
  using (student_id in (select s.id from students s where s.profile_id = auth.uid()));
drop policy if exists online_test_answers_self_read on public.online_test_answers;
create policy online_test_answers_self_read on public.online_test_answers for select
  using (exists (select 1 from online_test_attempts a join students s on s.id = a.student_id
                 where a.id = online_test_answers.attempt_id and s.profile_id = auth.uid()));
drop policy if exists placement_attempts_self_read on public.placement_attempts;
create policy placement_attempts_self_read on public.placement_attempts for select
  using (exists (select 1 from students s where s.id = placement_attempts.student_id and s.profile_id = auth.uid()));
drop policy if exists placement_answers_self_read on public.placement_answers;
create policy placement_answers_self_read on public.placement_answers for select
  using (exists (select 1 from placement_attempts a join students s on s.id = a.student_id
                 where a.id = placement_answers.attempt_id and s.profile_id = auth.uid()));
drop policy if exists placement_reviews_self_read on public.placement_reviews;
create policy placement_reviews_self_read on public.placement_reviews for select
  using (exists (select 1 from placement_attempts a join students s on s.id = a.student_id
                 where a.id = placement_reviews.attempt_id and s.profile_id = auth.uid()));
drop policy if exists teacher_group_assignments_self_level on public.teacher_group_assignments;
create policy tga_student_select_own_level on public.teacher_group_assignments for select
  using (exists (select 1 from students s where s.profile_id = auth.uid() and s.level = teacher_group_assignments.level));

revoke select (group_name) on public.students from authenticated;
```

(On databases where a policy in this list never existed, its `create policy` simply (re)creates the captured definition; `drop policy if exists` keeps every statement safe.)

## Test results (local, this session)

- **`tests/student-privacy.test.mjs` — PASS (45 assertions).** Boots a real PostgreSQL, applies the students-related chain, **reproduces the verified live hole** (authenticated reads `monthly_fee`/`parent_phone` directly pre-B1), then proves post-B1: anon gets nothing; students see own row only, masked, direct financial/personal reads denied, RLS-gated updates touch nothing; teachers keep full row visibility via the view with masked financials and every direct bypass denied; admins keep real financials via the view, INSERT/UPDATE/DELETE with RETURNING id, collection summary and activity feed (now definer); catalog guarantees (18 view columns, `security_invoker=false`, column SELECT = {id, level} only, anon empty, service_role intact, three functions definer).
- **`tests/auth-role-escalation.test.mjs` — PASS** (B0 suite, refactored onto the shared `tests/pg-scratch.mjs` harness; 21 scenarios).
- **`tests/auth-signup-role-guard.test.mjs`, `validate-teacher-levels`, `self-claim-student` — PASS.**
- **`npm run build` — PASS** (`vite build` ✓ 14.17s). No src changes.

## Production rollout (prepared — STOP before applying)

**GO/NO-GO: GO, conditionally — Production must receive TWO migrations in this order:**

1. **`20261217000001_student_self_read_policy_repoint.sql` FIRST.** Production compatibility verification (read-only introspection, 2026-12-17) found Production is **pre-0028**: `students_self_read` and 16 other policies across payments, attendance, exam_scores, homework_status, certificates, lesson_attendance, class_group, class_session, homework, iq_attempts/answers, online_test_attempts/answers, placement_attempts/answers/reviews and teacher_group_assignments still use raw `students.profile_id = auth.uid()` subqueries, which require the caller to hold `SELECT(profile_id)`. Applying B1 alone would break student self-reads on all of those (and two teacher policies reading `students.group_name`). The repoint migration is idempotent, shape-tolerant (per-policy existence guards), converts `is_own_student` to its SECURITY DEFINER form, adds `own_student_level()`, and grants `SELECT(group_name)` — exactly the drift it fixed live on Staging after B1.
2. **`20261217000000_student_privacy_hardening.sql`** (the B1 migration) second.

Apply both in **one** SQL Editor run (single transaction, zero broken window) by pasting the repoint file followed by the B1 file. No Edge Function deploy, no auth-settings change, no frontend deploy.

**Production pre-flight verified (read-only):** view + students owner = postgres ✓; the three B1 functions exist with identical signatures ✓; raw `profile_id` policy inventory captured (17 + 2 group_name readers) ✓; `is_own_student` exists but is NOT definer on Production (the repoint file replaces it with the definer version) ✓.

**Production acceptance:** same P1–P9 matrix, run with a Production administrator + linked student (credentials are not held locally — either run the checks from the admin UI or supply read-scoped credentials to this session). Production signup-based checks (B0 A2-style) are optional there: B1 does not touch the signup trigger, and Production's `handle_new_user` was already verified as the B0-hardened definer version during the B0 rollout.

> **PENDING OWNER VERIFICATION (recorded 2026-12-17, session closed):**
> The following Production checks require an authenticated Production login and remain
> **PENDING — owner to verify from the admin UI** (expected behavior mirrors Staging, where all
> passed): P1 teacher view masking (23-row equivalent, `monthly_fee` null, phone/`paid_through_date`
> visible); P2 teacher direct-table `monthly_fee` read → permission denied; P3 student own-row view
> with masked fee; P4 student direct-table `phone` → denied; P6 admin student create/edit/delete
> with RETURNING id; P7 admin collection summary + activity feed (SECURITY DEFINER); P8 student
> game-points history; P9 password-recovery request. Catalog verification is already complete
> (10/10) and B0's signup-hole check passed live on Production (P10).
>
> **Deployment preservation:** the active Production Vercel deployment
> `homework-integration-pjztovzh4` (recorded 2026-12-17 before and after the database rollout)
> is unchanged and must remain the live deployment. No frontend deploy is required for B1 —
> including the optional `roleWarning` render, which is explicitly deferred until the owner
> chooses to run a standard frontend deploy.

## Remaining owner decisions

- **Teacher business access is untouched** per instruction: teachers keep all-row visibility via the view (masked financials). If teachers should gain/lose anything row-wise, that is a separate owner-approved policy change.
- `phone`/`parent_phone`/`telegram_chat_id` remain view-visible to teachers (pre-existing behavior; 0016 explicitly deferred this question).
- Production rollout after Staging acceptance (same migration; ref `usqzcsoolkbuxyiiawmx`).
