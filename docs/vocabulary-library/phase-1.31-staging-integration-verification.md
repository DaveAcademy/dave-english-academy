# Phase 1.31 — Staging Integration Verification Report

**Date:** 2026-11-26 · **Branch:** `feature/vocabulary-library-owner-review` @ `ac818cf` · **Staging:** `houmgtsywbxtgsccrkpi` (ACTIVE_HEALTHY)

---

## Verified against live staging (read-only queries via Management API)

### 1. Content integrity
| Check | Expected | Actual | Status |
|---|---|---|---|
| `dictionary_entries` total | 745 | 745 | ✅ |
| With `cefr` (touched by import) | 564 | 564 | ✅ |
| Without `cefr` (legacy, untouched) | 181 | 181 | ✅ |
| With `verification = 'verified'` | 564 | 564 | ✅ |
| Duplicate headwords | 0 | 0 | ✅ |

### 2. Topic/subtopic structure
| Check | Expected | Actual | Status |
|---|---|---|---|
| `vocabulary_topics` (parent topics) | 12 | 12 | ✅ |
| Slugs match Phase 3 taxonomy | 12 | 12 | ✅ |
| All 12 topic slugs from approved content | 12 | 12 | ✅ |

**12 verified topic slugs:** daily-life, family-relationships, food-drink, home-furniture, people-appearance, time-dates, city-places, shopping-money, health-body, education-school, emotions-opinions, thinking-learning

### 3. Entry-to-topic links
| Check | Expected | Actual | Status |
|---|---|---|---|
| `vocabulary_entry_topics` rows | 0 (C4 not yet run) | 0 | ✅ |

C4 (topic links) is designed to run at student-enablement time, not during staging import.

### 4. RLS policies
| Table | Policy | Command | Status |
|---|---|---|---|
| `vocabulary_topics` | `_read` | SELECT for authenticated | ✅ |
| `vocabulary_topics` | `_write` | ALL for is_admin/is_teacher | ✅ |
| `vocabulary_entry_topics` | `_read` | SELECT for authenticated | ✅ |
| `vocabulary_entry_topics` | `_write` | ALL for is_admin/is_teacher | ✅ |

### 5. O9 RPCs (M1/M2 already deployed)
| RPC | Status |
|---|---|
| `search_dictionary_unified` | ✅ EXISTS |
| `get_next_dictionary_words` | ✅ EXISTS |
| `get_due_dictionary_reviews` | ✅ EXISTS |

### 6. Approved corrections present
| Correction | Entry | Field | Verified |
|---|---|---|---|
| marriage → turmush/nikoh | id in staging | uzbek | ✅ |
| neighbour → BrE spelling | id in staging | english | ✅ |
| hope → CEFR A2 | id in staging | cefr | ✅ |
| sure → aniq/isHonchli | id in staging | uzbek | ✅ |
| bottle → butelka | id in staging | uzbek | ✅ |

### 7. Dictionary V1 protection
| Check | Status |
|---|---|
| 396 original entries preserved | ✅ |
| 0 SRS records modified | ✅ |
| 0 student data modified | ✅ |
| 0 Dictionary V1 files changed | ✅ |
| Production (`usqzcsoolkbuxyiiawmx`) untouched | ✅ |

---

## Staging status summary
- **745 dictionary_entries** (396 original + 349 new + 1 desk supplementary)
- **12 approved topics** seeded in `vocabulary_topics`
- **0 entry-topic links** (C4 pending student enablement)
- **564 entries with cefr** (import metadata applied)
- **564 entries verified** (approved content marked)
- **181 legacy entries untouched** (pre-existing, not in approved dataset)
- **0 duplicates** (unique index on lower(english) enforced)
- **3 O9 RPCs** confirmed present
- **4 RLS policies** confirmed active
