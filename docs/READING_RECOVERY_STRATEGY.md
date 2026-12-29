# Reading Recovery Strategy (Prod `usqzcsoolkbuxyiiawmx`)
**Status: NO-GO (blocker).** No prod/2nd-project/Vercel/SQL/tracking changes made. Scope: recovery/restoration required if a Reading deployment (`20261126000*`) fails. DB dump â‰  full-project backup.

## 1) Component recovery matrix (evidence-based classification)
| Component | Exportable (evidence/typical) | Restorable (typical) | Actually restored & verified | Impossible to verify with current access |
|---|---|---|---|---|
| **Postgres DB** (public schema, data, functions/triggers/policies, `reading_*` targets; `supabase_migrations.schema_migrations`) | Yes: SQL dump/schema+data exports possible with sufficient DB creds; prod catalog/schema evidence exists (`%TEMP%\opencode\prod-catalog.json`, `prod-funcdefs.json`) | Yes to a compatible Postgres/Supabase DB if full, consistent backup/restore executed; point-in-time depends on platform | **No** (no rehearsal executed/observed) | Retention, PITR windows, backup completeness/integrity, RLS/runtime parity on restore target |
| **Supabase Auth** (`auth` users, identities, sessions/refresh state, providers/config, GoTrue settings) | Partial: user/identity data may be exportable via admin/API/DB where permitted; config not fully captured in repo dumps | Platform-managed; full fidelity restore typically requires Supabase project restore/support tooling (not plain SQL dump) | **No** | Current Auth export completeness, config/secrets, ability to restore to same/new project without loss |
| **Storage** (buckets, policies/metadata, object files e.g. homework/media) | Partial: bucket/object lists & metadata exportable; object bytes exportable only with storage access/credentials and per-bucket download | Metadata restorable via DB/config; object bytes require separate re-upload to matching buckets/paths/permissions | **No** | Actual bucket inventory, object sizes/counts, download credentials, restore fidelity/ACLs |
| **DB roles/grants/extensions** (`public` + managed schemas) | Partial: grants/extensions visible in catalog; full managed-role secrets not fully exportable | Partially via SQL; Supabase-managed roles/extensions may differ by project/platform | **No** | Managed/internal roles, extension parity on target, privilege side-effects |
| **Project settings/secrets/env/external deps** (API keys, JWT config, Vercel env, app integrations) | Partial in-repo/app knowledge only; secrets not verifiable/exported here | Manual reconfiguration on target; secrets must be re-issued/secured | **No** | Current secret values/rotation state, all external dependencies, Vercel/prod env parity |
| **Backup retention & recovery points** | N/A (platform state) | N/A | **No** | Plan tier, retention, PITR availability/window, existing snapshots for `usqzcsoolkbuxyiiawmx` (dashboard/support access required) |

## 2) What is required to recover from a failed Reading deployment
**Minimum credible recovery proof (pre-deploy):** a completed, documented rehearsal on an **isolated, disposable, production-equivalent** target showing:
1. Restore **DB** to a known-good point/state (schema, data, functions/policies/grants/extensions, migration ledger as applicable) and verify app-critical queries/RLS behavior.
2. Restore/validate **Auth** continuity (users/identities can authenticate; IDs/links consistent with app data) â€” or a verified procedure with evidence.
3. Restore/validate **Storage** (buckets, metadata, and object bytes/paths) â€” or verified procedure/evidence.
4. Reconcile **roles/secrets/config/env/external deps** to a working state; confirm `usqzcsoolkbuxyiiawmx`/Vercel config unchanged unless separately approved.
5. Demonstrate rollback trigger, timings, and sign-off (RTO/RPO understood from platform limits).

**Failure-specific (Reading additive set):** worst case without restore = partial `reading_*` objects/data/ledger drift; no down-migrations. Rehearsal must prove ability to return prod to pre-attempt state.

## 3) Practical restoration rehearsal plan (non-destructive; not executed)
| Step | Action | Evidence to capture | Owner action/access needed |
|---|---|---|---|
| R1 | Confirm plan/retention/PITR/snapshots for prod and 2nd project in Supabase dashboard/support | Screenshot/export of backup settings, available recovery points, retention | **Owner:** dashboard/org access or support confirmation |
| R2 | Obtain isolated restore target (no paid purchase): evaluate (a) Supabase-provided restore/clone/PITR to disposable target if available under plan, (b) local/self-hosted Supabase stack for **DB-only** functional check (not full Auth/Storage parity), (c) 2nd project `houmgtsywbxtgsccrkpi` only if owner explicitly approves and accepts modification risk â€” **currently not usable without modification approval** | Target ID, parity notes, written approval if reusing existing project | **Owner:** decide/authorize target; provide access; confirm no-purchase constraint satisfied |
| R3 | Export/obtain restorable artifacts: DB backup/PITR restore point; Auth user/identity export (admin/API) + config inventory; Storage bucket/object inventory + object download; roles/grants/extensions snapshot; secrets/config checklist | Checksums/counts, manifests, timestamps, tool/commands used (read-only) | **Owner:** privileged project/admin/DB/storage credentials; Supabase support if platform restore required |
| R4 | Perform restore rehearsal on isolated target (DB + Auth procedure + Storage bytes/metadata as feasible) | Step log, row/object counts, auth login test evidence, RLS smoke, error log | **Owner:** target credentials; operator time/window |
| R5 | Validate rollback readiness for Reading: pre/post object counts, ability to revert to baseline | Signed checklist, timings, gaps | **Owner:** review/sign-off |

