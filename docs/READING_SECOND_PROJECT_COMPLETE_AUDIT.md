# Reading Second Project — Complete Audit (Read-Only)
**Date:** 2026-11-18  
**Project:** `dave-english-academy-homework-test` (`houmgtsywbxtgsccrkpi`)  
**Scope:** comprehensive read-only safety audit to assess suitability as isolated restoration/validation environment for Dave English Academy Reading Practice.  
**Authorization:** investigation using existing available credentials/integrations (authorized by owner).  
**Strict posture:** no deletes/modifies/creates/migrations; no Auth user creation/deletion; no Storage/settings/integration/credential/Vercel changes; no secrets, service-role keys, passwords, or personal data exposed. **Neither Supabase project modified; Vercel not modified; no migrations applied.**

## Executive summary
- **Access:** anon API key + 3/4 provided test-user logins available (admin-credential login failed). **No** service-role/admin API, **no** direct DB credentials, **no** dashboard/management access. Visibility is RLS- and API-exposure-limited. **[VERIFIED]**
- **Database (partial):** via PostgREST exact counts (visible per principal), teacher role observed `profiles=16`, `students=10`, `teacher_group_assignments=2`, `attendance=1`, `online_tests=10`; all other probed candidate tables returned `0` visible or not accessible/not exposed. Reading tables not found/exposed (`404`). **All 93 tables not enumerable/inspectable** with available access (OpenAPI 401 anon/auth; no `information_schema`/catalog exposure). **[VERIFIED for probed counts; BLOCKER for full 93-table inventory/total rows/schema objects]**
- **Auth:** 3 users verified (2 student-role, 1 teacher-role) with creation/confirmation/provider/metadata-key details (non-sensitive); 1 provided admin credential failed login (state unverifiable); remaining 12 of 16 **not inspectable** without admin access. Profiles table shows 16 role records (8 student/7 teacher/1 administrator). **[VERIFIED/UNKNOWN mix]**
- **Storage:** storage bucket list `[]` (0) and probed object listings empty (`attachments` included) via API. No DB file-reference evidence found in visible tables. Usage totals not available. **[VERIFIED for observed API results; UNKNOWN for unlisted/hidden state]**
- **External dependencies:** no repo/Vercel-config evidence targeting this project; no edge functions found; Vercel envs, dashboard integrations, webhooks, external consumers **cannot be verified**. **[VERIFIED absence-in-repo / UNKNOWN externally]**
- **Preservation/recovery:** full-project preservation **not demonstrable** with current access (no privileged DB dump, no admin Auth export, Storage appears empty but not independently verifiable as complete). **[BLOCKER]**
- **Data nature:** **LIKELY** test/sandbox/seed-like (project label, phase4 test credential artifact, batch-created accounts/rows, minimal operational data), but **cannot be confirmed** as non-real without full content/schema access (not performed; PII not inspected/exposed). **[LIKELY]**
- **Recommendation:** **NOT SAFE TO REPURPOSE** (current state) — see §10.

## 1. Methods, evidence, and limitations
| Item | Classification | Evidence |
|---|---|---|
| Project ref in configured URL = `houmgtsywbxtgsccrkpi` | **VERIFIED** | `%TEMP%\opencode\probe_second_project.out` (`projectRefInUrl:true`); `.env.phase4.local` key names present (values not reported) |
| Provided credential artifact targets project ref and contains 4 role-labeled users (2 student,1 teacher,1 admin) | **VERIFIED** | `phase4-test-credentials.local.json` structure check (no secrets/PII reported); `probe_second_auth.out`/`probe_second_deep.out` |
| Auth logins (3/4 success) performed for read audit | **VERIFIED** | `probe_second_auth.out`, `probe_second_deep.out` |
| **Side effect:** authenticated logins updated `last_sign_in_at` for probed accounts | **VERIFIED** | `last_sign_in_at` reflects probe-time sessions in returned user objects; no other state changes intended or observed |
| OpenAPI schema not accessible (anon/auth) | **VERIFIED** | `probe_second_project.out` (401), `probe_second_auth.out` (401) |
| DB catalog/introspection via PostgREST not exposed | **VERIFIED** | `probe_second_auth.out` (`pg_tables`/`information_schema.tables` 404) |
| Direct DB/dashboard/management/service-role access | **BLOCKER/UNKNOWN** | not available in inspected credentials/integrations |
| Total DB tables = 93 (as stated) | **UNKNOWN** | cannot enumerate; no privileged/catalog access |

