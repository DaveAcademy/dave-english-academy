# Staging Execution Evidence Template

**Project:** `houmgtsywbxtgsccrkpi` · **Completed by:** ___________ · **Date:** ___________

---

## A. Administrator confirmation
- Executed by: ___________
- Role: ___________
- Confirmed staging project reference: ☐ `houmgtsywbxtgsccrkpi`

## B. Stage 0 — Read-only preflight
- **Baseline counts:**
  - `dictionary_entries`: ___________
  - `vocabulary_topics`: ___________
  - `vocabulary_entry_topics`: ___________
  - `lesson_vocabulary`: ___________
- **Classification totals:**
  - MATCH: _____ / 215
  - ID_MISSING: _____
  - WRONG_WORD: _____
- **Non-MATCH records resolved:**
  - TEXT_MATCH: _____ (staging IDs confirmed)
  - CONFLICT: _____ (blocked / resolved: ___________)
  - MISSING: _____ (converted to INSERT / blocked)
- **Exception details:** ___________

## C. Stage 1 — C1 migration
- Migration file: `20261126000001_vocab_library_c1_topics_and_links.sql`
- Execution result: ☐ PASS ☐ FAIL
- Verification queries: ☐ all passed ☐ failures: ___________
- `vocabulary_topics` count: _____ (expect 14)
- `dictionary_entries` new columns confirmed: ☐ cefr ☐ verification ☐ related_words

## D. Stage 2 — Content import
- C2 updates applied: _____ / 215
- C3 inserts applied: _____ / 350
- Topic links created: _____ / 565
- Total entries after import: _____ (expect 565)
- Duplicates: _____ (expect 0)
- Sample entries verified: ___________
- Rollback needed: ☐ No ☐ Yes (reason: ___________)

## E. Stage 3 — O9 migrations
- M1 applied: ☐ Yes ☐ Fail
- M2 applied: ☐ Yes ☐ Fail
- Contract suite: ☐ 33 checks passed ☐ failures: ___________

## F. Stage 4 — Student UAT
| Scenario | Result | Notes |
|---|---|---|
| Browse topics | ☐ PASS ☐ FAIL | |
| Subtopic navigation | ☐ PASS ☐ FAIL | |
| Entry display | ☐ PASS ☐ FAIL | |
| Alternate search | ☐ PASS ☐ FAIL | |
| Sense-level info | ☐ PASS ☐ FAIL | |
| Learn | ☐ PASS ☐ FAIL | |
| Review | ☐ PASS ☐ FAIL | |
| Legacy compat | ☐ PASS ☐ FAIL | |
| Mobile layout | ☐ PASS ☐ FAIL | |
| Permissions | ☐ PASS ☐ FAIL | |

## G. Final acceptance
- All stages completed: ☐ Yes ☐ No (explain: ___________)
- All tests passed: ☐ Yes ☐ No
- O19 may be closed: ☐ Yes ☐ No
- P1/P2 production authorization may be requested: ☐ Yes ☐ No
- Administrator signature: ___________
