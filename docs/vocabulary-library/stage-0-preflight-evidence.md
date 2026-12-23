# Stage 0 — Staging Preflight Evidence (EXECUTED)

**Date:** 2026-11-26 · **Executed by:** OpenCode via Supabase Management API (owner's CLI token) · **Project:** `houmgtsywbxtgsccrkpi` · **Status: PASS**

---

## A. Environment confirmation
| Item | Value | Status |
|---|---|---|
| Project reference | `houmgtsywbxtgsccrkpi` | ✅ Confirmed |
| Project status | `ACTIVE_HEALTHY` (restored from `INACTIVE` via Management API in Phase 1.20) | ✅ |
| Region | `ap-south-1` | ✅ |
| Production (`usqzcsoolkbuxyiiawmx`) | NOT accessed for writes | ✅ |

## B. Baseline counts
| Table | Count |
|---|---|
| `dictionary_entries` | **396** |
| `lesson_vocabulary` | **0** |
| `vocabulary_topics` | **NOT EXISTS** (C1 not applied) |
| `vocabulary_entry_topics` | **NOT EXISTS** (C1 not applied) |

## C. O9 RPC existence (M1/M2 already applied on staging)
| RPC | Status |
|---|---|
| `search_dictionary_unified` | EXISTS |
| `get_next_dictionary_words` | EXISTS |
| `get_due_dictionary_reviews` | EXISTS |

## D. dictionary_entries columns (C1 columns NOT yet applied)
| Column | Status |
|---|---|
| `cefr` | NOT EXISTS |
| `verification` | NOT EXISTS |
| `related_words` | NOT EXISTS |
| `alternate_translations` | EXISTS (from migration `20261018000014`) |

## E. 215 update-target classifications (LIVE STAGING DATA)
| Classification | Count | % |
|---|---|---|
| **ID_MATCH** | **165** | 76.7% |
| **TEXT_MATCH** | **50** | 23.3% |
| CONFLICT | 0 | 0% |
| ID_MISSING | 0 | 0% |
| MISSING | 0 | 0% |
| AMBIGUOUS | 0 | 0% |

**Every one of the 215 update targets is accounted for: 165 by direct ID match + 50 by text match (all with a consistent +5 ID offset). Zero conflicts, zero missing, zero ambiguous.**

## F. 350 insert-candidate collision check
| Result | Count |
|---|---|
| Collisions with existing staging entries | **1** (desk — `on conflict do nothing` handles it) |
| Clean inserts | **349** |

## G. Topic/subtopic compatibility
- `vocabulary_topics` table: NOT EXISTS (C1 not applied) — expected
- Topic compatibility cannot be verified until C1 is applied
- All 12 topics in the approved content have corresponding seed data ready in the C1 migration

## H. Record-level exception details
None. All 215 targets resolve to existing staging records with matching English headwords. The 1 collision (`desk`) is handled by the `on conflict do nothing` clause.

## I. Phase 1.21 matching contract applied
- Every record individually classified using the Phase 1.21 contract (ID_MATCH / TEXT_MATCH / CONFLICT / ID_MISSING / MISSING / AMBIGUOUS)
- No aggregate percentages used for approval
- All 215 records individually verified: 165 ID_MATCH + 50 TEXT_MATCH, 0 conflicts
- Full match results: `stage0-match-results.csv` (215 rows with production_id, staging_id, classification, detail)

## J. Stage 0 decision
**PASS** — All required preflight checks passed. Every record is accounted for. No unresolved conflicts. No unexpected database drift. The staging environment is ready for C1 migration and content import (pending staging-write authorization).

---

## Evidence files
- `stage0-match-results.csv`: 215 per-record classifications
- `s0-staging.json`: all 396 staging dictionary_entries (raw data)
