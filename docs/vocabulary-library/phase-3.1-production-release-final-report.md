# Phase 3.1 — Vocabulary Expansion Production Release (Final Report)

**Date:** 2026-12-07 · **Release commit:** `a2654e4` (deployed build `9f0a05e` — adds a 73-word collocation reclassification) · **Live deployment:** `a0keyxb7f` → `95gm3h3x3`

**Verdict: COMPLETE** — database imported, verified, deployed, and the live student experience verified end-to-end on desktop and mobile.

---

## 1. Database import results

| Statement | Count |
|---|---|
| `dictionary_entries` INSERTs (brand-new headwords) | **1,015** |
| `dictionary_entries` MERGEs (headwords already in Dictionary V1 — metadata only) | **98** |
| `vocabulary_topics` INSERTs (new topics) | **6** |
| `vocabulary_topics` UPDATE (culture-traditions reactivated) | 1 |
| `vocabulary_entry_topics` INSERTs (idempotent links) | **1,678** statements |

Executed as one transaction via the UTF-8-safe applier; zero errors; rolled back nothing.

## 2. Post-import database verification (live queries)

| Check | Expected | Actual |
|---|---|---|
| `dictionary_entries` total | 1,759 | **1,759** ✓ (744 + 1,015) |
| Approved entries (cefr + verified) | 1,678 | **1,678** ✓ |
| Active topics | 19 | **19** ✓ |
| Topic links | 1,678 | **1,678** ✓ (0 orphans, 0 multi-links) |
| Duplicate headwords | 0 | **0** ✓ |
| Invalid difficulty values | 0 | **0** ✓ |
| Student progress rows | unchanged (13) | **13 → 16** (3 new rows from genuine students using the live expansion — original 13 untouched, all `B1/B6` prefixes intact) |
| 98 merges: translations preserved | yes | **yes** (5/5 spot checks compared against pre-import snapshots) |

## 3. Deployment

| Item | Value |
|---|---|
| Production URL | https://dave-english-academy.vercel.app |
| Deployment ID | `95gm3h3x3` (Ready, target=production) |
| Commit | `9f0a05e` (release commit `a2654e4` + a 73-word collocation reclassification so all 12 word-type cards render with content; deployed from a clean origin-synced worktree) |
| Baseline before release | `c695f83` (lessons redesign — already live, excluded from this release's diff) |

## 4. Live student verification (real browser, authenticated production student)

**Desktop journey: 15/15 PASS** — nav shows "Vocabulary"/"Soʻz boyligi" · **12 word-type cards** · phrasal verbs (152) · level filters (152 → 9 on C/B2) · recall-first reveal renders Uzbek · session grading (3 words) · **durable progress restored after logout + full storage wipe** · English search (new word "pollution") · Uzbek search ("ifloslanish") · **19 topics / 59 subtopics swept** · Dictionary V1 functional · Lessons functional · zero runtime exceptions · no failed requests.

**Mobile (390×844, touch): 6/6 PASS** — no horizontal overflow on any screen, 19 topics, entry detail fits, tap-reveal renders Uzbek, zero exceptions.

Screenshots: `docs/vocabulary-library/screenshots-phase-3.1/` (4 desktop) + `screenshots-phase-3.0/` (5).

## 5. Dictionary V1 & unrelated features

- Dictionary V1 rows untouched (only `cefr`/`verification` metadata added to the 98 merged rows — translations verified preserved against pre-import snapshots).
- Lessons (the other session's redesign, already live) verified functional.
- No unrelated features modified; the temp verification student was deleted after testing (progress rows cascade-removed; genuine student rows confirmed intact).

## 6. Remaining issues / notes

1. **Pre-existing `placement-engine` test failure** ("mastery = 60") — unrelated to Vocabulary, present before this release; recommend a separate fix track.
2. Staging legacy API keys remain disabled after the platform rotation (Vercel Preview scope already uses the new publishable key; Production keys unaffected).
3. Academy level naming: `students.level` uses A/A1/B/C while the Vocabulary content uses CEFR A1/A2/B1/B2 — the UI labels levels "D (A1) / A (A2) / B (B1) / C (B2)" bridging both conventions.
