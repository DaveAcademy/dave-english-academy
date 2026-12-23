-- Vocabulary Library: the approved dataset (O8-closed) contains exactly 12
-- topics. C1's seed included 2 extra topics (culture-traditions, media-arts)
-- from an earlier draft taxonomy that content.json does not use. They carry
-- no entry links; deactivate them rather than delete (reversible: flip
-- is_active back if a future approved dataset reintroduces them).

update public.vocabulary_topics set is_active = false
where slug in ('culture-traditions', 'media-arts')
  and not exists (select 1 from public.vocabulary_entry_topics x where x.topic_id = vocabulary_topics.id);
