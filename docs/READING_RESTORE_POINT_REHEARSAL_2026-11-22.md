# Restore-Point Rehearsal — 2026-11-22

**Purpose:** establish a **verified restore point** for the eventual Reading deployment without purchases or plan changes. Evidence: `C:\Users\miste\.local\dave-academy-recovery-2026-11-22\fresh-export\` (SHA-256 manifest included) and `rehearsal\` (restore + apply timings).

## Path 1 — Fresh export capability (now PROVEN, one blocker removed)

Earlier sessions recorded that `supabase db dump` required Docker and Docker was down. This session:

1. **Docker Desktop started successfully** (local tooling only; no purchases). Docker client 29.9.3, server 29.9.3.
2. **Fresh production export completed** (read-only):
   - `prod_fresh_schema_20261122.sql` — 768,647 B — **byte-identical to the 2026-11-18 verified schema dump** (same SHA-256 `077daf9416b581bcdfc8b72a45a78b14aeb987470edf9cf48e51262da682d351`) → production schema unchanged over 4 days, proven at byte level.
   - `prod_fresh_data_20261122.sql` — 18,081,216 B (Nov-18: 17,937,124 B — live data drift captured).
   - `prod_fresh_roles_20261122.sql` — 358 B, **hash identical to Nov-18's roles dump** (`4350a72b…`) — confirming the known CLI roles-dump limitation is unchanged (4 `ALTER ROLE` statements only).
3. `GET /v1/projects/{ref}/database/backups` re-verified: `backups: []`, `pitr_enabled: false` — **still no managed restore point**; the export below is the only restore asset (as before).

**Export coverage vs gaps (unchanged from the recovery-readiness matrix):**

| Component | In fresh export? | Notes |
|---|---|---|
| Public schema (incl. all RLS/policies/functions) | **Yes** | Byte-stable |
| Public data (77 tables) | **Yes** | Point-in-time: 2026-11-22 |
| Auth users/identities/sessions | **No** | Managed schema excluded by CLI (platform limitation) |
| Storage buckets/objects/bytes | **No** | Metadata only; bytes require Storage API export (not performed) |
| Roles (full) | **No** | CLI roles dump limited (4 ALTER ROLE); full role inventory exists as read-only catalog evidence |
| Vault/secrets, Edge Function secrets, dashboard config | **No** | Values are owner-held by design |
| Edge Functions source | In repo | Not in DB export (not needed for DB restore) |

## Path 2 — Isolated restoration rehearsal (executed on the FRESH export)

**Executed 2026-11-22** in the disposable WSL PG17.12 cluster (`reading_restore_fresh`):

1. Restored stubs (functional auth) + **fresh schema** + **fresh data**.
   - **Restore time: 8 seconds** for schema+data (18 MB dump) on this machine (compact evidence of operational feasibility, not a production-RTO claim).
   - Errors: stubs 0, schema **1** (`supabase_vault` unavailable locally — expected), data **9** (the known managed Auth/Storage targets — expected).
2. Post-restore verification (`fresh_restore_baseline.txt`): `homework 98 / homework_status 2 / homework_questions 2095 / homework_stages 378` rows, **35 Homework policies**, **61 students**, 57 profiles, **246 public RLS policies** — all consistent with production state.
3. **Full Strategy-B dress rehearsal on the fresh restore**: 5/5 hash preflight → 5 migrations applied transactionally → ledger replica recorded (5 rows) → verification PASS (5 tables, 11 Reading policies, 14 functions, 60 exercises, 580 questions, 360 vocab).
4. **Homework after Reading apply (fresh restore)**: `98 / 2 / 2095 / 378 + 35 policies + 1 trigger` — **identical to pre-apply**.
5. Missing components in the restored system (honestly stated): Auth login cannot work (no auth data — stub users only), Storage bytes absent, secrets absent. The restored system is **operational at the database layer** (schema, data, RLS, RPCs — proven by the 76-case security matrix pattern and the runtime smoke), **not** a full-application replica.

## Conclusion

- A **verified, fresh (2026-11-22), checksummed restore point now exists** for the PostgreSQL layer: schema byte-identical to the audited baseline, data current to today, restoration rehearsed end-to-end in 8 seconds + verified.
- **This satisfies the "pre-deployment restore point" requirement for the database layer.** Auth/Storage/secrets remain unrecoverable (owner-gated, per `docs/READING_FULL_SUPABASE_RECOVERY_READINESS_2026-11-21.md`) — unchanged limitation, acceptable for a Reading deploy whose blast radius is additive-only, provided the runbook's stop-the-line criteria are honored.
- For the production runbook, repeat this exact export **immediately before deployment** (it is a 2-command, minutes-long operation now that Docker is proven working).
