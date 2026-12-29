# Reading Production Deployment — Owner Approval Record — 2026-11-22

**Purpose:** single decision document for the owner. Technical readiness is established (`docs/READING_FINAL_DEPLOYMENT_AUTHORIZATION_AUDIT_2026-11-22.md`: **READY FOR OWNER DEPLOYMENT APPROVAL**). **Nothing in this document authorizes deployment, and no risk below is pre-accepted.** Each decision requires the owner's separate, explicit mark.

**Production project (approved target):** `usqzcsoolkbuxyiiawmx` (DaveAcademy's Project, ap-south-1).
**Forbidden targets/actions:** second project `houmgtsywbxtgsccrkpi`; Vercel; CLI `db push --linked`; any migration outside the five listed below.

---

## Part 1 — Residual-risk acceptances (independent decisions; acceptance does NOT authorize execution)

### Decision A — Risk R1: Incomplete platform recovery
- **Fact:** the verified restore point (2026-11-22 fresh export) covers the **PostgreSQL layer only** (schema byte-identical to the audited baseline; data current to 2026-11-22; restore rehearsed in 8 seconds and verified). **No managed backups exist** (`backups: []`, PITR off — API-verified). **Auth users/identities, Storage object bytes, secrets, and dashboard configuration are NOT covered** by any restorable artifact; full-platform recovery is unproven.
- **Consequence if a non-DB failure occurred around deployment:** Auth/Storage/secrets would need owner-held credentials and manual re-provisioning; they cannot be restored from the export.
- **Mitigation in place:** mandatory fresh export immediately pre-deploy; stop-the-line criteria; Reading is additive-only (rollback = drop Reading objects; no cross-module writes).

**Owner acknowledgment — R1 (write one):**
- [ ] **ACCEPTED** — I understand the restore point covers the database layer only; Auth/Storage/secrets are not restorable from current artifacts.
- [ ] **NOT ACCEPTED** — deployment is blocked until platform-recovery gaps are closed (e.g. authorized Auth/Storage exports or a plan change, which is a separate purchase decision).

**Assistant recommendation for R1: ACCEPT.** Reading is additive-only with a rehearsed rollback; the DB-layer restore point is fresh and verified; the uncovered components (Auth/Storage/secrets) are unchanged platform gaps that exist independently of this deployment and are not worsened by it. The alternative (closing the gaps first) requires sensitive exports and weeks of work unrelated to Reading safety. **Status: PENDING — owner must mark.**

### Decision B — Risk R4: Gateway-level JWT verification untested for Reading
- **Fact:** **76/76 database-side authorization checks passed** with real claims semantics (cross-student isolation, answer-key secrecy, no grading oracle, staff scoping, anon/ghost/inactive denials). **Gateway-level JWT verification (signature/expiry/issuer, real GoTrue issuance) for Reading specifically is untested.**
- **Consequence:** a gateway defect would affect the entire application identically (Homework authenticates through the same gateway in production today); Reading adds no new gateway surface. DB-side policy behavior is fully verified.
- **Mitigation in place:** runbook post-deploy smoke with real accounts (student + staff); optional closure: run the same 76-case matrix against a disposable Supabase project (no cost) before the window.

**Owner acknowledgment — R4 (write one):**
- [ ] **ACCEPTED** — I accept gateway-level verification as shared platform infrastructure, relying on post-deploy smoke tests.
- [ ] **CLOSE THE GAP FIRST** — authorize a disposable Supabase project rehearsal before deployment (no purchase required).
- [ ] **NOT ACCEPTED** — deployment is blocked.

**Assistant recommendation for R4: ACCEPT.** The gateway verifies tokens identically for every module — Homework already runs behind it in production with real students. Reading introduces no new gateway surface; its DB-side authorization is fully verified (76/76), and the runbook's post-deploy smoke exercises real authenticated accounts. The disposable-project closure remains available but adds coordination without materially reducing risk. **Status: PENDING — owner must mark.**

---

## Part 2 — Deployment authorization checklist (each item a SEPARATE decision)

| # | Decision | Content the owner is approving | Owner mark |
|---|---|---|---|
| D1 | **Strategy B approval** | One-time manual audited deployment of exactly the five migrations below; CLI `db push` remains prohibited | ☐ |
| D2 | **The five migration files** (exact filenames, frozen) | `20261126000000_reading_foundation.sql`; `20261126000100_reading_rpcs.sql`; `20261126000200_reading_seed_a1.sql`; `20261126000210_reading_seed_a2.sql`; `20261126000220_reading_seed_b1.sql` | ☐ |
| D3 | **The five approved SHA-256 hashes** | `d886dda2bb5d25c8d94f7edaf722443012ba974d40b074dbc0010dd2c6e3f2a1`; `1750a6ebf5e412d5cbacac324084328a8a0d2da4efad7e2116ac0d26f7a746b9`; `3b4ca5bbe1e5d312d59d32baeaa6f192bbc7eb3e9479c01398eab16e5664642c`; `9fd9a7f448f39314f218670cdec4e1b18c9cf17bebe739810f6c4d022deb6316`; `f4bbee925f0231e3bde109fa4ea69a639abcfe140d8af79b2c31fa8fd5479679` | ☐ |
| D4 | **Production project reference** | `usqzcsoolkbuxyiiawmx` only | ☐ |
| D5 | **Runbook approval** | `docs/READING_DEPLOYMENT_RUNBOOK_DRAFT_2026-11-22.md` (with 2026-11-22 audit corrections + identity-verification step) | ☐ |
| D6 | **Restore-point location accepted** | `C:\Users\miste\.local\dave-academy-recovery-2026-11-22\fresh-export\` (corrected 3-file manifest); a **fresh** export will be taken again immediately pre-deploy per runbook §1.2 | ☐ |
| D7 | **Deployment window** | **PROPOSED: Sunday 2026-11-22, 22:00–23:00 Asia/Tashkent (UTC+5)** — outside academy class hours; the owner may substitute any time. Vercel app deploy follows after DB verification, within the same window if all checks pass | ☐ accept proposal / ☐ substitute: __________ |
| D8 | **Stop-the-line authority** | **PROPOSED: the owner holds stop-the-line authority; additionally, ANY preflight or verification FAIL automatically halts execution without requiring a decision** (runbook halt conditions are pre-defined and binding on the operator) | ☐ |
| D9 | **R1 acceptance** | Part 1, Decision A | ☐ |
| D10 | **R4 acceptance** | Part 1, Decision B | ☐ |
| D11 | **Explicit production SQL execution authorization** | Authorizes exactly: applying the five §D2 files in order via the runbook's transaction-wrapped `supabase db query --linked` channel, plus the runbook's read-only verification queries and the five ledger-record INSERTs. **Nothing else.** This authorization does NOT extend to destructive (drop-)rollback, which requires a fresh verified export and explicit owner acceptance of Reading-data loss at that moment. | ☐ |
| D12 | **Vercel application deployment authorization** (separate from D11) | Authorizes one production deploy of commit `38f79aa` to Vercel project `dave-english-academy` via `vercel --prod` after database verification passes. **The deploy is not Reading-only**: it ships every commit since the last production deployment (including the placement gv-60 monthly-cap work). Post-deploy verification covers Reading, placement, and Homework. Rollback: Vercel instant rollback to the previous deployment (no DB rollback involved). **D12 does not authorize D11, and D11 does not authorize D12.** | ☐ |

**Rule:** D1–D8 and D11 are all required for the database phase; **D12 is required separately** for the application phase (Reading becomes student-visible only after D12). D9/D10 (risk acceptances) are required in addition to — never instead of — D11. D9/D10 (risk acceptances) are required **in addition to** — never instead of — D11. Approving the runbook (D5) does **not** authorize execution; accepting risks (D9/D10) does **not** authorize execution. Only the explicit execution authorization (D11), after all other boxes, permits production SQL.

**Operator (executes the runbook):** **OpenCode running in the owner's authorized local environment, executing the approved runbook exactly — no improvisation and no unapproved SQL.** OpenCode must stop if any preflight check fails or any unexpected result occurs. The owner retains stop-the-line authority, risk-acceptance authority, and deployment authorization.
**Decision authority (stop-the-line):** **the owner.**

---

## Part 3 — Verification status of each decision item (pre-filled by the assistant; owner marks remain)

| # | Item | Technical content | Assistant verification | Owner action |
|---|---|---|---|---|
| D1 | Strategy B | Manual audited channel; CLI push prohibited | **VERIFIED** (rehearsed twice; 15 failure scenarios) | ☐ mark |
| D2 | Five filenames | Listed above; frozen at commit `38f79aa` | **VERIFIED** (5/5 present, unmodified) | ☐ mark |
| D3 | Five hashes | Listed above | **VERIFIED** (recomputed 2026-11-22, 5/5 match) | ☐ mark |
| D4 | Project ref | `usqzcsoolkbuxyiiawmx` | **VERIFIED** (ledger/prod probes read from it) | ☐ mark |
| D5 | Runbook | `READING_DEPLOYMENT_RUNBOOK_DRAFT_2026-11-22.md` + audit corrections | **VERIFIED** (13/13 procedures; channel semantics probed) | ☐ mark |
| D6 | Restore point | `…recovery-2026-11-22\fresh-export\` (corrected manifest) | **VERIFIED** (3/3 hashes; schema byte-identical to baseline) | ☐ mark |
| D7 | Window | PROPOSED above | Proposed only | ☐ accept/adjust |
| D8 | Stop-the-line | PROPOSED above | Proposed only | ☐ mark |
| D9 | R1 | Recommendation: ACCEPT | Explanation complete | ☐ ACCEPT/NOT ACCEPTED |
| D10 | R4 | Recommendation: ACCEPT | Explanation complete | ☐ ACCEPT/CLOSE FIRST/NOT ACCEPTED |
| D11 | Execution authorization | Scope precisely bounded | Prepared; **cannot be pre-marked** | ☐ explicit mark required |
| D12 | Vercel app deploy | Not Reading-only (ships all commits since last prod deploy) | Prepared; **cannot be pre-marked** | ☐ explicit mark required |

**Evidence manifest:** `C:\Users\miste\.local\dave-academy-recovery-2026-11-22\owner-approval-package\SHA256SUMS_package.txt` (includes this document, the runbook, audit report, migration hashes, pending-set verification, restore-point manifest, preflight checklist, and the five validated ledger-record SQL files).

---

## Part 4 — Final approval summary (for the owner)

- **Verified and ready:** five hash-frozen additive migrations; audited transactional runbook; fresh verified restore point; replay protection proven; Homework isolation proven; 69/69 tests + build pass; 76/76 DB-side security checks.
- **Your decisions:** tick D1–D8 (technical content pre-verified by the assistant), tick D9 + D10 (risk acceptances; assistant recommends ACCEPT for both), then tick **D11 — the explicit production execution authorization**.
- **If any preflight check fails:** execution halts automatically before any SQL; the database is untouched (proven by rehearsal); the failure is investigated before any retry.
- **If something fails mid-deployment:** each migration is atomic — failures roll back that migration completely; ledger-behind states are forward-recovered from the verified archive; Homework differences stop the line; the pre-deploy export is the restore point of last resort. Destructive (drop-)rollback destroys student Reading data and is never automatic (full analysis: `docs/READING_FINAL_ROLLBACK_AND_TRANSACTION_ANALYSIS_2026-11-22.md`).

---

## Document integrity note (2026-11-22)

This document was reconstructed in full on 2026-11-22 after the final consistency review discovered encoding corruption (a PowerShell ANSI-read edit had double-encoded non-ASCII characters). The reconstruction restored the exact approved content plus all corrections; hashes of the corrected version are recorded in the refreshed owner-approval-package manifest. All other package documents were verified clean.
