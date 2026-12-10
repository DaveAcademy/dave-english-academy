# Independent Editorial Review — All 520 Entries

**Date:** 2026-11-25 · **Reviewer:** independent pass over every row of the five datasets (not a re-read of prior QA reports; datasets verified unchanged via SHA-256, matching `final-qa-log.md`).
**Output:** recommendations embedded in `owner-decision-recommendations.csv` (512 Approve / 4 Amend / 0 Reject / 4 Needs Owner Review). Recommendations are **not** approvals.

## Batch 1 — 198 reviewed

| Recommendation | Count |
|---|---|
| Approve | 194 |
| Amend | 1 |
| Reject | 0 |
| Needs Owner Review | 3 (B1-027 engagement, B1-144 bottle, B1-154 dream) |

- **Amend B1-035 `neighbor`:** BrE-primary convention (Phase 3) was adopted *after* Batch 1 was authored. Proposed: `neighbour` primary, `neighbor` labeled AmE; cross-note the existing US-spelled `neighborhood` (dict id 319) which stays unchanged (stable IDs). Tracked as open-issue O4.
- **Needs Owner Review:** the three flagged entries (see §7 of the review package) — cultural term (engagement), lesson-vs-standard translation (bottle), sense split (dream).
- Translation quality: spot-verified kinship terms (aka/uka, opa/singil, amaki/toʻga), household items, and food words against natural Uzbek usage; no corrections beyond the above.
- CEFR: family/food/daily vocabulary correctly sits at A1/A2; `cousin`, `relative`, `marriage`, `adult`, `roof` were already lowered from legacy B1 with rationale — no further changes.
- Example quality: sentence patterns varied; no repetitive templates found in the final file.

## Batch 2 — 109 reviewed

| Recommendation | Count |
|---|---|
| Approve | 108 |
| Amend | 1 |
| Reject | 0 |
| Needs Owner Review | 0 |

- **Amend B2-023 `marriage`:** current Uzbek `turmush qurish` is the gerund ("getting married"), not the institution noun. Proposed: `turmush / nikoh`; `turmush qurish` remains correct for B2-025 `get married`. Low-severity but worth correcting before students see it.
- The 8 provisional restaurant-cafe placements (O3) are **not** amended here — they are batch-level placement proposals already documented for owner decision; amending them per-row would duplicate O3.
- `orange` (fruit vs color, lesson 57) and `neighborhood` (US spelling kept on canonical row 319) remain correctly handled via sense notes.

## Batch 3 — 75 reviewed

| Recommendation | Count |
|---|---|
| Approve | 75 |
| Amend | 0 |
| Reject | 0 |
| Needs Owner Review | 0 |

- Shared-Uzbek-headword pairs (park/garden = bogʻ; account/bill = hisob; hotel/living-room = mehmonxona; store/shop = doʻkon) all carry disambiguation notes — approved as-is under O10 wording.
- `station` bekat/stansiya, `bag` paket/sumka dual forms verified natural.
- `suburb`, `crowd`, `tenant`, `deposit` at B2 are justified by register, not inflated.

## Batch 4 — 67 reviewed

| Recommendation | Count |
|---|---|
| Approve | 67 |
| Amend | 0 |
| Reject | 0 |
| Needs Owner Review | 0 |

- SA-8 (cold→shamollash), SA-9 (exercise→jismoniy mashq noun), SA-10 (break→tanaffus) are correctly proposals, not primary-translation replacements.
- `study`/`read` (both oʻqimoq) and `science`/`subject` (both fan) collisions carry notes on both sides — verified.
- `fail` uses the long formal Uzbek (`muvaffaqiyatsizlikka uchramoq`); acceptable at B1 with the pass/fail pair context. No change recommended.

## Batch 5 — 71 reviewed

| Recommendation | Count |
|---|---|
| Approve | 68 |
| Amend | 2 |
| Reject | 0 |
| Needs Owner Review | 1 (B2-105 tip — carried; sits in B2 but decided alongside this batch) |

- **Amend B5-013 `hope`:** CEFR A1 → A2. `hope` + clause pattern and frequency bands indicate A2; the legacy `beginner` label predates CEFR mapping. (Raising a level normally needs justification — this is it.)
- **Amend B5-024 `sure`:** `ishonch bilan` is adverbial; proposed `aniq / ishonchli` as the adjective primary with the response usage (`Albatta!`) in the usage note, keeping the sure/of-course distinction recorded.
- Emotion collocations verified (afraid of, angry with, bored with, surprised at, excited about) — all present and correct.
- `clever`/`smart` (both aqlli) and `idea`/`opinion` (both fikr) synonym pairs correctly note the split.

## Cross-cutting findings
1. **No rejections recommended.** The editorial standard held across all 520 rows; the issues found are refinements, not defects.
2. **4 amendments** — all low-severity, all with concrete proposed corrections in the recommendations CSV.
3. **4 Needs Owner Review** — all cultural/sense-choice questions that should not be resolved by a reviewer.
4. **O17 (SA numbering gap):** investigated — SA-5..7 were never assigned; Batch 4 numbered its proposals SA-8..10 directly. Purely documentary; no missing content or broken references. Historical numbering preserved.
5. CEFR distribution remains honest (no balancing adjustments made).
