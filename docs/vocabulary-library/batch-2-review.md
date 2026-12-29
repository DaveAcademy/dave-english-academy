# Vocabulary Library — Batch 2 Review & Sign-Off Document

**Batch:** Foundational Topics 2 (People & Time + top-ups) · **Date:** 2026-11-24 · **Status: PROPOSED — NOT APPROVED**
**Dataset:** `docs/vocabulary-library/batch-2-dataset.csv` (109 rows) · **Standards:** `docs/VOCABULARY_LIBRARY_PHASE3_STANDARDS.md`
**Open issues:** see `docs/vocabulary-library/open-issues.md` (new living document; includes Batch-1 issue resolutions).

---

## 1. Batch 1 open-issue resolutions (proposed here; Batch 1 files untouched)

| Issue | Resolution proposed |
|---|---|
| `engagement` (B1-027) | Accept `fotixa toʻy` (ceremony sense) with cultural note; set `verified`. Owner may substitute a different Uzbek anchor. |
| `bottle` (B1-144) | Accept `butelka` primary + `shisha` colloquial alternate; set `verified`. Lesson-96 update suggested separately. |
| `dream` (B1-154) | Verb `tush koʻrmoq` primary; noun `orzu` recorded via the sense-add representation below; set `verified`. |
| Sense-add mechanism | **Single row per headword** (the `lower(english)` unique index forbids duplicates). Primary sense = row fields (uzbek/pos/example). Secondary senses = entries in `alternate_translations[]` prefixed `pos:` (e.g. `noun: sevgi`), with the sense explanation + second example in `usage_note`. A `vocabulary_senses` child table is deferred unless per-sense examples become necessary. This resolves SA-1..SA-4 (love, full, drink, clean) at import time with **zero schema change**. |
| Spelling convention | **British English primary for new entries**; existing US-spelled canonical rows keep their spelling (stable IDs are never renamed); AmE variants labeled explicitly (e.g. `flatmate` BrE / `roommate` AmE). Flag: B1-035 `neighbor` → recommend `neighbour` at import; existing `neighborhood` (id 319) stays US-spelled with a note. |
| `watch` (timepiece) | Cross-batch duplicate avoided deliberately: the wristwatch sense is proposed as a **sense-add to B1-177** (`watch`, koʻrmoq), not a new entry. |

## 2. Entry counts by topic and subtopic (109 total)

| Topic | Entries | Subtopics |
|---|---|---|
| `people-appearance` | 39 | body-parts 14 · physical-description 11 · character-traits 11 · people-basics 3 |
| `time-dates` | 29 | telling-time 14 · days-months 15 |
| `home-furniture` (top-ups) | 23 | appliances +7 (→12 total) · household-items +8 (→12) · renting +8 (→12) |
| `food-drink` (top-ups) | 18 | cooking +5 (→13) · restaurant-cafe +13 (→20; see §9 placement note) |

## 3. Source breakdown
- **Reused canonical dictionary entries: 39** (real IDs; e.g. `tall` 386, `old` 213, `hour` 376, `neighborhood` 319, `change` 199, `subject` 329)
- **Adopted lesson-only entries: 22** (body parts with pedagogically disambiguated Uzbek: `hand`→qoʻl (kaft), `arm`→qoʻl (bilak), `leg`→oyoq (son), `foot`→oyoq (panja); weekdays; `name`, `live`, `clock`, `glasses`, `handsome`)
- **Newly authored: 48** (hair, face, tooth, beard, smile, smart, serious, shy, lazy, generous, midnight, soon, calendar, date, all appliances/dishware top-ups, tip, reserve, customer, dessert, napkin, …)

## 4. Duplicate check
- Within Batch 2: 0 duplicates (automated).
- **Cross-batch (B1+B2, 307 rows): 0 duplicates.** Deliberate avoidance: `watch` (timepiece) routed to sense-add; `iron` appliance-noun kept inside B1-169 entry; `second` deferred (numerals batch).

## 5. CEFR distribution
A1 **62** · A2 **19** · B1 **22** · B2 **6** · (C1/C2 0 — appropriate for foundational topics). Rationale coverage: 100% of >A1 entries (automated check). Lowered from legacy intermediate→A2: `polite`, `neighborhood`. Kept provisional B1 with rationale: `honest`, `brave`, `serious`, `shy`, `calendar`, `date`.

## 6. Legacy conflicts reviewed — 17 examined, 15 substantive resolutions (LC-20..LC-36)

