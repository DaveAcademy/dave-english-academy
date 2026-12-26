-- History-only reconciliation for migrations applied in DB but missing schema_migrations rows.
-- VALIDATED IN STAGING (2026-12-26): inserted 3 rows, no DDL, no data changes.
-- DO NOT RUN ON PROD WITHOUT OWNER APPROVAL. Do not reapply DDL migrations.
--
-- Evidence (prod definition comparison, 2026-12-26):
-- 20261225000000_homework_optional_review_after_finalization: DEPLOYED MATCH (homework_question_finalized def + homework_answers_student_insert policy).
-- 20261226000000_homework_honest_grading: DEPLOYED MATCH (homework_reading_has_keys/grade, normalize_translation_answer, auto_grade_homework_answer, submit_homework_attempt).
-- 20261226000001_homework_empty_stage_unlock: DEPLOYED MATCH (ensure_homework_stage_progress has two-pass re-evaluate/check_homework_stage_completion logic).
-- schema_migrations rows were missing in staging and prod; DDL objects present.
--
-- Staging schema has columns (version,statements,name). Prod may have extra columns (created_by,idempotency_key,rollback) - use prod-shaped insert on prod.

-- STAGING-SHAPE (version,statements,name):
insert into supabase_migrations.schema_migrations(version,name,statements)
values
('20261225000000','homework_optional_review_after_finalization', array['-- history-only reconciliation; DDL already deployed']),
('20261226000000','homework_honest_grading', array['-- history-only reconciliation; DDL already deployed']),
('20261226000001','homework_empty_stage_unlock', array['-- history-only reconciliation; DDL already deployed'])
on conflict (version) do nothing;

-- PROD-SHAPE (if columns exist):
-- insert into supabase_migrations.schema_migrations(version,name,statements,created_by,idempotency_key,rollback)
-- values
-- ('20261225000000','homework_optional_review_after_finalization', array['-- history-only reconciliation; DDL already deployed'], 'manual-history-reconciliation','reconcile-20261225000000',array['-- no-op']),
-- ('20261226000000','homework_honest_grading', array['-- history-only reconciliation; DDL already deployed'], 'manual-history-reconciliation','reconcile-20261226000000',array['-- no-op']),
-- ('20261226000001','homework_empty_stage_unlock', array['-- history-only reconciliation; DDL already deployed'], 'manual-history-reconciliation','reconcile-20261226000001',array['-- no-op'])
-- on conflict (version) do nothing;