**Evidence artifacts (local, read-only outputs):** `%TEMP%\opencode\probe_second_project.out`, `%TEMP%\opencode\probe_second_auth.out`, `%TEMP%\opencode\probe_second_deep.out`, `%TEMP%\opencode\probe_second_meta.out`.

## 2. Database audit

### 2.1 Table inventory and actual row counts (visible via PostgREST `count=exact`)
**Note:** counts are **actual visible-row counts returned by PostgREST** for the stated principal/RLS context (`content-range`), not dashboard estimates. **Total physical rows and hidden tables may differ** (RLS/privilege/exposure limits). **[VERIFIED for reported probes; BLOCKER for completeness/true totals]**

| Table (probed) | anon | student (probe) | teacher (probe) | Notes |
|---|---:|---:|---:|---|
| `profiles` | 0 | 9 | **16** | visible rows vary by role (RLS) |
| `students` | 401 | 1 | **10** | access-controlled |
| `teachers` | 404 | 404 | 404 | not exposed/found |
| `groups` | 0 | 0 | 0 | exposed, empty (visible) |
| `teacher_group_assignments` | 401 | 2 | 0 | visible differs by role (teacher probe saw 0; student saw 2) |
| `payments` | 0 | 0 | 0 | empty (visible) |
| `payment_plans` | 404 | 404 | 404 | not exposed/found |
| `attendance` | 401 | 1 | 0 | 1 visible to student probe |
| `exams` | 0 | 0 | 0 | empty (visible) |
| `exam_results` | 404 | 404 | 404 | not exposed/found |
| `homework` | 401 | 0 | 0 | access-controlled / empty visible |
| `homework_assignments` | 404 | 404 | 404 | not exposed/found |
| `homework_submissions` | 404 | 404 | 404 | not exposed/found |
| `lessons` | 0 | 0 | 0 | empty (visible) |
| `lesson_progress` | 404 | 404 | 404 | not exposed/found |
| `vocabulary` | 404 | 404 | 404 | not exposed/found |
| `vocabulary_progress` | 404 | 404 | 404 | not exposed/found |
| `dictionary` | 404 | 404 | 404 | not exposed/found |
| `notifications` | 404 | 404 | 404 | not exposed/found |
| `announcements` | 404 | 404 | 404 | not exposed/found |
| `messages` | 0 | 0 | 0 | empty (visible) |
| `chat_messages` | 404 | 404 | 404 | not exposed/found |
| `game_rounds` | 0 | 0 | 0 | empty (visible) |
| `game_results` | 404 | 404 | 404 | not exposed/found |
| `game_points` | 404 | 404 | 404 | not exposed/found |
| `xp` | 404 | 404 | 404 | not exposed/found |
| `levels` | 404 | 404 | 404 | not exposed/found |
| `achievements` | 404 | 404 | 404 | not exposed/found |
| `reading_exercises` | 404 | 404 | 404 | Reading not present/exposed |
| `reading_questions` | 404 | 404 | 404 | Reading not present/exposed |
| `reading_vocab` | 404 | 404 | 404 | Reading not present/exposed |
| `reading_attempts` | 404 | 404 | 404 | Reading not present/exposed |
| `reading_answers` | 404 | 404 | 404 | Reading not present/exposed |
| `online_tests` | 0 | 10 | **10** | content present |
| `online_test_attempts` | 0 | 0 | 0 | empty (visible) |
| `placement_tests` | 404 | 404 | 404 | not exposed/found |
| `placement_attempts` | 0 | 0 | 0 | empty (visible) |
| `placement_answers` | 0 | 0 | 0 | empty (visible) |
| `iq_brain_exercises` | 404 | 404 | 404 | not exposed/found |
| `iq_brain_attempts` | 404 | 404 | 404 | not exposed/found |
| `files` | 0 | 0 | 0 | empty (visible) |
| `file_manager` | 404 | 404 | 404 | not exposed/found |
| `storage_objects` (public API path) | 404 | 404 | 404 | not exposed via REST table path |
| `attachments` | 404 | 404 | 404 | not exposed/found |
| `activity_logs` | 404 | 404 | 404 | not exposed/found |
| `settings` | 404 | 404 | 404 | not exposed/found |
| `school_settings` | 404 | 404 | 404 | not exposed/found |
| `billing_periods` | 404 | 404 | 404 | not exposed/found |
| `student_payment_deadline_history` | 401 | 0 | 0 | access-controlled / empty visible |

