# Staging Access Diagnostic — O9 Live Verification (O19)

**For:** the authorized administrator · **Staging project:** `houmgtsywbxtgsccrkpi` · **Never:** production `usqzcsoolkbuxyiiawmx`

## 1. What exists locally (verified)
| Credential | File | Sufficient for O9 verification? |
|---|---|---|
| GoTrue auth credentials (email/password for 4 test users) | `phase4-test-credentials.local.json` | **No** — authenticates via the API only; cannot run SQL or apply migrations |
| Anon key | `.env.phase4.local` | No — anon role cannot create functions |
| Service-role / DB password / dashboard access | **absent** | — |

**Conclusion:** the missing requirement is Supabase **dashboard or SQL-editor access to the staging project** (Owner or Owner/Admin role). Nothing may be derived from the existing auth credentials — and no attempt will be made.

## 2. What the administrator must be able to do
1. Open the Supabase SQL Editor for project `houmgtsywbxtgsccrkpi`.
2. Run the two migration files and the verification queries (copy-paste).
3. Insert/delete one fixture row (`o9testword`).

## 3. Required operations (exact list)
| # | Operation | File / SQL | Reversible? |
|---|---|---|---|
| 1 | Apply M1 (search RPC v3) | `supabase/migrations/20261125000001_search_dictionary_unified_v3_alternates.sql` | Yes — v2 body in `20261018000014` + `rollback-o9.sql` |
| 2 | Apply M2 (learning RPCs +2 columns) | `supabase/migrations/20261125000002_dictionary_rpc_alternate_columns.sql` | Yes — pre-O9 bodies in `rollback-o9.sql` |
| 3 | Fixture insert/select/delete | `staging-verification-procedure.md` Steps 3–4 | Yes — delete by english='o9testword' |
| 4 | Verification queries | Steps 2, 4, 5 | Read-only |

## 4. Never perform with insufficient permissions
- Partial migration application (M1 without M2 leaves the UI reading a column the RPCs don't return — harmless but incomplete).
- Running the fixtures on **production**.
- Deleting production rows.
- Sharing/pasting service keys into logs or documents.

## 5. Handoff summary for the administrator
1. Open SQL Editor on `houmgtsywbxtgsccrkpi` (dashboard → SQL Editor).
2. Execute, in order: M1 → M2 → `staging-verification-procedure.md` Steps 2–7.
3. Expected results are stated per step; **failure criteria**: any SQL error, a missing `matched_on` column, or the fixture not surfacing via alternate search ⇒ STOP and record the output.
4. Return: copy of the query outputs (Step 4 select results + Step 7 cleanup confirmation) into `o9-acceptance-report.md`.
5. On success: O19 closes, O9 is fully accepted, and the production authorization request (P1/P2) may be presented to the owner.
