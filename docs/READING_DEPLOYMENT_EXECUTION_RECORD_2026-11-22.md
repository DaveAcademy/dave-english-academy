# Reading Deployment Execution Record — 2026-11-22

**Authorization:** owner marked R1 + R4 accepted, D1–D8 approved, **D11** (five migrations) and **D12** (Vercel deploy of `38f79aa`) explicitly authorized; destructive rollback NOT authorized.
**Execution:** OpenCode, following `docs/READING_DEPLOYMENT_RUNBOOK_DRAFT_2026-11-22.md` + `D11/D12_EXECUTION_CHECKLIST.md`. Evidence: `C:\Users\miste\.local\dave-academy-recovery-2026-11-22\deployment-execution-20261122-191906\`.

## D11 — Database phase: COMPLETE ✅

| Step | Result |
|---|---|
| P0 identity | PASS — `usqzcsoolkbuxyiiawmx`, postgres, PG 17.6 |
| P1 restore point | PASS — `restorepoint_schema_20261122.sql` (hash `077daf94…` = audited baseline) + `restorepoint_data_20261122.sql` (18,092,178 B) |
| P2 invariants | PASS — ledger 339 / max `20261121000200` / 246 public policies / Homework 98-2-2095-378 / 35 policies |
| P3 tripwire | PASS — pending 25 = 5 Reading + 20 known unledgered, nothing unknown |
| P4 hashes | PASS — 5/5 match |
| A1 M1 foundation | PASS — applied; 5 tables, 11 policies (public total 257); ledger byte-MATCH; Homework unchanged |
| A2 M2 RPCs | PASS — applied; 14 functions; anon/finalize execute = false; **ledger false-MISMATCH investigated: harvest-pipeline artifact; server-side compare TRUE** |
| A3 M3 seed A1 | PASS — applied via corrected base64 wrapper; a1=20, 200q, 120v; ledger `matches_frozen: true` |
| A4 M4 seed A2 | PASS — applied; a2=20 (cumulative 40/400/240); ledger `true` |
| A5 M5 seed B1 | PASS — applied; b1=20 (60/580/360); ledger `true` |
| V1 full verification | PASS — ledger **344** (max `20261126000220`); public policies **257**; Reading tables=5 / policies=11 / functions=14; anon+finalize privileges correctly denied; **all 8 Uzbek-content checks = 1** (byte-exact, server-side); Homework unchanged |

**Incident during A2 (resolved, no production impact):** the first byte-compare reported a mismatch and a body check suggested mojibake — both traced to the observation pipeline (PowerShell stdout decoding), NOT production. Server-side base64 comparisons proved ledger rows and all 14 function bodies byte-identical to the frozen sources. A real wrapper-generator defect (`$$wrap$$` empty-tag syntax) was caught in local rehearsal before any production effect and fixed (`$wrap$`).

## D12 — Application phase: COMPLETE ✅ (automated portions)

- Fresh production build at `38f79aa`: PASS (2,477 modules; Reading chunks present: `ReadingLibrary-C4ofb0p1.js`, `ReadingExercise-DYuawTSb.js`, `ReadingAnalytics-BmCzw4aF.js`, `readingModel-Cf4uO7Xp.js`).
- `vercel --prod`: **READY in 50 s**; deployment `59wPChuEgXuQAA9bmcLXEs5fe448`; aliased to `davenglish.uz`.
- Live verification: `https://dave-english-academy-student-management-system2.vercel.app/` serves the **new bundle** (`index-Dj33iKCN.js`); `/reading` → 200; ReadingLibrary chunk → 200 (6,095 B = exact local build).
- **⚠️ DNS finding:** `davenglish.uz` does not resolve from this network (DNS timeouts). Vercel aliased it; whether students can reach it depends on the domain's DNS — **owner must verify the custom domain** (outside my authorized scope).
- Interactive UI smokes (Reading/Placement/Homework with real accounts) — **pending owner browser verification** (checklist in `D12_EXECUTION_CHECKLIST.md` V3–V5); automated equivalents (DB privileges, counts, chunk serving) all PASS.

## Final production state

- Ledger: **344** rows, max `20261126000220`; five new rows byte-verified against frozen files.
- Reading: 5 tables, 11 policies, 14 functions, 60 exercises (20/20/20), 580 questions, 360 vocab — all content byte-exact.
- Homework: unchanged (98/2/2095/378, 35 policies) — verified after every milestone.
- App: new bundle live on Vercel stable URL; Reading routes served.

## Remaining owner actions
1. Verify `davenglish.uz` DNS/propagation (students' access path).
2. Run the interactive UI smokes (V3–V5) with real accounts.
3. Monitor errors 30–60 min.
4. Commit the deployment documentation + evidence when satisfied.