**Tables containing meaningful (non-empty, observed) data:** `profiles` (16), `students` (10), `teacher_group_assignments` (2, student-visible), `attendance` (1, student-visible), `online_tests` (10). **[VERIFIED for observed visibility]**

**“All 93 tables”:** cannot be satisfied — no catalog/OpenAPI/privileged access. Uninspected tables (beyond probes) = **UNKNOWN/BLOCKER**.

### 2.2 Observed non-sensitive row/column metadata (sampled)
- `profiles` (teacher-visible, 16 rows): fields observed `id, role, created_at`; role distribution 8 `student`, 7 `teacher`, 1 `administrator`; creation timestamps clustered (2026-10-04, 2026-10-11, 2026-10-19, 2026-10-23). **[VERIFIED]**
- `students` (teacher-visible, 10 rows): fields observed include `id, profile_id, created_at, level, status, group_id`; 5 rows with `profile_id` present, 5 without (per metadata probe); levels/status values present (no names/PII fetched). **[VERIFIED]**
- `teacher_group_assignments`: 2 rows visible to student probe; column-level details not safely inferable (a select attempt errored `group_id does not exist` suggesting schema differs from probe guess). **[VERIFIED count; UNKNOWN schema]**
- `attendance`: 1 row visible to student probe (fields not fully enumerated). **[VERIFIED]**
- `online_tests`: 10 rows visible (fields not fully enumerated). **[VERIFIED]**

### 2.3 Relationships, foreign keys, views, functions, triggers, RLS policies, storage references
| Area | Status | Notes |
|---|---|---|
| Relationships / foreign keys | **BLOCKER** | no `information_schema`/catalog access; cannot confirm constraints |
| Inferred dependencies (naming/observed columns) | **LIKELY** | `students.profile_id` suggests link to profiles/auth identity; `attendance` implies student linkage; assignment table implies teacher/group linkage — **unverified** as FK constraints |
| Views | **BLOCKER** | not enumerable |
| Functions (DB) | **BLOCKER** | not enumerable via available API |
| Triggers | **BLOCKER** | not enumerable |
| RLS policies (definitions) | **BLOCKER** | not readable; effects observed indirectly (differing counts/401s) **[VERIFIED effect; UNKNOWN definitions]** |
| Storage references in DB | **UNKNOWN** | `files` 0 visible; no file-path scan performed across all tables/columns (and many inaccessible). No evidence of stored-file references found. |

### 2.4 Data nature (real / test / mixture)
- **LIKELY test/sandbox/seed-like:** project labeled homework-test; local phase4 test-credential artifact; batch/clustered creation dates; small, sparse operational footprint (1 attendance, 0 payments/messages/game rounds/attempts visible in probed areas) alongside present profiles/students/online tests.
- **Cannot confirm non-real:** content of records and inaccessible tables not inspected (PII not exposed). Mixture cannot be ruled out. **[LIKELY; residual UNKNOWN]**

## 3. Authentication audit

### 3.1 Observed Auth users (non-sensitive)
Auth admin listing endpoint: **401** with anon credentials (`adminUsersAnon`), so full enumeration of all 16 Auth users not possible. **[VERIFIED limitation]**

