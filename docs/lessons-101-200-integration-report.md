# Integration & Testing Report — Lessons 101–200

**Date:** 2026-11-30 · **Repo:** `dave-english-academy-github` (branch
`feature/vocabulary-library-owner-review`) · **Production writes:** **NONE**
(read-only SELECTs only, per the explicit no-production-changes constraint).

## 1. What was integrated (repo-level, ready for authorized rollout)

| Artifact | Location |
|---|---|
| Master curriculum plan (source of truth for 101–200) | `docs/curriculum-plan-lessons-101-200.md` |
| Phase-1 audit of lessons 1–100 | `docs/curriculum-audit-lessons-1-100.md` |
| Lesson content (100 lessons, schema-compatible) | `lesson-library/data/lesson101.json … lesson200.json` |
| Built HTML (locked template) | `lesson-library/lessons/lesson101.html … lesson200.html` |
| Print-ready PDFs (headless Chrome, `make-pdf.cjs`) | `lesson-library/pdf/Lesson_101_*.pdf … Lesson_200_*.pdf` |
| Schema migration (widen checks + insert 100 `curriculum_lessons` rows) | `supabase/migrations/20261130000001_curriculum_lessons_101_200.sql` |
| Production import tool (dry-run default, `--apply` gated) | `lesson-library/import-lessons-101-200.cjs` |
| QC + verification tooling | `lesson-library/audit-duplication.cjs`, `audit-lessons-1-100.cjs`, `check-json.cjs`, `fix-x.cjs`, `verify-expansion.cjs`, `gen-migration-101-200.cjs` |
| Reports | this file, `docs/lessons-101-200-duplication-audit.md`, `docs/lessons-101-200-quality-control-report.md` |
| Permanent rules updated to 200-lesson curriculum | `CLAUDE.md` (master rule, four-skill progression, design lock, validation rule), `docs/CURRICULUM.md` §3 |

## 2. How the existing system is preserved

**Lessons 1–100 are untouched — verified three ways:**

1. **Local files:** `git status` shows zero modifications under
   `lesson-library/lessons`, `lesson-library/pdf`, `lesson-library/data`
   for anything ≤ 100 (the builder now writes only lessons ≥ 101 by default;
   a `BUILD_FROM` env var exists for deliberate full rebuilds).
2. **Production rows:** `lesson-library/verify-expansion.cjs` re-reads all
   `curriculum_lessons` (1–100), linked `lessons` rows and all 938
   `lesson_vocabulary` rows from production and compares every field against
   a baseline snapshot taken at audit start:
   `prod curriculum 1-100: identical · lessons rows: identical · vocab: identical`.
3. **No code paths changed for 1–100:** the builder change is additive
   (skip-list default), the migration touches only the two numeric CHECK
   constraints on `curriculum_lessons` (widening `1..120 → 1..200`,
   `1..12 → 1..24`) and inserts new rows with `on conflict do nothing`.

**Student/teacher/exam/homework impact analysis:**

| System | Effect of 101–200 rollout |
|---|---|
| Lesson Hub / My Lessons | New lessons appear automatically once `lessons` rows exist (lists are DB-driven, ordered by `curriculum_lessons.lesson_number`). Month grouping renders "Month 11"…"Month 20" via the existing `monthN` i18n key — no UI change needed. |
| Lesson access gating | Today's `20261130000000` migration already opens lesson PDFs to all students; new lessons are therefore readable as soon as they are imported. The game-vocabulary gate (`student_unlocked_lesson_number`, pace/cap based) is unchanged — 101–200 vocabulary flows into games only as teachers raise pace/caps, exactly like lessons 51–100 did. |
| Homework / exams | Reference lessons by number/FK; new lessons are purely additive. Nothing renumbers (lesson numbers 101–200 are new, never reused). |
| Progress tracking | `student_lesson_progress` rows for new lessons are created by normal student activity; `curriculum_progress` rows for levels are untouched. |
| Vocabulary games & dictionary | All RPCs derive content from `lesson_vocabulary` joined through `lessons.curriculum_lesson_id`; new lessons add ~1,000 words to the pool through the same join. No RPC hardcodes a lesson ceiling (verified by grep over migrations). |
| PDF storage | New PDFs upload to the standard `attachments/lesson-pdfs/{lesson_id}/` branch; storage policies are folder-scoped and unchanged. |

## 3. Rollout runbook (requires owner authorization — NOT executed)

```bash
# 1. Apply the migration (any Supabase SQL runner / dashboard):
#    supabase/migrations/20261130000001_curriculum_lessons_101_200.sql
#    - widens curriculum_lessons checks (lesson_number 1..200, month 1..24)
#    - inserts 100 curriculum_lessons rows (idempotent)

# 2. Dry-run the import (no writes):
node lesson-library/import-lessons-101-200.cjs

# 3. Apply the import (creates lessons rows, uploads 100 PDFs, loads ~1,000 vocab rows):
node lesson-library/import-lessons-101-200.cjs --apply

# 4. Verify (read-only):
node lesson-library/verify-expansion.cjs
```

Safety properties of the import: refuses to run before the migration is
applied; verifies all 100 curriculum titles match the library; refuses on
any pre-existing 101–200 rows (no silent overwrites); touches only
curriculum numbers ≥ 101; uploads PDFs with `upsert: false`.

## 4. Testing performed

