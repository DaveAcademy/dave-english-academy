-- O9 M1: search_dictionary_unified v3 - alternate-translation support.
-- Additive change only: same signature, same ranking order for primary
-- matches, three new return columns (alternate_translations, usage_note,
-- matched_on). Re-applies the revoke/grant trio because the drop wipes
-- them (pattern of 20261018000014).

drop function if exists public.search_dictionary_unified(text, integer);

create function public.search_dictionary_unified(p_query text, p_limit integer default 20)
returns table (
  id uuid, english text, uzbek text, pronunciation text, part_of_speech text,
  example text, example_uzbek text, source_type text, lesson_number integer,
  audio_path text, entry_id bigint,
  alternate_translations text[], usage_note text, matched_on text
)
language sql
security definer
set search_path = 'public'
as $function$
  with q as (
    select nullif(btrim(lower(p_query)), '') as t
  ),
  e as (
    select t,
      replace(replace(replace(t, '\', '\\'), '%', '\%'), '_', '\_') as pat
    from q
  )
  select s.id, s.english, s.uzbek, s.pronunciation, s.part_of_speech,
    s.example, s.example_uzbek, s.source_type, s.lesson_number,
    s.audio_path, s.entry_id,
    s.alternate_translations, s.usage_note, s.matched_on
  from (
    select lv.id, lv.english, lv.uzbek, lv.pronunciation, lv.part_of_speech,
      lv.example, null::text as example_uzbek,
      'lesson_vocabulary'::text as source_type, cl.lesson_number,
      lv.audio_path, null::bigint as entry_id,
      null::text[] as alternate_translations,
      null::text as usage_note,
      case
        when lower(lv.english) = e.t
          or lv.english ilike e.pat || '%' escape '\'
          or lv.english ilike '%' || e.pat || '%' escape '\'
          or public.similarity(lv.english, e.t) > 0.3 then 'english'
        else 'uzbek'
      end as matched_on,
      case
        when lower(lv.english) = e.t or lower(lv.uzbek) = e.t then 0
        when lv.english ilike e.pat || '%' escape '\'
          or lv.uzbek ilike e.pat || '%' escape '\' then 1
        when public.similarity(lv.english, e.t) > 0.3
          or public.similarity(lv.uzbek, e.t) > 0.3 then 2
        else 3
      end as rnk
    from public.lesson_vocabulary lv
    join public.lessons l on l.id = lv.lesson_id
    join public.curriculum_lessons cl on cl.id = l.curriculum_lesson_id,
      e
    where lv.is_active
      and e.t is not null
      and (
        lv.english ilike '%' || e.pat || '%' escape '\'
        or lv.uzbek ilike '%' || e.pat || '%' escape '\'
        or public.similarity(lv.english, e.t) > 0.3
        or public.similarity(lv.uzbek, e.t) > 0.3
      )
    union all
    select gen_random_uuid(), de.english, de.uzbek, de.pronunciation,
      de.part_of_speech, de.example, de.example_uzbek,
      'dictionary_entries'::text as source_type, null::integer as lesson_number,
      de.audio_path, de.id as entry_id,
      de.alternate_translations,
      de.usage_note,
      case
        when lower(de.english) = e.t
          or de.english ilike e.pat || '%' escape '\'
          or de.english ilike '%' || e.pat || '%' escape '\'
          or public.similarity(de.english, e.t) > 0.3 then 'english'
        when lower(de.uzbek) = e.t
          or de.uzbek ilike e.pat || '%' escape '\'
          or de.uzbek ilike '%' || e.pat || '%' escape '\'
          or public.similarity(de.uzbek, e.t) > 0.3 then 'uzbek'
        else 'alternate'
      end as matched_on,
      case
        when lower(de.english) = e.t or lower(de.uzbek) = e.t
          or exists (
            select 1 from unnest(de.alternate_translations) a
            where lower(a) = e.t
          ) then 0
        when de.english ilike e.pat || '%' escape '\'
          or de.uzbek ilike e.pat || '%' escape '\'
          or exists (
            select 1 from unnest(de.alternate_translations) a
            where a ilike e.pat || '%' escape '\'
          ) then 1
        when public.similarity(de.english, e.t) > 0.3
          or public.similarity(de.uzbek, e.t) > 0.3
          or exists (
            select 1 from unnest(de.alternate_translations) a
            where public.similarity(a, e.t) > 0.3
          ) then 2
        else 3
      end as rnk
    from public.dictionary_entries de, e
    where e.t is not null
      and (
        de.english ilike '%' || e.pat || '%' escape '\'
        or de.uzbek ilike '%' || e.pat || '%' escape '\'
        or public.similarity(de.english, e.t) > 0.3
        or public.similarity(de.uzbek, e.t) > 0.3
        or exists (
          select 1 from unnest(de.alternate_translations) a
          where a ilike '%' || e.pat || '%' escape '\'
            or public.similarity(a, e.t) > 0.3
        )
      )
  ) s
  order by s.rnk, s.english
  limit p_limit;
$function$;

revoke execute on function public.search_dictionary_unified(text, integer) from anon;
revoke execute on function public.search_dictionary_unified(text, integer) from public;
grant execute on function public.search_dictionary_unified(text, integer) to authenticated;
