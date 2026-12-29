# Reading Second Project — Preservation Plan (Read-Only Assessment)
**Date:** 2026-11-18  
**Project:** `dave-english-academy-homework-test` (`houmgtsywbxtgsccrkpi`)  
**Purpose:** determine what can be exported/backed up **without modifying the project**, assess restorability, and identify gaps. **No exports/backups performed; no project modified.**  
**Companion:** `docs/READING_SECOND_PROJECT_COMPLETE_AUDIT.md` (evidence, classifications).

## 1. Boundary and claim
- **Do not claim full-project recoverability unless independently verified.** **[BLOCKER — current state]**
- Current access (anon key + 3 RLS-limited user sessions; no service-role, no direct DB, no dashboard/management) is **insufficient** for complete preservation or verified restore of DB+Auth+Storage+config. **[VERIFIED limitation]**

## 2. Preservation feasibility by component

| Component | What can be preserved with **current access** (read-only, no modification) | What requires additional access/conditions | Restorable? | Status |
|---|---|---|---|---|
| **Database schema** (tables/columns/FKs/views/functions/triggers/policies/extensions/roles/grants) | **None complete.** OpenAPI/catalog not accessible; only indirect inference from limited API behavior. | Privileged DB access (e.g. `pg_dump --schema-only`/SQL), dashboard schema export, or management API; full visibility into all 93 tables and non-public objects. | Partial only with proper exports; managed/system objects may not round-trip cleanly. | **BLOCKER** |
| **Database data** | **Partial/theoretical:** RLS-visible rows for probed tables could be read and exported via API (not done; PII must be handled). Not complete across all tables/rows; some tables 401/404/hidden. | Privileged read/`pg_dump` for full consistent export; inventory of all 93 tables; handling of large data/constraints. | Restorable to compatible target **if** complete consistent export obtained and verified — **not done/verified**. | **BLOCKER** (for complete) |
| **Auth users (all 16)** | **Metadata for 3 verified users only** (ids, timestamps, confirmation/provider/metadata-keys as returned) — not a backup. Admin list unavailable. | Service-role/admin Auth API or dashboard export for all users, identities, factors; secure handling. Password hashes/credential secrets generally not portable/exportable. | Full-fidelity restore (including credentials/sessions/identities) **uncertain** without platform-supported tooling; typically cannot be guaranteed from client-side data. | **BLOCKER** |
| **Storage** (buckets, objects, usage, policies) | API-observed: 0 buckets/0 objects in probed names (`attachments` incl.). No bytes to copy observed. | Dashboard/admin/storage credentials; confirm true emptiness and policies; object download if any exist. | If truly empty, restore trivial; otherwise requires byte/object export + metadata/policy recreation. **Completeness unverified.** | **UNKNOWN** (completeness) |
| **Edge Functions / webhooks / integrations** | None found via public functions probe. | Dashboard/management access to list functions, secrets, hooks, integrations. | Redeployable only with source/config/secrets — not available. | **BLOCKER/UNKNOWN** |
| **Project settings/config/secrets** | Not readable. | Owner dashboard access; secure inventory (no secret exfiltration in reports). | Manual reconfiguration; secrets may require rotation. | **BLOCKER** |
| **Migration/ledger history** | Not retrievable (no schema_migrations exposure, no privileged access). | DB/dashboard/CLI read access. | Must match target needs; unverified. | **BLOCKER** |

## 3. What is (and is not) demonstrably preservable now
| Item | Classification |
|---|---|
| Full database (all 93 tables, schema+data, constraints, routines, policies) | **NOT preservable/verifiable now** — **BLOCKER** |
| Complete Auth set (all 16 users) with restorable fidelity | **NOT preservable now** — **BLOCKER** |
| Storage complete state and usage | **NOT independently verifiable** (observed empty) — **UNKNOWN** |
| Full project configuration/integrations | **NOT preservable now** — **BLOCKER** |
| Partial, RLS-scoped data snapshots for some tables (if carefully exported without PII leakage) | **LIKELY possible** with current access but **not performed, not complete, not verified restorable** |

## 4. Proposed preservation steps (NOT executed; require owner access/approval)
> Execute only after explicit owner approval, in a controlled environment, without modifying the source project. Treat outputs as sensitive.

1. **Inventory & access (prereq):** owner confirms dashboard/service-role/direct-DB read access; record project settings, plan, backups/PITR/retention. **[required]**
2. **Full DB export:** consistent schema+data export covering all schemas/objects (including all 93 tables, functions, triggers, policies, extensions, grants as feasible); capture checksums and object counts. **[required]**
3. **Migration history:** export `supabase_migrations.schema_migrations` (or equivalent) and compare to repo artifacts. **[required]**
4. **Auth export:** admin export/listing of all 16 users, identities, factors, metadata (no secrets reported); document non-portable elements. **[required]**
5. **Storage export:** enumerate all buckets/policies; download all objects (if any) with path/metadata manifests and checksums; record usage. **[required]**
6. **Config/integrations:** inventory functions, webhooks, auth providers/settings, API keys rotation state (values not stored in docs), external dependencies. **[required]**
7. **Verification:** reconcile counts/manifests; perform **independent restore rehearsal** to isolated target and validate integrity/function — required before any recoverability claim. **[required]**

## 5. Anything that cannot currently be backed up or restored (with available access)
- **BLOCKER:** complete schema/DDL for all 93 tables and DB objects (FKs, views, functions, triggers, RLS policies, extensions, roles/grants).
- **BLOCKER:** complete, consistent data backup across all tables/hidden rows.
- **BLOCKER:** complete Auth user export (all 16) and restorable Auth state/fidelity.
- **BLOCKER:** project configuration, integrations, functions/webhooks, secrets-inventory-as-restorable-state.
- **UNKNOWN:** definitive Storage completeness/usage proof and migration ledger snapshot.
- **Conclusion:** a verified full-project backup/restore path **does not exist today** with available access.

## 6. Risk notes
- Partial exports can mislead (missing hidden tables/rows/policies/Auth). 
- Auth/managed-project elements may not be restorable from exports alone.
- Any future use as restoration target without verified preservation risks irreversible loss.

## 7. Recommendation
**Do not repurpose or modify** `houmgtsywbxtgsccrkpi` until steps §4.1–§4.7 are completed and independently verified with explicit owner approval. In absence of required access, preservation remains **incomplete and unverified**.
