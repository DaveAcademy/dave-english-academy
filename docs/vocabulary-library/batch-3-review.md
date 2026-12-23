# Vocabulary Library — Batch 3 Review & Sign-Off Document

**Batch:** Foundational Topics 3 (City & Shopping + O3/O7) · **Date:** 2026-11-24 · **Status: PROPOSED — NOT APPROVED**
**Dataset:** `docs/vocabulary-library/batch-3-dataset.csv` (75 rows) · **Open issues:** `docs/vocabulary-library/open-issues.md` (updated to v3)

---

## 1. Entry counts by topic and subtopic (75 total)

| Topic | Entries | Subtopics |
|---|---|---|
| `city-places` | 36 | buildings-services 14 · streets-directions 14 · urban-life 8 |
| `shopping-money` | 28 | shops 8 · paying-banking 9 · prices-bargains 8 · online-shopping 3 |
| `people-appearance` (O7 top-ups) | 11 | people-basics +9 (→12) · physical-description +1 (thin) · character-traits +1 (hardworking) |

## 2. Source breakdown
- **Reused canonical dictionary entries: 27** (real IDs: hospital 126, restaurant 40, library 332, station 313, street 60, road 59, bridge 314, map 71, city 57, village 58, market 267, traffic 312, money 264, pay 182, buy 180, sell 181, cheap 222, expensive 221, price 265, spend 368, shop 266, website 89, boy 299, girl 300, people 293, guest 278, + old-adjacent rows)
- **Adopted lesson-only entries: 15** (bank, park, playground, corner, between, opposite, near, left, right, receipt, discount, bag, basket, online, cost)
- **Newly authored: 33** (hotel, mosque, cinema, building, factory, straight, town, square, parking, noise, crowd, center, cash, card, account, sale, rich, poor, store, supermarket, mall, bakery, pharmacy, shopping, delivery, thin, hardworking, kid, human, couple, stranger, generation, bus stop)

## 3. Duplicate check
- Within batch: 0 · Cross-batch (B1+B2+B3, 382 rows): 0.
- **Row-count integrity log (per Phase 6 §8):** normalization cycles were logged at every step: 83 authored → 8 O3 documentation rows removed (75) → 38 rows truncated at import, restored (75) → 7 duplicates from double-restoration removed (69) → 6 further truncated rows identified and restored (75). Final file verified: 75 rows, 0 dups, 0 missing vs the canonical 75-word list. All incidents documented here, none hidden.

## 4. CEFR distribution
A1 **48** · A2 **14** · B1 **10** · B2 **3**. Rationale coverage: 100% of >A1 (automated). Lowered provisional B1→A2: bridge, traffic. Kept B1: spend, hotel-related compounds, delivery, building. B2: crowd, stranger, generation.

## 5. Legacy conflicts (new, discovered during Batch 3)
| LC | Word | Lesson | Dict | Class | Resolution |
|---|---|---|---|---|---|
| LC-37 | shop | Doʻkon | doʻkon | F | dict noun primary; verb sense deferred as sense-add |
| LC-38 | street | Koʻcha | koʻcha | F | orthographic only |
| LC-39 | traffic | Transport oqimi, tirbandlik | transport harakati | B | dict primary; lesson variants as alternates |
| LC-40 | park | Bogʻ | — (lesson-only) | A | **bogʻ covers park AND garden** — disambiguation note required on both B1-051 (garden) and B3 park |
| LC-41 | cost | Turmoq (narxi) | — | A | verb primary; noun xarajat deferred; irregular cost/cost/cost |
| LC-42 | account vs bill | — | hisob | A | same Uzbek headword `hisob` — context notes on both entries (B2-126, B3 account) |
| LC-43 | sale vs discount | — | — | B | discount=chegirma; sale=savdo (event)/chegirma — distinction recorded |
| LC-44 | hotel vs living room | — | — | A | both `mehmonxona` — context notes on B1-048 and B3-005 |
| LC-45/46 | left / right | Chap / Oʻng | — | A | direction senses primary; other senses deferred with notes |
| LC-47 | card | — | — | A | karta polysemy (bank/ID/playing) — bank-card sense primary |
| — | rich vs boy | — | — | — | homophone listening trap recorded (/rɪtʃ/ vs /bɔɪ/ — near, not identical; noted) |

Carried-66 conflicts: all city/shopping-relevant items now resolved (change money-sense documented at LC-20 in Batch 2). Remaining 25+ belong to education/emotions/media/travel batches.

