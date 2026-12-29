-- Phase 3.1 verification (post-import)
select 'entries total' k, count(*)::text v from public.dictionary_entries
union all select 'approved (cefr+verified)', count(*)::text from public.dictionary_entries where cefr is not null and verification='verified'
union all select 'topics active', count(*)::text from public.vocabulary_topics where is_active
union all select 'topic links', count(*)::text from public.vocabulary_entry_topics
union all select 'links without entry', count(*)::text from public.vocabulary_entry_topics x where not exists (select 1 from public.dictionary_entries de where de.id = x.entry_id)
union all select 'duplicate headwords', count(*)::text from (select lower(english) from public.dictionary_entries group by lower(english) having count(*) > 1) d;
