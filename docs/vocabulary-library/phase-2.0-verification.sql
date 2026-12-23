-- Phase 2.0 verification (run on the target environment after import)
select 'dictionary_entries total' as check, count(*)::text as value from public.dictionary_entries
union all
select 'entries with cefr (imported)', count(*)::text from public.dictionary_entries where cefr is not null
union all
select 'entries verified', count(*)::text from public.dictionary_entries where verification = 'verified'
union all
select 'vocabulary_topics', count(*)::text from public.vocabulary_topics
union all
select 'entry-topic links', count(*)::text from public.vocabulary_entry_topics
union all
select 'entries with corrupted uzbek (?)', count(*)::text from public.dictionary_entries where uzbek like '%?%'
union all
select 'approved entries missing a topic link', count(*)::text from public.dictionary_entries de where de.cefr is not null and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id)
union all
select 'duplicate headwords', count(*)::text from (select lower(english) from public.dictionary_entries group by lower(english) having count(*) > 1) d;