## 6. O3 re-placement proposals (8) — PROPOSED ONLY; Batch 2 files untouched

| Batch 2 row | Word | From | Proposed destination | Why |
|---|---|---|---|---|
| B2-097 | change | restaurant-cafe | `shopping-money` / paying-banking | money sense (qaytim) taught in shopping context; verb sense remains primary in row fields via sense-add |
| B2-098 | close | restaurant-cafe | `action-verbs` / handling-objects | general handling verb; secondary: city-places (opening hours) |
| B2-099 | free | restaurant-cafe | `shopping-money` / prices-bargains | price sense (bepul) primary; availability sense secondary |
| B2-100 | like | restaurant-cafe | `emotions-opinions` / feelings | yoqtirmoq is a feeling verb |
| B2-101 | party | restaurant-cafe | `culture-traditions` / festivals-customs | celebration context; secondary: family-relationships |
| B2-102 | proud | restaurant-cafe | `emotions-opinions` / feelings | emotion adjective |
| B2-103 | subject | restaurant-cafe | `education-school` / studying | school sense primary (LC-27) |
| B2-104 | reading | restaurant-cafe | `media-arts` / books-reading | reading-as-hobby context |

Subtopic names for emotions/education/media/culture are indicative — those topics' subtopics get finalized when their batches run. **O3 marked proposed; apply only at import after owner approval.**

## 7. O7 top-up results (11 entries)
- `people-basics`: +9 (boy 299, girl 300, people 293, guest 278 reused; kid, human, couple, stranger, generation new) → **12 total ✓**
- `physical-description`: +1 thin (objects yupqa / people ingichka) → **12 ✓**
- `character-traits`: +1 hardworking (mehnatkash) → **12 ✓**
All three gaps closed with genuinely useful words; no filler authored. Cross-links recorded: guest→culture, girl↔daughter sense note.

## 8. Sense-add compatibility findings (Task 5) — IMPORTANT
Verified by code inspection (grep across `src/`, migrations):
- `alternate_translations` exists in schema (0116) and types (production-types.ts:336) but **is read by NO application code** — not the word cards (`shared.jsx`), not any page.
- `usage_note` — likewise **never read by the app**.
- `search_dictionary_unified` (20261018000014) searches **english/uzbek only** — alternate meanings are NOT searchable.
- SRS/games unaffected: quiz grading validates against `lesson_vocabulary` only; Dictionary review is self-assessed (quality 0-3), so no wrong-translation grading risk.
**Risks:** (1) students would see only the primary translation of polysemous words (change/close/free/old/short) — misleading; (2) searching an alternate meaning (e.g. `sevgi` for love) returns nothing; (3) future admin editor must understand the `pos:` prefix convention.
**Conclusion:** the mechanism is storable but currently **invisible to students**. Before library import (pre-import work item, no schema change needed): extend `search_dictionary_unified` to include `alternate_translations`, and render alternates in the word card UI. Recorded as open-issues O9.

## 9. Uncertain entries
None flagged `needs_review` in Batch 3 (0). Register-dependent notes recorded inline (parking, mall, kid, store AmE/BrE labels).

## 10. Automated QA results
Final: 75 rows · **0 errors** — schema, enums, topic/subtopic validity, >A1 rationale 100%, entry_id only on reuse rows, no straight apostrophes, no Cyrillic, IPA 100%, 0 within/cross-batch duplicates. Row-count transitions all logged (§3).

## 11. Manual editorial QA
Examples varied and level-matched; Uzbek orthography normalized (ʻ/ʼ); BrE primary with AmE labeled (store, mall, center); body-part-style disambiguation patterns from Batch 2 reused (station bekat/stansiya, bag paket/sumka); homophone/confusables noted (sell/sail, rich/boy, buy/by).

## 12. Remaining risks and recommendations
1. O9 (sense-add visibility) is now a **blocking pre-import item** for polysemous words.
2. `park`/`garden` and `account`/`bill` share Uzbek headwords — the UI must show sense notes or students will be confused.
3. Batch totals to date: 382 entries across 8 topics + 2 top-up groups — library is on track for the foundational layer.
4. Recommended Batch 4: `health-body` + `education-school` (both carry remaining carried conflicts: classroom, student, subject-adjacent).

**Gates unchanged:** no production import, no migrations, no audio, no lesson writes.