| # | Category | Classification | Details (non-sensitive) |
|---|---|---|---|
| 1 | Provided credential, login **success** (student-labeled) | **VERIFIED** | created `2026-10-04T14:17:40.249254Z`, confirmed `2026-10-04T14:17:40.254495Z`, email confirmed, phone not confirmed, not invited/banned; provider `email`; `user_metadata` keys `{email_verified, full_name, role}`; `aud=authenticated`. `last_sign_in_at` updated by audit probe. Corresponding `profiles` row exists by id lookup (200). |
| 2 | Provided credential, login **success** (student-labeled) | **VERIFIED** | created `2026-10-04T14:17:44.032814Z`, confirmed `2026-10-04T14:17:44.036025Z`, email confirmed; provider `email`; metadata keys `{email_verified, full_name, role}`. Profile exists (200). `last_sign_in_at` updated by audit probe. |
| 3 | Provided credential, login **success** (teacher-labeled) | **VERIFIED** | created `2026-10-04T14:18:01.683192Z`, confirmed `2026-10-04T14:18:01.686438Z`, email confirmed; provider `email`; metadata keys `{email_verified, full_name, role}`. Profile exists (200). `last_sign_in_at` updated by audit probe. |
| 4 | Provided credential, login **failed** (admin-labeled) | **UNKNOWN** | “Invalid login credentials” (400); cannot confirm existence/state of this Auth user without admin access. |
| 5–16 | Remaining Auth users (to reach 16, per stated count) | **BLOCKER/UNKNOWN** | not accessible; no admin/service-role access. |

**Counts/context:** 3 verified + 1 unverifiable credential + 12 inaccessible = 16 (by stated project info). **Profiles** indicate 16 records / roles 8 student, 7 teacher, 1 administrator **[VERIFIED]**, consistent with ~16 identities but 1:1 Auth↔profile correspondence for all users **not provable** here.

### 3.2 Correspondence and nature
- Auth↔`profiles` (probed 3): **VERIFIED** present by id (200). Auth↔`students`: `students.profile_id` column observed **[VERIFIED]**; direct filtered linkage query inconclusive due to schema/query mismatch under limited probing (**UNKNOWN**), though student-visible counts suggest scoped linkage.
- Automated/test accounts: **LIKELY** (batch creations, phase4 test credentials, role mix) — not certain. **[LIKELY]**

## 4. Storage audit
| Check | Result | Classification | Evidence |
|---|---|---|---|
| Buckets (API) | 0 buckets returned | **VERIFIED (API-observed)** | `probe_second_project.out`, `probe_second_deep.out` (`storageBuckets` empty) |
| `attachments` bucket | not present in listing; object list probe empty | **VERIFIED (API-observed)** | `probe_second_deep.out` (`objectsByBucket`) |
| Actual object counts (probed buckets/names) | 0 observed for `attachments, homework, avatars, public, files, images, documents` | **VERIFIED (observed)** | `probe_second_deep.out` |
| Storage usage/size | not reported by available endpoints | **UNKNOWN/BLOCKER** | no usage metrics API/dashboard access |
| DB references to stored files | none evidenced in visible tables (`files` 0 visible) | **UNKNOWN** | no exhaustive cross-table scan possible |

## 5. External dependencies
| Target | Finding | Classification | Evidence |
|---|---|---|---|
| Vercel projects/env configs | Repo Vercel config identifies prod app/project (`dave-english-academy`, `prj_FLDdh0LHWW2J1YRfhNFOPtLDOeaY`); no repo evidence binding `houmgtsywbxtgsccrkpi`. Vercel dashboard/env bindings **not accessible**. | **VERIFIED (repo) / UNKNOWN (actual bindings/consumers)** | `.vercel/project.json`, repo search; no dashboard access |
| GitHub repositories | Ref appears in local artifacts and git history mention; no workflow/config dependency proven. | **VERIFIED (limited) / UNKNOWN** | `git log -S`/commit; `.gitignore` local-only files |
| Other applications/services | No direct evidence; cannot enumerate external consumers. | **UNKNOWN** | no telemetry/integration inventory access |
| Supabase Edge Functions | none found at functions root | **VERIFIED (probe)** | `probe_second_deep.out` (404) |
| Webhooks/integrations (Supabase/project-level) | not inspectable | **BLOCKER/UNKNOWN** | no dashboard/management access |

