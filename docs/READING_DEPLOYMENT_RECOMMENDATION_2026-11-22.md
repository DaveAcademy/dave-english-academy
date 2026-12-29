# Reading Deployment Recommendation — 2026-11-22

**Recommendation:** Deploy Reading via **Strategy B (one-time manual audited deployment of the 5 hash-verified migrations)**, using the runbook draft (`docs/READING_DEPLOYMENT_RUNBOOK_DRAFT_2026-11-22.md`), with a **fresh export restore point taken immediately before deployment**. Strategy A (A2) remains the permanent workflow repair to be pursued separately under its existing gates — it is not the deployment vehicle.

## The seven questions

**1. Which deployment strategy is safest?**
Strategy B. Evidence: it was rehearsed end-to-end twice (Nov-18-era environment + fresh 2026-11-22 export), with **15 executed failure-injection scenarios** covering every halt/rollback/forward-recovery path; its blast radius is exactly 5 additive, hash-verified migrations; it never touches the CLI pending set. Strategy A fixes the CLI workflow but adds tree-wide coordination risk and unproven parse-fidelity for 262 reconstructed files — wrong tool for this deployment.

**2. Can its failure modes be safely recovered?**
Yes — executed, not assumed. Preflight failure → abort with DB unchanged; mid-transaction failure (SQL error, timeout, backend termination) → automatic full rollback, database immediately usable; partial state possible only outside the transaction rule and was forward-recovered; ledger failure → detect + backfill from the A1 archive + resume; verification failures (policy/RLS) → detected and repaired from migration source. Every halt was safe; no scenario required manual SQL surgery beyond documented procedures (`docs/READING_DEPLOYMENT_FAILURE_REHEARSAL_2026-11-22.md`).

**3. Is there a verified restore point?**
Yes — for the database layer. A fresh export was taken **today** (2026-11-22): schema **byte-identical** to the audited 2026-11-18 baseline (same SHA-256), data current to today, SHA-256 manifest recorded; restoration into an isolated PG17.12 completed in **8 seconds** and was verified (Homework rows/policies/triggers identical; 61 students; 246 public policies) and then used for a full dress rehearsal of the Reading apply. Remaining unrecoverable components (Auth users, Storage bytes, secrets) are unchanged platform gaps documented in the recovery matrix — they do not gate an additive-only Reading deploy, but they define the stop-the-line criteria.

**4. Can we prove that the 20 unrelated migrations will not execute?**
Yes, two independent proofs: (a) Strategy B's channel never reads the CLI pending set — it executes exactly 5 named, hash-gated files, and the runbook forbids `db push`; (b) the read-only `migration list` assertion (25 pending = 5 Reading + 20 unledgered) is run pre-deployment as a tripwire — if the set ever differs, the runbook halts. A scratch A2-candidate additionally demonstrates that only a deliberately reconstructed tree can make the pending set exactly 5 — with today's tree, CLI push is provably dangerous and stays prohibited.

**5. Can Reading be deployed without affecting Homework?**
Yes — proven three independent ways: static (zero protected-system references in the 5 migrations; schema-isolation suite per-table), dynamic (Homework policies/grants/triggers **byte-identical** with and without Reading, in both Nov-21 and Nov-22 rehearsals; row counts 98/2/2095/378 unchanged), and frontend (C2 diff touches no Homework route/component/key; 69/69 tests + build pass).

**6. What exact risks remain?**
- **R1 — No managed backup/PITR**: the export restore point covers the DB layer only; Auth/Storage/secrets remain unrecoverable (platform gaps). Mitigation: fresh export immediately pre-deploy + stop-the-line criteria.
- **R2 — Manual-channel human error**: mitigated by hash gates, per-migration transactions, fingerprint checks, and the 15-scenario rehearsal; not eliminable.
- **R3 — Ledger-recording fidelity**: historical cp437 corruption of ledger text is a known hazard of the recording step; the runbook mandates transport via the Unicode-safe CLI file channel + post-insert fingerprint verification.
- **R4 — Gateway-layer Auth behavior untested for Reading specifically** (DB-side fully tested 76/76); platform infrastructure shared with Homework in production today. Optional closure: disposable Supabase project matrix.
- **R5 — Migration-history debt persists** until A2 lands under its gates (20 applied-unledgered + 1 unrecoverable + 3 markers documented with treatment plans).

**7. What owner actions are still required?**
1. Approve this runbook and the deployment window; lift the deployment gate for Reading **specifically** (the general `db push` prohibition remains).
2. Be available as decision authority during the window (stop-the-line calls).
3. Optionally: authorize a disposable Supabase project for the gateway-layer Auth matrix (closes R4); schedule the A2 program separately; commit the recovery documentation.

## Final verdict

**CONDITIONALLY READY — OWNER ACTION REQUIRED.**

The technical work is complete: safest channel identified and rehearsed, every failure mode executed with recovery evidence, a fresh verified restore point exists, Homework safety is proven three ways, and the 20-migration replay hazard is contained by both proof and procedure. What remains is the owner's go decision on the runbook (R1/R2 mitigations are baked into it; R3/R4/R5 are documented and bounded). **No deployment has been performed.**
