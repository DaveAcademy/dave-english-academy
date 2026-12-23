# Phase 3.0 — Vocabulary Expansion Audit & Dataset Report

**Date:** 2026-12-07 · **Branch:** `release/dashboard-redesign` @ `bfd486a`+ (pushed)
**Status:** **STAGING COMPLETE — AWAITING OWNER APPROVAL FOR PRODUCTION DEPLOYMENT**

---

## 1. Existing collection audit (before expansion)

| Metric | Value |
|---|---|
| Entries | 565 (all O8-approved) |
| Topics / subtopics | 12 / 42 |
| POS | noun 347 · verb 105 · adjective 66 · phrase 17 · adverb 14 · question-word 7 · conjunction 6 · preposition 3 |
| CEFR | A1 331 · A2 122 · B1 74 · B2 38 |
| Duplicates | 0 (unique lower-english enforced) |
| Missing translations | 0 (all entries complete) |

**Gaps identified:** verbs (−195 to target), adjectives (−184), function words (pronouns/determiners/prepositions/conjunctions −141), phrasal verbs (−150), collocations/expressions (−183), adverbs (−106). No dedicated topics for work, travel, technology, environment, business or communication.

## 2. Final collection (after expansion)

**1,678 entries · 19 topics · 59 subtopics** (1,113 new entries in batches 7–15; 0 existing entries modified or deleted).

### Final counts by word type

| Category | Target | Actual | Status |
|---|---:|---:|---|
| Nouns | 400 | 581 | over (existing data was noun-heavy; all useful) |
| Verbs | 300 | 295 | ✓ |
| Adjectives | 250 | 215 | −35 |
| Adverbs | 120 | 117 | ✓ |
| Pronouns + determiners | 80 | 46 | −34 (question-words add 7 → 53) |
| Prepositions + conjunctions | 100 | 61 | −39 |
| Phrasal verbs | 150 | 152 | ✓ |
| Collocations + expressions | 200 | 188 | ✓ (phrase bucket) |
| Modal verbs | — | 16 | added per requirement |
| Question-words | — | 7 | existing |
| **Total** | **1,600** | **1,678** | **+5%** |

### Final counts by level

| Level | Count | Share |
|---|---:|---:|
| D (A1) | 735 | 44% |
| A (A2) | 196 | 12% |
| B (B1) | 647 | 39% |
| C (B2) | 100 | 6% |

### Topics (19 active)

Existing 12 (daily-life 220, education-school 149, home-furniture 116, food-drink 108, family-relationships 90, health-body 90, people-appearance 74, shopping-money 73, city-places 72, emotions-opinions 63, thinking-learning 51, time-dates 50) **+ 6 new**: work-careers 114 · communication 92 · travel-transport 76 · technology 70 · environment 60 · business-finance 41 · **+ culture-traditions 1** (revived with real entries). Overlapping suggested topics were merged into existing ones (Society→family/emotions, Daily Activities→daily-life, Food & Cooking→food-drink, Personality→people-appearance).

## 3. Duplicate & translation audit

- **Duplicate headwords: 0** (build-time unique lower-english validation; cross-batch dedupe removed 24 initial collisions + 38 batch-14 house-noun collisions against the approved set).
- **Translations: 100% complete** — every entry (existing + new) has Uzbek translation, English example, Uzbek example translation (build-enforced non-empty).
- Every new entry carries: headword, accurate Uzbek, natural EN example, natural UZ example, POS, CEFR level, topic + subtopic.
- Phrasal verbs/collocations include contextual examples; multi-meaning verbs (take/make) keep the polysemy-override pattern.

## 4. UX changes (staging preview)

- **Browse by topic** — unchanged 12-topic design, plus 6 new topic cards and 12 new subtopics (weather, jobs/workplace/job-search, vehicles/travel-planning/accommodation, devices/digital-life, nature/ecology, business-basics/office-work, phone-messages/social-media).
- **Browse by word type** — new "Word types" mode on the home screen: 12 type cards (Nouns, Verbs, Adjectives, Adverbs, Pronouns, Determiners, Prepositions, Conjunctions, Modal verbs, Phrasal verbs, Collocations, Expressions) with live counts.
- **Level filter** — chips (All · D (A1) · A (A2) · B (B1) · C (B2)) on subtopic and word-type lists.
- **Search** — unchanged EN+UZ, now covers all 1,678 entries.
- Progress, recall-first flow, intervals (0/1/3/7/14/30), 70% review cap: **unchanged**.
- Screenshots: `docs/vocabulary-library/screenshots-phase-3.0/` (5 files: home, word-types, type list with chips, revealed entry, mobile).

## 5. Test results

- **117/117 tests pass** (content expectations updated to 1,678/19/59; all prior suites green).
- `vite build` succeeds; vocab chunk contains word-type view + level chips + full dataset.
- Live browser verification on the local staging build: word-type navigation ✓, phrasal-verbs list (152) ✓, level filter narrows correctly ✓, reveal renders Uzbek from type view ✓, search finds new words in EN ("pollution") and UZ ("ifloslanish") ✓, new topic browsable ✓, zero runtime exceptions ✓.
- **Note:** Vercel preview deployments are now behind Vercel SSO protection (new for this project), so the owner should open the preview from their Vercel dashboard; automated verification was run against the identical local build.

## 6. Unresolved / notes

1. **Production deployment requires owner approval** (per instructions — this report is the gate).
2. After approval, the production DB needs: the 1,113 new entries inserted into `dictionary_entries` (+ new topics seeded into `vocabulary_topics` + C4 links) using the established UTF-8-safe import tooling with rollback snapshots — the UI itself needs no DB changes.
3. Staging legacy API keys were disabled by the platform rotation (2026-12-03); Vercel Preview scope now uses the new `sb_publishable_` key. Production legacy keys remain active — no action needed.
4. Unrelated in-progress homework/lesson-library WIP exists in the working tree (another session) — untouched, stashed and restored during builds.
