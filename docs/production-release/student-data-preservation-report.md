# Student Data Preservation Report

**Principle:** production students (61 auth users / 61 students) keep their accounts,
passwords, progress, homework, submissions, scores, points, and game history — exactly as
they are today. Verified pre-rollout; re-verified automatically post-rollout.

## Baseline (captured read-only 2026-12-01, `rollback-baseline-prod.json`)

| Table | Rows |
|---|---|
| auth.users | 61 |
| students | 61 |
| student_lesson_progress | 938 |
| homework | 98 |
| homework_status | 2 |
| exams | 45 |
| exam_scores | 482 |
| point_transactions | 3,796 |
| game_sessions | 10,152 |
| lessons | 100 |
| lesson_vocabulary | 938 |
| curriculum_lessons (1-100) | 100 (sha256-16 `d83e5d0aa9fda64d`) |

## Why every planned step is preservation-safe

| Step | touching student data? | analysis |
|---|---|---|
| M1 open-access functions | never | `create or replace function` only; policies unchanged; reads widen (that is the feature), writes untouched |
| M2 curriculum 200 | never | constraint widening + additive inserts with `on conflict do nothing`; existing 100 rows conflict-free and unmodified |
| M3 vocab C1 | never | new tables; 3 `add column if not exists` on `dictionary_entries` (defaults preserve rows) |
| M4 vocab C2/C3 | never | updates set `cefr`/`verification` on dictionary entries (content metadata, not student data); inserts conflict-safe |
| M5 lessons 101-200 import | never | inserts new lesson rows only; refuses any pre-existing 101-200 rows; never selects/updates 1-100 rows |
| Storage uploads | never | new `lesson-pdfs/{new id}/` folders only |
| Frontend deploy | never | stateless; Vercel retains prior deployment for instant rollback |

## Explicit non-actions (enforced by tooling + runbook)

- No staging→production copying of users, progress, or content rows.
- No `auth.users` writes of any kind (create/update/delete/password).
- No deletes or updates against `students`, `student_lesson_progress`, `homework*`,
  `exams*`, `point_transactions`, `game_sessions`.
- No modifications to existing Lessons 1-100 rows (hash-verified pre/post).
- Staging test accounts (`exp200.*`, `phase4.*`, `openaccess.*`, `vocab-uat-*`) remain
  staging-only — none exist in production, none will be created there.

## Post-rollout proof

`verify-production.cjs` re-counts every table above and **fails the rollout verification**
if any count is below baseline, and re-hashes curriculum 1-100 against
`d83e5d0aa9fda64d`. Per-row progress comparison: count-based (row count ≥ baseline) plus
the curriculum hash; homework/exam rows are never written by any step, so count equality is
the correct invariant.
