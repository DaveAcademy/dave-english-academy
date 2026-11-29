# Reading Release Regression Report — 2026-11-21

**Scope:** validate the frozen Reading implementation (commits `5458d20`, `1f07a3d`, `889aa03`, `38f79aa`) without refactoring. No production access beyond read-only catalog checks; no code changes were required.

## 1. Test suite

| Suite | Result |
|---|---|
| Full repository test suite (69 test files: `node --test <all tests/*.test.mjs>`) | **69/69 PASS** (0 fail, 0 skipped) — includes the 4 Reading suites (schema-isolation, content, model, regression) |
| Reading schema-isolation suite highlights | "never writes protected system: exam_scores / attendance / student_lesson_progress / point_transactions / achievements / online_test_attempts / certificates / game_sessions / students / student points"; "grader/finalize not executable by clients"; "public library readable by authenticated users"; "submit not executable by anon" — all PASS |
| Production build (`npm run build`) | **PASS** (vite + PWA, 164 precache entries, no errors) |

## 2. Migration review (5 files, read)

- **Isolation: CLEAN.** Automated scan of all 5 Reading migrations for writes/references to protected systems (`homework*`, exam_score, attendance, point_transaction, student_lesson_progress, achievement, game_*, online_test, iq_*, placement, payment, student_metric, xp, pet_*, dictionary_*, avatar*): **zero hits**.
- **Object surface:** 36 created objects — 5 `reading_*` tables, `reading_*` indexes/policies, and 14 `reading`-specific functions (`get/start/save/submit/get_attempt/list_my/list_staff_*`, `finalize_reading_attempt`, `grade_reading_answer`, `reading_norm_answer`, `reading_attempt_payload`, `reading_staff_can_read`). **Nothing outside the Reading namespace.**
- **Dynamic verification:** both Reading-migrations-applied and not-applied databases restored from identical verified prod exports show **byte-identical Homework catalogs** (35 RLS policies, all grants, all triggers) — see `docs/READING_AUTH_JWT_VALIDATION_2026-11-21.md` §14.
- Known design note (accepted, not a defect): `reading_answers.question_id ON DELETE RESTRICT` — question deletion is intentionally blocked once answers exist (integrity guard; admin-only table anyway).

## 3. Homework / cross-module independence

- Static: no Homework writes, no FKs into Homework/XP/points/achievements/games/placement from any Reading object; Reading levels (`a1/a2/b1`) are a separate namespace from academy levels (`A/A1/B/C`) and never modify `students.level`, groups, points, or XP (verified in migration text and by the schema-isolation test suite).
- Dynamic: Homework catalog A/B diff identical (above).
- Frontend: Reading adds 3 lazy routes + nav entries only; C2 diff (22 insertions) touches no Homework component, route, or locale key.

## 4. Navigation, locales, student & staff interfaces

- Student: `/reading` + `/reading/:exerciseId` (PortalNav entry, `BookOpenText` icon). Staff: `/reading-analytics` (teacher Nav entry, teaching section; visible to teachers/admins via Nav sections; backend authorization enforced by `list_reading_*` RPCs regardless of UI — verified 76/76 in the Auth/JWT validation).
- i18n: `en/reading.json` + `uz/reading.json` registered under the `reading` namespace; nav labels added in both languages; build resolves all imports.
- All three pages implement loading, error, and (library) empty states, `aria`/`role`/`alt` markers, and i18n throughout.

## 5. Hygiene

- `src/features/reading/**`: **no** TODO/FIXME, no `console.log`, no credential-like strings, no test-only credentials (automated scan: NONE).
- No unfinished development code in the committed surface; seed scripts are content generators, not runtime code.

## 6. Defects found

**None.** No fix was necessary; the implementation passed every static, dynamic, and regression check without modification.

## 7. Verdict

**Reading regression & release validation: PASS.** The frozen implementation is release-ready from a code/test perspective; the remaining deployment gates are non-code (migration-history workflow activation, recovery rehearsal, Auth gateway validation optionality, and owner approval).
