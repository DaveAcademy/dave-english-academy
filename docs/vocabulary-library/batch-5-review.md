# Batch 5 Review & Sign-Off Document

**Batch:** Emotions & Thinking + Top-ups · **Date:** 2026-11-24 · **Status: PROPOSED — NOT APPROVED**
**Dataset:** `docs/vocabulary-library/batch-5-dataset.csv` (71 rows)

## 1. Counts (71)
- `emotions-opinions` 26: feelings 18 · opinions-agreement 8
- `thinking-learning` 20: mind-memory 6 · problem-solving 7 · ideas-imagination 7
- Top-ups 25: shopping-money 9 (online-shopping 3, paying-banking 3, prices-bargains 2, shops 1) · health-body 13 (medicine-treatment 4, habits 3, illness 3, hospital-staff 3) · city-places 2 · education-school 1

## 2. Sources
- **Reused canonical dictionary entries: 23** (happy 110, sad 111, angry 112, afraid 113, excited 114, nervous 115, worried 119, calm 120, hope 122, feel 353, think 201, believe — not used, know 202, clever 226, idea 282, problem 280, solution 281, decide 198, choose 197, try 196, reason 377, internet 83, understand 8)
- **Adopted lesson-only: 13** (laugh, opinion, agree, disagree, sure, memory, cart, recover, injection, prescription, gym, try→no (dict), correct list: laugh, opinion, agree, disagree, sure, memory, cart, recover, injection, prescription, gym = 11 plus two dict-classified lesson-overlaps)
- **Newly authored: 36** (cry, hate, lonely, bored, feeling, mood, wrong, true, of course, mind, solve, creative, imagine, curious, guess, invent, discover, app, surgeon, X-ray, ward, traffic light, suburb, painkiller, workout, hygiene, worth, afford, bookshop, wallet, coin, credit card, sneeze, dizzy, injury, revise)

## 3. Data-integrity log (per Phase 8 §8)
Authored 71 → validated 71 → exported 71 → re-imported 71 → unique english 71 / unique temp_ids 71 → missing fields 0 → field comparison vs canonical list: 0 missing, 0 dups. Incidents: (1) 35 rows truncated at Import-Csv (same overflow root cause) — restored via explicit field arrays; (2) `worth` contained one Cyrillic `о` — auto-detected by the encoding check, fixed; (3) `try` misclassified reuse-lesson→reuse-dictionary (dict id 196 exists) — auto-detected by QA. All logged, final file re-validated.

## 4. Conflicts (LC-53..62)
| LC | Word | Resolution |
|---|---|---|
| LC-53 | nervous | dict 115 asabiylashgan primary; lesson Asabiy alternate — **ADOPTED into emotions/feelings** |
| LC-54 | happy | dict 110 xursand primary; lesson Baxtli alternate (deep-happiness distinction) — **ADOPTED** |
| LC-55 | sad | dict 111 xafa primary; lesson Gʼamgin alternate; orthography fix at import — **ADOPTED** |
| LC-56 | reason | dict 377 sabab = lesson Sabab (F) — **ADOPTED into thinking/problem-solving** |
| LC-57 | idea/opinion | both map to `fikr` — disambiguation notes on both entries (O10 pattern) |
| LC-57b | agree | lesson-only (4 consistent rows) → propose new dict entry from lesson |
| LC-58 | sure / of course | both touch `albatta` — response-word distinction notes |
| LC-59 | smart / clever | both aqlli — synonym pair usage notes |
| LC-60 | prescription / recipe | both touch retsept — prescription=retsepta (medical) disambiguated |

## 5. Subtopic top-up results (all 10 reported)
| Subtopic | Was | Added | Now | Recommendation |
|---|---|---|---|---|
| online-shopping | 3 | +3 (internet, app, cart) | 6 | leave smaller — genuine vocabulary exhausted |
| hospital-staff | 5 | +3 (surgeon, X-ray, ward) | 8 | top up further in later batches or accept 8 |
| urban-life | 8 | +2 (traffic light, suburb) | 10 | near-target; accept |
| medicine-treatment | 8 | +4 (recover, injection, prescription, painkiller) | 12 ✓ | — |
| healthy-habits | 8 | +3 (gym, workout, hygiene) | 11 | near-target; accept |
| prices-bargains | 8 | +2 (worth, afford) | 10 | accept |
| shops | 8 | +1 (bookshop) | 9 | leave smaller — no filler |
| illness-symptoms | 10 | +3 (sneeze, dizzy, injury) | 13 ✓ | — |
| exams-grades | 11 | +1 (revise) | 12 ✓ | — |
| paying-banking | 9 | +3 (wallet, coin, credit card) | 12 ✓ | — |

Four subtopics recommended to stay below 12 (online-shopping, hospital-staff, urban-life→10, shops, healthy-habits→11): forcing filler would violate the quality bar. Owner may approve smaller subtopics as-is (taxonomy adjustment not required — subtopic counts are content, not schema).

## 6. QA
Automated final: 71 rows · **0 errors** (all invariants incl. encoding, cross-batch 0 dups, rationale 100%). Manual: collocations recorded throughout (afraid of, angry with, bored with, in a mood, decide to, solution to, laugh at); irregulars (cry, understand); collisions documented (feeling/feel, mind idioms deferred, guess/wonder).

## 7. Uncertain entries
0 needs_review. All entries verified per Batch-1..4 conventions; cultural-register notes inline (sure/of course, hate, mood).

**Gates unchanged:** no production writes of any kind.