**Whether anything depends on this project:** **cannot be determined** (absence of repo evidence ≠ absence of dependency). **[UNKNOWN/BLOCKER]**

## 6. Preservation and recovery (assessment)
- **Database:** partial, RLS-limited reads possible for some tables via API with current creds; **not** a full, consistent backup. No `pg_dump`/direct DB/replication access evidenced. **[LIKELY partial export possible; BLOCKER for full DB backup/verification]**
- **Auth (16 users):** 3 user records’ metadata observable via login; **no** admin export/listing of all users; password hashes/secrets not exportable. **[BLOCKER for complete Auth preservation]**
- **Storage:** observed empty; cannot independently prove no hidden objects/usage without broader access. **[UNKNOWN completeness]**
- **Config/roles/grants/extensions/functions/triggers/policies:** not enumerable/exportable with current access. **[BLOCKER]**
- **Full-project recoverability:** **not independently verified and cannot be claimed.** **[BLOCKER]**

## 7. Inaccessible items (documented; not guessed)
- Full enumeration/inspection of **all 93 tables**, true total row counts, hidden/RLS-filtered rows.
- DB schema internals: **FKs, views, functions, triggers, RLS policy definitions, extensions, roles/grants**.
- **13 of 16 Auth users** (and full admin view), credential validity/state for provided admin-labeled account.
- Storage usage metrics, definitive proof of zero objects beyond API observations, dashboard bucket/config.
- Supabase dashboard: backups/PITR/retention, integrations/webhooks, project settings/secrets, consumers.
- Vercel environment bindings and any external app/service dependencies.
- Direct database connection / service-role / management API.

## 8. Consolidated findings (classification)
| Finding | Class |
|---|---|
| Project/URL/credential targeting matches `houmgtsywbxtgsccrkpi`; 3/4 logins succeeded (read probes) | VERIFIED |
| Visible counts: profiles 16, students 10, tga 2, attendance 1, online_tests 10; others probed empty or not accessible/exposed; no Reading tables exposed | VERIFIED |
| RLS in effect (role-dependent visibility/401s) but policies not readable | VERIFIED (effect) / UNKNOWN (defs) |
| 3 Auth users verified (non-sensitive), 1 cred failed, 12 inaccessible; profiles role mix 8/7/1 | VERIFIED / UNKNOWN / BLOCKER |
| Storage buckets/objects empty by API observation (incl. `attachments`); usage unknown | VERIFIED (observed) / UNKNOWN |
| No edge functions found; no repo-bound dependency evidence | VERIFIED (limited) / UNKNOWN |
| External usage/dependencies cannot be ruled out | UNKNOWN / BLOCKER |
| Full-project preservation/recoverability not demonstrable | BLOCKER |
| Data likely test/sandbox, not provably non-real | LIKELY |

## 9. Risks relevant to repurposing
- Repurposing/modification can destroy existing state (profiles/students/assignments/attendance/tests/Auth identities) of unknown value/ownership. **[VERIFIED presence of data]**
- Unknown external dependencies could break if project altered. **[UNKNOWN/BLOCKER]**
- Inability to fully inventory, back up, or restore means changes may be irreversible. **[BLOCKER]**

## 10. Final recommendation
**NOT SAFE TO REPURPOSE** (in current, unverified state).

**Rationale:** full 93-table inventory and schema/security objects uninspectable; 13/16 Auth users and complete preservation (DB/Auth/Storage/config) unverifiable with available access; external dependencies cannot be ruled out. A conditional path to safety would require, at minimum: privileged read-only inventory, verified full preservation/export and restore validation, and owner-confirmed isolation/no dependencies — none satisfied now. Until then, do not modify or repurpose the project.

## 11. Compliance statement
- No database objects/data/schema/permissions/functions/policies/migration history/settings modified. No migrations applied/repaired/reset/tracked. No `db push/reset/restore/seed/deploy`.
- No Auth users created/deleted; no Storage modified. No Vercel/settings/integrations/credentials modified. No secrets/service-role keys/passwords/personal data reported.
- **Observed side effect:** 3 authorized test-account logins for read audit updated `last_sign_in_at` for those accounts (documented above).