| LC | Word | Lesson UZ | Dict UZ | Class | Recommendation | Confidence |
|---|---|---|---|---|---|---|
| LC-20 | change | Qaytim | oʻzgartirmoq | A | verb primary; money sense (qaytim) separate — **legitimate multiple meanings, not an error** | high |
| LC-21 | close | Yaqin | yopmoq | A | verb primary; adjective sense noted (POS split) | high |
| LC-22 | free | Bepul / Boʻsh | bepul/erkin | A | price sense primary here; availability sense noted | high |
| LC-23 | like | yaxshi koʻrmoq | yoqtirmoq | B | dict primary; lesson as alternate | high |
| LC-24 | old | Keksa / qari (2 rows) | eski/keksa | A | two legitimate senses (things/people) recorded | high |
| LC-25 | party | Ziyofat, bayram | ziyofat | B | social sense primary; political deferred | high |
| LC-26 | proud | Faxrlanadigan | faxrlangan | F+B | dict form primary; collocation `proud of` recorded | high |
| LC-27 | subject | Fan | fan/mavzu | A | school sense (lesson's) as primary; email sense documented | high |
| LC-28 | reading | Oʻqimoqda | kitob oʻqish | D | **lesson data error** (verb form for a noun); dict correct; lesson fix proposed | high |
| LC-29 | short | Past boʻyli | qisqa | A | both valid; height sense primary for people | high |
| LC-30 | beautiful | Chiroyli (ayol uchun) | chiroyli | E | dict general sense; lesson annotation → usage note | high |
| LC-31 | hour | Soat (vaqt birligi) | soat | B/E | Uzbek `soat` covers clock/hour/watch — usage note REQUIRED on all three | high |
| LC-32 | neighborhood | Mahalla | mahalla/atrof | B | `mahalla` primary (cultural anchor) | high |
| LC-33 | kind | Mehribon | mehribon | F | no conflict (verified) | high |
| LC-34 | funny | Kulgili / hazilkash | kulgili | B | dict primary; hazilkash alternate | high |
| LC-35 | quiet | Sokin | jim/osoyishta | B | dict two near-synonyms; lesson alt | high |
| LC-36 | tall | Baland boʻyli | baland boʻyli | F | no conflict (verified) | high |

The 9 required conflicts (change, close, free, like, old, party, proud, subject, reading) all resolved. Remaining 32 of the 66 belong to future topic batches.

## 7. Corrections proposed (no production changes)
- Lesson fixes: `reading` rows (POS error), plus Batch-1 carried items (`listen` imperative, `orange` color/fruit split).
- Sense-adds to apply at import: SA-1..SA-4 (Batch 1) + new: `month` (oy also = moon), `watch` noun sense (B1-177), `date` (sana/xurmo), `fan` (ventilyator/muxlis), `change` money sense documentation.

## 8. Uncertain / flagged entries (1)
- **B2-105 `tip`** — `choychaqa` proposed (cultural equivalent); needs native confirmation. Everything else in Batch 2 is `verified`.

## 9. Subtopic coverage gaps + placement note
- Below the min-12 target: `character-traits` 11, `physical-description` 11, `people-basics` 3, `cooking` 5 (13 total incl. Batch 1's 8 → cooking = 13 ✓ after top-up; correction: cooking totals 13). Recheck: cooking 8 (B1) + 5 (B2) = 13 ✓. Truly below target: character-traits 11, physical-description 11, people-basics 3.
- **Placement note (editorial):** the 8 conflict-derived entries (change, close, free, like, party, proud, subject, reading) sit under `restaurant-cafe` because their review context was restaurant-based. Their true homes belong to future topics (shopping, emotions, education, media). Recommendation: treat these rows' subtopic as **provisional**; reassign during the Batch 3 taxonomy import before students ever see them.

## 10. Automated QA results
Final run: 109 rows · **0 errors** — schema, mandatory fields, POS/CEFR/source enums, topic/subtopic validity, >A1 rationale coverage (100%), entry_id only on reuse rows, no straight apostrophes in authored Uzbek, 0 within-batch and 0 cross-batch duplicates, IPA 100% populated.
Process incidents (documented honestly): two mid-pass normalization cycles were needed (column drift in hand-authored rows; one row lost and restored). Final file re-validated end-to-end after every fix.

## 11. Representative examples
- `hand` — "Wash your hands." / "Qoʻlingizni yuving." (with qoʻl range note)
- `hour` — "The lesson lasts one hour." / "Dars bir soat davom etadi." (soat covers clock/hour/watch note)
- `move in` — "We moved in last month." / "Biz oʻtgan oy koʻchib kelganmiz."
- `tip` — "He left a tip for the waiter." / "U ofitsiantga choychaqa qoldirdi."

## 12. Recommendations and remaining risks
1. Apply the sense-add mechanism (§1) as the import standard — no schema change needed.
2. Re-place the 8 provisionally-placed conflict words in Batch 3 before student exposure.
3. Lesson-provenance gap: Batch 2 lesson row IDs were not individually recorded (Batch 1 recorded them); capture IDs at import time via the `lower(english)`+`uzbek` match.
4. CEFR B1 share rose (22/109) because top-up vocab (appliances/renting) is naturally B1 — acceptable; keep A1 bulk for Batches 3–4.
5. Remaining risks: cultural terms (tip, furnished, dishwasher) may need teacher polish; `subject`/`change` multi-sense displays depend on the sense-add UI decision.

**Approval gates unchanged:** no production import, no migrations, no audio, no lesson writes.
