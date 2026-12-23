# Phase 3.1 — Production Release Audit (READ-ONLY, Pre-Approval)

**Date:** 2026-12-07 · **Release commit:** `a2654e4` (origin/release/dashboard-redesign) · **Nothing deployed, imported or modified.**

---

## 1. Content and database architecture

**How the bundle and the database relate:**

| Layer | Contents | Used for |
|---|---|---|
| `content.json` bundle (built into the app) | All **1,678** entries with Uzbek translations, examples, POS, level, topic + subtopic | The student-facing Vocabulary UI (topics, word types, search, learning) — reads **only** the bundle |
| Production `dictionary_entries` | **744** rows (396 Dictionary V1 originals + 348 inserted in Phase 2.0) | Dictionary V1 lookup, unified search RPC, durable curriculum record |
| Production `vocabulary_topics` | 14 rows (12 active + 2 inactive drafts) | Topic structure in the DB |
| Production `vocabulary_entry_topics` | 565 links (original approved entries) | Topic relationships in the DB |
| Production `vocabulary_progress` | 13 rows | Student progress (content-id based, see §2) |

- **In the database today:** the original 565 approved entries (as rows), 12 active topics, 565 topic links.
- **Read directly from the bundle:** all 1,678 entries — including the **1,113 expansion entries that have no Production rows yet**.
- **Why the import is necessary:** the bundle powers the student UI, but the Production database is the durable record — Dictionary V1's unified search (`search_dictionary_unified`) only finds words that exist as rows, topic relationships in the DB cover only the original 565, and cross-environment consistency requires the rows. Without the import, the new curriculum is invisible to Dictionary V1 search and absent from the DB record.

**Duplicate verification:** all 1,113 new headwords were checked against the live 744 Production headwords. **98 collide** — common words (explain, travel, airport, nature…) that already exist as original Dictionary V1 rows but were never part of the approved 565 topic set. The import plan therefore splits into:

- **INSERT 1,015** brand-new rows (zero collisions with the live 744, verified)
- **MERGE 98** existing rows: set `cefr` + `verification` metadata **only** — their Dictionary V1 translations are **preserved** (hard boundary respected)

**Topic relationships:** the import adds **6 new topics** and reactivates `culture-traditions` (it now has entries) → 19 active topics matching the bundle. **Subtopics live in the content bundle by design** (the DB models topic-level links; subtopic navigation is bundle-driven) — all 59 bundle subtopics are structurally valid and tested.

## 2. Student progress safety — evidence

- `vocabulary_progress` schema: PK `(user_id, entry_id)` where `entry_id` is the **content id** (e.g. `B1/B1-001`) — **zero foreign keys to `dictionary_entries`** (verified live: count = 0). The entry import physically cannot affect progress rows.
- Live Production progress: **13 rows, every one with a `B6/…` content-id prefix** (original 565 words).
- New entries use `B7/…`–`B15/…` prefixes → **zero identifier overlap** with existing progress by construction; import statements touch only `dictionary_entries`, `vocabulary_topics`, `vocabulary_entry_topics`.
- Import contains no DELETE or UPDATE of progress; no review history or statistics columns exist outside `vocabulary_progress`.

## 3. Production import safety (prepared, NOT executed)

| Item | Detail |
|---|---|
| Tables affected | `dictionary_entries` (1,015 inserts + 98 metadata updates), `vocabulary_topics` (6 inserts + 1 update), `vocabulary_entry_topics` (~1,113 new links) |
| Insert/update counts | Verified live: 1,015 inserts / 98 merges / 6 topics / 1,678 total links (565 already exist) |
| Conflict handling | `on conflict (lower(english)) do nothing` for entries; `on conflict (slug) do nothing` for topics; `not exists` guard for every link |
| Rollback snapshot | Pre-import id list (744 ids) saved; all 98 merge-rows' prior `cefr`/`verification` snapshotted |
| Rollback procedure | (1) revert the 98 rows' metadata from snapshot, (2) delete inserted rows by exact id list (captured post-import via verification query), (3) deactivate new topics + culture-traditions, (4) delete created links |
| Idempotency | Re-running the import cannot duplicate: entries conflict-do-nothing, links not-exists-guarded — verified by design and by the Phase 2.0 import behaving idempotently |

Artifacts: `phase-3.1-production-import.sql`, `phase-3.1-verification.sql`, `tools-phase-3.1-gen-import.js` (regenerates everything from live data).

## 4. Deployment isolation

- **Vocabulary changes in the release** (`bfd486a`, `a2654e4` + docs `9532227`): 9 batch CSVs, content.json (1,678), build script, `content.js` + `VocabLibraryPage.jsx` (word-type browse + level filter), content tests, docs + screenshots.
- **⚠️ NOT isolated:** `c695f83` — another session's **"feat(lessons): student-facing redesign (open access, 200 lessons)"** is on the release branch and touches `src/features/lessons/*` (≈1,900 lines), `src/components/PdfViewer.jsx`, `src/index.css`, lessons locales. The house deploy script ships the **whole branch**, so a Production deploy today would include the lessons redesign. **Owner decision required:** approve both together, or hold the vocab release until the branch is split.
- Target: Vercel project `dave-english-academy`, branch `release/dashboard-redesign`, deployed via `npm run deploy:production` (clean-worktree script, origin-synced, never the local working directory).
- Build + tests verified at the exact release commit `a2654e4` in a clean worktree: build ✓, vocab chunk contains word-type view + full 1,678 dataset ✓, tests **116/117**.

## 5. Final checklist

| Check | Verdict |
|---|---|
| Bundle/DB architecture documented; 1,113 entries bundle-only; import justified | PASS |
| No duplicates possible (98 collisions identified and converted to metadata-only merges) | PASS |
| 19 topics / 59 subtopics relationships correct (6 topics to add, 1 to reactivate; subtopics bundle-driven by design) | PASS |
| Student progress protected (no FK, prefix isolation, live evidence: 13 rows all B6) | PASS |
| Import prepared with conflict handling, rollback, idempotency | PASS |
| Release build + tests at exact commit | PASS (116/117) |
| Deployment isolation | **FAIL** — unrelated lessons-redesign commit rides on the same release branch |
| Dictionary V1 protection (98 merge rows keep original translations) | PASS |
| Production untouched during audit (read-only queries + local worktree builds only) | PASS |

## Remaining risks

1. **Branch isolation (blocking decision):** the lessons redesign would ship with the Vocabulary release. Options: (a) approve both together, (b) ask the lessons session to confirm its work is release-ready, or (c) split the branch so Vocabulary deploys alone.
2. **Pre-existing placement test failure** (`placement-engine`: "mastery = 60") — present at the currently-deployed Production commit too; unrelated to Vocabulary; recommend a separate fix track.
3. The 98 merged rows will carry Vocabulary `cefr/verified` metadata on Dictionary V1 rows — additive metadata only; translations preserved.

**Audit verdict: PASS with one blocking isolation decision.** Waiting for explicit Production approval.