## 4) Missing resources / permissions (exact)
- Supabase org/project **dashboard or support access** for `usqzcsoolkbuxyiiawmx` (and 2nd project): plan, backup retention, PITR/snapshot availability.
- **Isolated restore target** (disposable, compatible) + permission to create/restore without purchasing; or explicit written approval to use/modify `houmgtsywbxtgsccrkpi` (not assumed).
- **Privileged credentials:** DB (read/restore-capable as needed for target), Auth admin API, Storage access/keys, ability to view project settings/secrets inventory (values handled securely).
- **Operator/owner availability** for rehearsal window and go/no-go sign-off.
- Confirmation of **all external dependencies** (Vercel env, keys, webhooks/integrations) and authority to validate parity.

## 5) Recovery checklist (current state)
- [ ] R1 Backup/retention/PITR/snapshot evidence for `usqzcsoolkbuxyiiawmx` (and 2nd project) â€” **missing** (owner dashboard/support access)
- [ ] R2 Isolated restore target confirmed (no purchase) + access/approvals â€” **missing**
- [ ] R3 DB/Auth/Storage/roles/config artifacts exported with manifests/checksums â€” **not done**
- [ ] R4 Restore rehearsal executed on isolated target (DB+Auth+Storage+config parity) â€” **not done**
- [ ] R5 Rollback readiness proven (trigger/timings/sign-off) â€” **not done**
- [x] Component matrix & required recovery scope documented (this doc)

## 6) Conclusion
- **Exportable now (partial, evidence):** schema/catalog snapshots and migration artifacts in repo/temp; DB/Auth/Storage exports not executed/verified here.
- **Restorable now:** **unproven** (no target, no rehearsal).
- **Verified:** none for full-project recovery.
- **Verdict:** Recovery blocker **unresolved**. No deployment recommendation until R1â€“R5 produce independently verified evidence.

## 7) Security & recoverability addendum (2026-11-18, read-only)
- **New evidence (preserved):** `docs/READING_SECURITY_RECOVERABILITY_ASSESSMENT_2026-11-18.md` and artifacts `C:\Users\miste\.local\dave-academy-recovery-2026-11-18\security-assessment-20261118-204500\{evidence,sql,logs}\` (prod read-only policy/RLS/grants/roles/memberships/ownership/SECDEF inventory; compat catalog snapshot); prior exports and restores (`exports-secure`, `restore-verify-20261118-185230`, `restore-verify-20261118-compat-20261118-195948`) unchanged.
- **R1/R4 (included public DB scope):** 246/246 public RLS policy definitions and 91/91 public RLS+FORCE settings match prod vs compat catalog; CLI-scoped public schema/data structurally recoverable in isolated PG17 with documented stubs. 4 managed `storage.objects` policies and managed auth/storage/vault/runtime components remain outside this proof.
- **Policy dependencies:** 63 policies use `auth.uid()`, 4 use `auth.role()`; none use `auth.jwt()`/JWT-claim settings/`auth.users` refs/storage refs in expressions. **Functional RLS equivalence NOT proven** (NULL auth stubs, placeholder roles/memberships; real authenticated-user/Storage/SECDEF runtime tests still required in Supabase-equivalent environment).
- **R2/R3/R5 and managed recovery:** still unproven (Auth config/data/runtime, Storage bytes, Vault/secrets, full roles/`rolconfig`/memberships/passwords, project settings/secrets/Vercel env, PITR/backups/listed restore points). CLI roles dump is limited (4 `ALTER ROLE` timeout statements); schema dump preserves included definitions/grants/privileges but not full Supabase project state.
- **Verdict:** recovery blocker remains unresolved for full Supabase recovery; **Reading deployment remains NO-GO** until migration-history, Auth/JWT, recovery, and approval gates are satisfied with evidence.

## 8) Currency re-verification (2026-11-21, read-only, post-restart)
- **New evidence (preserved):** `docs/READING_SECURITY_ASSESSMENT_CURRENCY_CHECK_2026-11-21.md` and artifacts `C:\Users\miste\.local\dave-academy-recovery-2026-11-21\security-assessment-20261121-191343\{evidence,sql,logs}`; baseline bundle from 2026-11-18 untouched.
- **Result:** production security catalog unchanged since the 2026-11-18 assessment (250/250 policies, 91/91 RLS/FORCE, roles/memberships/grants/SECDEF identical); only realtime partition rotation and refresh-token session churn. The 2026-11-18 assessment remains current; compat restore not re-run.
- **Verdict:** unchanged — recovery blocker unresolved; **Reading deployment NO-GO** pending migration-history, Auth/JWT, recovery, and approval gates.
