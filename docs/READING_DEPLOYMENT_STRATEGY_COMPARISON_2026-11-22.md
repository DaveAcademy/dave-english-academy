# Reading Deployment Strategy Comparison — 2026-11-22

**Scope:** evidence-based comparison of the two deployment channels for the 5 frozen Reading migrations. **No production change was made; `db push --linked` was not run.** All Strategy-A work in this document was executed on a **scratch copy** (`%TEMP%\a2-candidate-scratch-20261122\`); the repo's active `supabase/migrations/` was not modified. Evidence: `C:\Users\miste\.local\dave-academy-recovery-2026-11-22\` (a2-scratch, rehearsal, fresh-export).

## Strategy A — Gated A2 reconstruction (scratch simulation, 2026-11-22)

**What was built (scratch only):** a complete A2-candidate tree of **344 files** — 262 files reconstructed from the A1 archive's ledger statements (cp437-repaired), 76 adopted classified files (11 PROVEN-name + 64 version-exact STRONGLY SUPPORTED + `20261106000000_exam_starts_at`), **1 tripwire** (`20261105000000 homework_grade_null_safety` — comment header + `raise exception`, zero executable SQL), and the 5 Reading migrations. Marker-only ledger rows (0164, 0198, 20261001000001) are represented by their **exact ledger comment-only content** — nothing fabricated.

**Scratch verification (read-only `migration list` against a scratch-local link):**
- rows: 344 · **local-only (pending): exactly the 5 Reading versions** · **remote-only: 0** (no replay candidates).
- This demonstrates A2's end-state is **achievable**: with this tree, the CLI's pending set is precisely the intended deployment.

**What A2 still requires before activation (gates, per the reconstruction strategy):**
1. Parse/execution validation of all 262 reconstructed files in a disposable PG17 (statement-join fidelity unproven — the archive stores CLI-split statement arrays; joins may not re-parse identically).
2. Owner-authorized isolation moves: 20 applied-but-unledgered files + `0126b` + 6 `PROD_RECONCILED_*` + legacy `0223` out of CLI scope.
3. Repo-tree replacement (the actual "A2 execution") — not authorized.
4. Impacts: other developers/CI must adopt the new tree (branch coordination); fresh installations remain **uncertified** (unrecoverable migration tripwire + point-in-time data migrations); `db pull`-style workflows change meaning.

**A2 risk profile as a DEPLOYMENT vehicle:** high coordination cost, larger blast radius (affects the whole migration tree, not just Reading), and it does not make the Reading apply itself any safer — it only fixes the CLI's view. Verdict: right long-term workflow repair, wrong immediate deployment channel.

## Strategy B — One-time manual audited deployment of the 5 Reading migrations

**Rehearsed end-to-end 2026-11-22** (`rehearsal/sql/apply_reading.sh` + fresh-export dress rehearsal):
- Preflight: SHA-256 of all 5 files vs the release manifest (5/5) — mismatch halts **before any SQL** (S01: tampered file → `HALTED-PREFLIGHT (database unchanged)`, 0 reading tables).
- Execution: each migration in its own transaction (`--single-transaction`), fixed order foundation → RPCs → seeds; any error rolls back that migration entirely and halts.
- Ledger: explicit record per migration + fingerprint verification (rehearsal uses a replica table; production runbook records into the real ledger with the same check).
- Verification after each step and at the end (tables=5, policies=11, functions=14, exercises=60, questions=580, vocab=360, ledger rows=5).
- The 20 unledgered migrations **cannot execute** — they are never referenced; the pending-set assertion (`migration list` = 25 ≠ 5 → halt) guards against accidental CLI use.

**B's honest limitation:** it does not fix the underlying migration-history problem — the tree stays inconsistent and the CLI push stays prohibited. It is a deployment *channel*, not a workflow repair. That is acceptable: the history repair (A2) proceeds separately under its own gates.

## Side-by-side

| Criteria | Strategy A: A2 | Strategy B: Manual five migrations |
|---|---|---|
| Migration-history integrity | Highest end-state (content-faithful tree) — after gates | Neutral: ledger receives 5 accurate rows; existing discrepancies unchanged |
| Production risk | Larger (tree-wide change + first-of-its-kind replay of 262 reconstructed files is NOT part of deploy, but the tree change invites future push attempts) | Minimal: 5 hash-verified additive migrations, all-or-nothing per file |
| Replay protection | Proven in scratch (pending=5, remote-only=0) | Proven: manual channel never reads the pending set; pre-deploy assertion halts if CLI use is detected |
| Reversibility | Tree/branch restore trivial; prod untouched until push | Simple forward-recovery (additive objects; drop-script + ledger correction rehearsed) |
| CLI compatibility | Restores full CLI workflow after gates | CLI remains restricted (manual only) |
| Long-term maintainability | Best | Requires continued manual discipline until A2 lands |
| Fresh installation support | Uncertified either way (tripwire + unrecoverable migration) | No change (already unsupported) |
| Failure recovery | Not yet rehearsed end-to-end (parse validation outstanding) | **15/15 failure scenarios executed** with recovery procedures |
| Verification complexity | High (262 parse validations + isolation audit) | Low-moderate (hashes, counts, fingerprints — all scripted) |
| Homework safety | Equivalent (migrations identical) | Equivalent — proven identical catalogs |

## Recommendation

**Deploy Reading via Strategy B (manual audited apply).** It is the only channel with complete failure-mode evidence, minimal blast radius, and no dependency on unreconciled history. **Pursue Strategy A separately** as the permanent workflow repair under its existing gates (parse validation → isolation → dry-run review → approval). Do not select A2 now: its remaining prerequisites are exactly the items that would make the deployment riskier and slower without improving Reading's own safety.
