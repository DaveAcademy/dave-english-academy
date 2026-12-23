-- C1 post-migration verification queries (run in the SQL Editor after applying
-- 20261126000001). Every query must return the expected result before import.

-- 1. Tables exist with correct columns
select column_name from information_schema.columns
where table_name = 'vocabulary_topics' order by ordinal_position;
-- expect: id, parent_id, slug, name_en, name_uz, description, description_uz, icon, display_order, is_active, created_at, updated_at

-- 2. Topics seeded (12)
select count(*) as topic_count from public.vocabulary_topics where parent_id is null;
-- expect: 12

-- 3. RLS enabled
select tablename, rowsecurity from pg_tables
where tablename in ('vocabulary_topics', 'vocabulary_entry_topics');
-- expect: rowsecurity = true for both

-- 4. dictionary_entries new columns
select column_name from information_schema.columns
where table_name = 'dictionary_entries' and column_name in ('cefr', 'verification', 'related_words');
-- expect: 3 rows
