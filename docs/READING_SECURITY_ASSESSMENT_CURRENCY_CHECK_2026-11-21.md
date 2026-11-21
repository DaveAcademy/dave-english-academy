# Security Assessment Currency Check — 2026-11-21 (Read-Only)

**Production:** `usqzcsoolkbuxyiiawmx` (Dave English Academy, `ap-south-1`, PostgreSQL 17.6.1.141, linked).
**Purpose:** Verify that the completed READ-ONLY Security & Recoverability Assessment of 2026-11-18 (`docs/READING_SECURITY_RECOVERABILITY_ASSESSMENT_2026-11-18.md`) is still **current** against live production on 2026-11-21, after the laptop restart. This is a delta verification, **not** a repeat of the assessment.
**New evidence (this check, nothing overwritten):** `C:\Users\miste\.local\dave-academy-recovery-2026-11-21\security-assessment-20261121-191343\` (`evidence/`, `sql/`, `logs/`, `prod_drift_diff.py`), SHA-256 manifest at `evidence\SHA256SUMS_currency_check_20261121.txt`.
**Baseline compared against (preserved, untouched):** `C:\Users\miste\.local\dave-academy-recovery-2026-11-18\security-assessment-20261118-204500\evidence\prod_snapshot_bundle.json`.

## Safety (observed)
- Read-only `SELECT` queries only, via `supabase db query --linked -f <file>`; no writes, migrations, `db push`, or config changes. Second project `houmgtsywbxtgsccrkpi` untouched. No Vercel changes. No secret values retrieved, displayed, or stored.

## Method
- Re-ran the **identical** snapshot SQL used on 2026-11-18 (`sql/currency_snapshot_prod.sql`, copy of the Nov-18 `security_snapshot_prod.sql`) for exact comparability, plus an additive counts query (`sql/currency_extra_counts.sql`) and a vault-state probe.
- Field-level structural diff (`prod_drift_diff.py` → `evidence/prod_drift_nov18_vs_nov21.json`) of every section: schemas, roles (attributes), role memberships, extensions, **all 250 policies** (name/table/command/roles/USING/WITH CHECK), table RLS/FORCE/owner, table grants, routine grants, schema grants, default privileges, function security, object owners, publications, publication tables.

## Result: production vs 2026-11-18 assessment

| Section | Nov-18 | Nov-21 | Drift |
|---|---:|---:|---|
| RLS policies (all schemas) | 250 | 250 | **0 differences** (0 added/removed/changed, incl. `qual`/`with_check`) |
| RLS policies (`public`) | 246 | 246 | 0 |
| Public tables (RLS/FORCE) | 91 | 91 | 0 |
| Public functions | 278 | 278 | 0 |
| SECURITY DEFINER (`public`) | 192 | 192 | 0 |
| Function security (non-system) | 386 | 386 | 0 |
| Roles | 31 | 31 | 0 security-relevant (see note 1) |
| Role memberships | 22 | 22 | 0 |
| Extensions | 6 | 6 | 0 |
| Publications | 2 | 2 | 0 (partition membership rotated, note 2) |
| Storage buckets / objects | 3 / 254 | 3 / 254 | 0 |
| Auth users / identities / sessions | 57 / 57 / 76 | 57 / 57 / 76 | 0 |
| Auth refresh tokens | 1,288 | 1,305 | +17 (normal live session churn; note 3) |

**Note 1 — roles:** the only raw difference is presence/formatting of the `oid` catalog column in the diff source; all security attributes (superuser/inherit/login/replication/bypassrls/createrole/createdb/connlimit) are byte-identical for all 31 roles.
**Note 2 — realtime partition rotation (platform-managed, not app drift):** daily partitions `realtime.messages_2026_11_15/16/17` aged out; `messages_2026_11_22/23/24` created. This accounts for **all** observed deltas: 3 `table_rls` rows, 21 `table_grants` rows (7 privileges × 3 partitions), 9 `object_owners` rows, 3 `publication_tables` rows — each a −3/+3 like-for-like rotation owned by `supabase_realtime_admin`. **Zero impact on public schema, policies, grants, or app security surfaces.**
**Note 3 — auth.refresh_tokens:** +17 rows is ordinary refresh-token issuance since Nov-18 (sessions constant at 76). No security-relevant change.
**Vault clarification:** `vault.secrets`/`vault.decrypted_secrets` return 0 rows to this role (decrypt-gated; 4 relations exist in schema). The Nov-18 "23 secret names" were **platform Edge Function secrets (Management API inventory, names only)**, not DB vault rows — consistent with prior evidence; no values touched either day.

## Conclusions
1. **The 2026-11-18 assessment remains current as of 2026-11-21.** All headline numbers it published (246/246 public policies matched vs compat restore, 91/91 RLS/FORCE, grants/roles/SECDEF inventory, dependency scan 63 `auth.uid()` + 4 `auth.role()`, recovery-scope matrix) still describe production exactly.
2. The compatibility-restore comparison (Nov-18 catalog evidence) does **not** need to be re-run: its prod side is unchanged. The compat restore was therefore **not** re-executed (see `..\restore-verify-20261121-191343-compat\NOT_RE_RUN_NOTE.txt`).
3. **Restart impact on evidence:** none material. The disposable compat PG cluster data dir (was in `%TEMP%`) was cleaned by the OS, but its full catalog snapshot had been preserved in the Nov-18 evidence dirs before shutdown; all Nov-18 conclusions stand. CLI link, exports, and checksums verified intact.

## Limitations
- Currency check verifies **catalog definitions only**. It does not test runtime RLS behavior, Auth/JWT semantics, Storage, or Vault (unchanged limitation; NULL-stub caveat from Nov-18 §5 still applies).
- Diff scope is the snapshot SQL's section set; object-level DDL text outside these sections (e.g., individual index definitions) was not re-hashed against live prod.

## Verdict
- **Security assessment status:** **CURRENT (verified 2026-11-21)** — no production security-catalog drift since 2026-11-18; only platform-managed realtime partition rotation and routine session churn.
- **Reading deployment:** **NO-GO (unchanged)** — migration-history parity (68 unresolved mappings), Auth/JWT validation, recovery gates (owner actions 1–4), and explicit approval remain outstanding.
- **Preservation warning (flagged, not acted on):** all recovery docs, Reading implementation, and this evidence trail remain **uncommitted** in git on `release/dashboard-redesign`; the repo carries modified `src/` files from the dashboard redesign. Committing docs/evidence under a separate commit is recommended at the owner's discretion.
