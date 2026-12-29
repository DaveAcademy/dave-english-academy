-- Phase 2.0 C4: entry <-> topic links for all approved entries (environment-agnostic).
-- Resolves dictionary_entries.id by unique lower(english), vocabulary_topics.id by slug.
-- Topic assignments come from content.json (authoritative).
-- Idempotent: skips already-linked pairs. Run AFTER C1 + C2/C3.

begin;

insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'family' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'mother' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'father' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'parents' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'brother' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'sister' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'grandmother' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'grandfather' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'son' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'daughter' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'child' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'baby' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'wife' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'husband' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'aunt' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'uncle' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'cousin' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'relative' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'twins' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'wedding' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'bride' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'groom' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'marriage' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'married' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'get married' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'divorce' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'engagement' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'single' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'love' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'mother-in-law' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'father-in-law' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'friend' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'best friend' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'classmate' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'neighbor' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'meet' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'friendly' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'birth' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'childhood' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'grow up' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'adult' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'teenager' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'elderly' and t.slug = 'family-relationships'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'room' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'kitchen' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'bedroom' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'bathroom' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'living room' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'hallway' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'balcony' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'garden' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'yard' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'stairs' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'floor' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'roof' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'wall' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'door' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'window' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'furniture' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'table' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'chair' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'bed' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'sofa' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'wardrobe' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'shelf' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'mirror' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'carpet' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'curtain' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'desk' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'lamp' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'fridge' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'stove' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'washing machine' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'television' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'kettle' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'towel' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'blanket' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'pillow' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'key' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'house' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'apartment' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'rent' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'landlord' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'apple' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'banana' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'orange' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'grape' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'watermelon' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'melon' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'tomato' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'carrot' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'cucumber' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'potato' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'cabbage' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'garlic' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'bread' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'rice' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'meat' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'chicken' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'fish' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'egg' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'soup' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'salad' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'cheese' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'butter' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'sugar' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'salt' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'plov' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'noodles' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'snack' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'breakfast' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'lunch' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'dinner' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'meal' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'cook' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'delicious' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'boil' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'fry' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'bake' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'cut' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'taste' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'recipe' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'menu' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'waiter' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'order' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'bill' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'hungry' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'thirsty' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'full' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'cafe' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'water' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'tea' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'coffee' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'milk' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'drink' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'juice' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'lemonade' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'mineral water' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'soft drink' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'beer' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'wine' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'glass' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'cup' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'bottle' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'ice' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'wake up' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'get up' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'get dressed' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'wash' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'brush' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'shower' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'go to bed' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'sleep' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'dream' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'rest' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'hurry' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'forget' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'remember' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'start' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'finish' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'help' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'wait' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'chores' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'clean' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'tidy up' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'make the bed' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'wash the dishes' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'laundry' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'iron' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'sweep' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'rubbish' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'take out the rubbish' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'water the plants' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'feed' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'free time' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'relax' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'watch' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'listen' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'play' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'read' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'walk' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'visit' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'invite' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'hobby' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'go out' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'enjoy' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'usually' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'always' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'often' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'sometimes' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'never' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'rarely' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'routine' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'early' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'late' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'busy' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'tired' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'on time' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'head' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'hair' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'face' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'eye' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'ear' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'nose' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'mouth' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'tooth' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'hand' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'arm' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'leg' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'foot' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'finger' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'knee' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'tall' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'short' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'young' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'old' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'beautiful' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'handsome' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'strong' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'weak' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'glasses' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'beard' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'smile' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'kind' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'funny' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'smart' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'quiet' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'serious' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'shy' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'lazy' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'honest' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'polite' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'brave' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'generous' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'man' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'woman' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'name' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'time' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'clock' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'hour' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'minute' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'midnight' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'today' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'tomorrow' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'yesterday' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'now' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'soon' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'morning' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'afternoon' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'evening' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'night' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'day' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'week' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'month' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'year' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'monday' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'tuesday' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'wednesday' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'thursday' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'friday' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'saturday' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'sunday' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'weekend' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'birthday' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'calendar' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'date' and t.slug = 'time-dates'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'oven' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'microwave' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'vacuum cleaner' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'air conditioner' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'fan' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'heater' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'dishwasher' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'soap' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'comb' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'toothbrush' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'plate' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'bowl' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'spoon' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'fork' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'knife' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'neighborhood' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'tenant' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'deposit' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'furnished' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'move in' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'utilities' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'flatmate' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'live' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'pour' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'mix' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'add' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'heat' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'ingredient' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'change' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'close' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'free' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'like' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'party' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'proud' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'subject' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'reading' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'tip' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'reserve' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'customer' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'dessert' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'napkin' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'hospital' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'restaurant' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'library' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'bank' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'hotel' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'mosque' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'cinema' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'office' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'building' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'factory' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'station' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'park' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'playground' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'street' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'road' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'bridge' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'corner' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'between' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'opposite' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'near' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'left' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'right' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'straight' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'map' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'city' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'town' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'village' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'square' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'market' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'traffic' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'bus stop' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'parking' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'noise' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'crowd' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'center' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'money' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'pay' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'cash' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'card' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'account' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'buy' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'sell' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'receipt' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'discount' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'sale' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'cheap' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'expensive' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'price' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'cost' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'spend' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'rich' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'poor' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'shop' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'store' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'supermarket' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'mall' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'bakery' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'pharmacy' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'shopping' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'bag' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'basket' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'online' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'website' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'delivery' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'thin' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'hardworking' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'boy' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'girl' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'people' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'kid' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'human' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'couple' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'stranger' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'guest' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'generation' and t.slug = 'people-appearance'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'health' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'sick' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'healthy' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'fever' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'cold' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'cough' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'headache' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'pain' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'hurt' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'illness' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'allergy' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'disease' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'medicine' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'pill' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'dentist' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'ambulance' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'emergency' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'operation' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'checkup' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'treatment' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'doctor' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'nurse' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'patient' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'clinic' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'blood' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'exercise' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'diet' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'fit' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'weight' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'smoke' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'vitamin' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'school' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'teacher' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'classroom' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'class' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'lesson' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'homework' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'student' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'pencil' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'pen' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'book' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'notebook' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'page' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'break' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'study' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'learn' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'teach' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'practice' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'question' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'answer' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'knowledge' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'skill' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'write' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'math' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'history' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'science' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'exam' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'test' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'grade' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'mark' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'pass' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'fail' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'result' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'university' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'college' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'lecture' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'professor' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'happy' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'sad' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'angry' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'afraid' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'worried' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'surprised' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'excited' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'calm' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'nervous' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'cry' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'laugh' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'hate' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'hope' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'lonely' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'bored' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'feel' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'feeling' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'mood' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'opinion' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'agree' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'disagree' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'wrong' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'true' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'sure' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'maybe' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'of course' and t.slug = 'emotions-opinions'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'think' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'understand' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'know' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'mind' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'memory' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'clever' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'idea' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'problem' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'solution' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'decide' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'choose' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'try' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'solve' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'reason' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'creative' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'imagine' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'curious' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'guess' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'invent' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'discover' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'internet' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'app' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'cart' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'surgeon' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'x-ray' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'ward' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'traffic light' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'suburb' and t.slug = 'city-places'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'recover' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'injection' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'prescription' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'painkiller' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'gym' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'workout' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'hygiene' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'worth' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'afford' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'bookshop' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'wallet' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'coin' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'credit card' and t.slug = 'shopping-money'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'sneeze' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'dizzy' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'injury' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'revise' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'go' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'come' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'take' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'give' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'make' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'put' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'sit' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'stand' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'open' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'bring' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'see' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'look' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'say' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'tell' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'ask' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'eat' and t.slug = 'food-drink'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'run' and t.slug = 'health-body'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'home' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'gate' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'ceiling' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'picture' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'box' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'phone' and t.slug = 'home-furniture'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'job' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'thing' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'thank you' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'sorry' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'excuse me' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'you''re welcome' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'goodbye' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'good morning' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'good night' and t.slug = 'daily-life'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'what' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'where' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'when' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'why' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'who' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'how' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'which' and t.slug = 'education-school'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'because' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'but' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'and' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'or' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'so' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);
insert into public.vocabulary_entry_topics (entry_id, topic_id, is_primary)
select de.id, t.id, true
from public.dictionary_entries de, public.vocabulary_topics t
where lower(de.english) = 'if' and t.slug = 'thinking-learning'
  and not exists (select 1 from public.vocabulary_entry_topics x where x.entry_id = de.id and x.topic_id = t.id);

commit;