| Test | Result |
|---|---|
| Content validation per batch (`build.cjs` validate: goals/vocab/practice/quiz/homework/teacher/band rules) | PASS ×10 batches (failures found were fixed before proceeding — see QC report §5) |
| JSON schema sanity per batch (`check-json.cjs`) | PASS (101–200 all valid) |
| HTML build | 171 lessons rendered (30–200); 1–100 files byte-identical (line-ending-only diffs were detected and reverted before the guard was added) |
| PDF generation | 200/200 PDFs (100 existing untouched + 100 new) |
| Duplication audit vs 1–100 | 2 title flags, both reviewed and judged intentional (fixed structural pattern + formal debate deepening); 0 grammar repeats; 0 vocab-list recycling |
| Structural QC | 69/69 normal lessons full four-skill + grammar; 31/31 workshop/speaking lessons consolidate-only; every lesson has UZ subtitle/translations and teacher answer keys |
| Import dry-run against production | Gate works: refuses with clear message because curriculum rows 101–200 are absent (migration not applied); zero writes performed |
| 1–100 unchanged verification | PASS (see §2) |
| 101–200 rollout-state check | PASS: not yet rolled out (0 rows in production) — awaiting authorization |
| Frontend compatibility scan | No hardcoded lesson-count limits in `src/` (grep-verified); month labels, ordering, progress %, recommendation engine all derive from DB data |

## 5. STAGING ROLLOUT — EXECUTED (2026-12-01)

Owner authorized staging-only rollout (`houmgtsywbxtgsccrkpi`). Production
(`usqzcsoolkbuxyiiawmx`) was never written to.

| Step | Result |
|---|---|
| Migration `20261130000001` applied to staging | ✅ constraints widened (lesson_number 1..200, month 1..24); 100 curriculum rows inserted; ledger recorded |
| Curriculum 1–100 preservation | ✅ 27 pre-existing staging rows byte-identical after migration (before/after diff); students (13), progress (4) untouched |
| Lessons 1–100 titles drift repair | ✅ staging's 4 stale rows (L9/10/19/20 still "Review/Test") aligned to production's authoritative real-lesson titles |
| 1–100 curriculum backfill on staging | ✅ 73 missing rows inserted from the production snapshot → staging now carries **all 200 curriculum slots, no gaps** |
| Import (dry-run → `--apply`, then `--resume`) | ✅ 100 `lessons` rows, 100/100 PDFs uploaded to `attachments/lesson-pdfs/{id}/`, 880 vocabulary rows |
| Pre-existing staging lessons rows (4) | ✅ byte-identical after import |
| Storage verification | ✅ 100/100 objects listed per lesson folder; L101 downloaded (1,490,324 bytes, %PDF) |
| Access verification (`verify-access.cjs`) | ✅ students at levels A, A1, B, C all: see curriculum 1..200, `can_read_lesson_pdf` = true for every teaching instance (no denials), download PDFs from 101–200. (The brief's "Level D" maps to the DB's fourth level, A1.) Additive per-level test accounts `exp200.level-{a,a1,b,c}@example.com` were created for this. |
| Vercel **Preview** deployment | ✅ `https://dave-english-academy-7g454nccj-student-management-system2.vercel.app` (dpl_DtxeHMr9LkUmJv92puChnhE7My2j, target: preview) from commit `3e47537` (branch `feature/vocabulary-library-owner-review`, includes `eeaddad` access fix) |
| Preview → staging wiring | ✅ deployed JS bundle references `houmgtsywbxtgsccrkpi` and contains **no** production URL |
| Authenticated browser journey (Playwright + real Chrome) | ✅ login → portal (104 lessons) → Lesson Hub shows L101–L200 → open Lesson 101 (#101 Money and Banking, vocabulary visible) → PDF downloads from staging storage (HTTP 200, application/pdf, %PDF) → refresh retains session/access |
| Existing features on Preview | ✅ /my-homework, /my-exams, /dictionary, /vocab-library, /my-ranking all render with zero page errors |

Importer hardening added during rollout: `--ref <projectRef>` is required
(production ref blocked without `--allow-production`); `--resume` backfills
only missing PDFs/vocabulary and never rewrites existing rows.

## 6. Known notes & limitations

1. **Production rollout remains pending owner authorization** (production is
   a separate project, `usqzcsoolkbuxyiiawmx`; §3 is the exact procedure once
   approved — the importer will require `--allow-production` there).
2. **Lessons 1–29 have no HTML source in the repo** (pre-generator era);
   their PDFs and DB vocabulary are authoritative and were included in the
   audit and baseline snapshot, not modified.
3. **Uzbek final read-through recommended** before student release: 100
   subtitle lines, style-consistent and machine-scanned clean, but a native
   pass is cheap insurance (QC report §7).
4. **Listening sections** follow the existing pattern: teacher reads the
   included script aloud (or attaches a QR/external audio link). No audio
   files were produced — same as lessons 30–100.
5. `docs/curriculum-plan-lessons-21-120-proposed.md` retains its historical
   name (it covers 1–100 despite the filename); `CLAUDE.md` and
   `docs/CURRICULUM.md` now point to both documents explicitly.
6. Working tree contains unrelated pre-existing artifacts (e.g. `C?`
   directory, reading-deploy docs); nothing outside the 101–200 scope was
   modified beyond the two doc updates and builder/generator changes listed
   in §1.
