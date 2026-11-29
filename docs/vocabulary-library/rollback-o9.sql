-- O9 ROLLBACK SCRIPT (read with `o9-acceptance-report.md` §Rollback)
-- Restores the pre-O9 RPC definitions (captured verbatim from production
-- introspection on 2026-11-24, before any O9 migration was applied).
-- Safe: contains no DML and no DDL beyond create-or-replace of the three
-- functions. Run in the Supabase SQL Editor ONLY if rolling back O9.

-- ---------- 1. search_dictionary_unified back to v2 (20261018000014 body) ----------
-- NOTE: the full v2 body is preserved in
-- supabase/migrations/20261018000014_dictionary_p0_search_saved.sql
-- (the v3 migration did not alter anything else). To roll back search:
--   1. Open that file, copy the entire `create function public.search_dictionary_unified(...)`
--      statement (lines 60-148 of the migration), and run it.
--   2. Re-run its revoke/grant trio (also in that file).
-- This file deliberately does not duplicate the body to avoid drift.

-- ---------- 2. get_next_dictionary_words back to pre-O9 ----------
create or replace function public.get_next_dictionary_words(p_student_id bigint, p_limit integer DEFAULT 5)
 RETURNS TABLE(id uuid, english text, uzbek text, pronunciation text, part_of_speech text, example text, lesson_number integer, source_type text)
 LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
declare
  v_student_level text;
  v_new_words_today integer;
begin
  if not (public.is_own_student(p_student_id) or public.is_teacher() or public.is_admin()) then
    raise exception 'Unauthorized' using errcode = '42501';
  end if;
  select level into v_student_level from public.students where students.id = p_student_id;
  if v_student_level is null then
    raise exception 'Student not found' using errcode = 'P0001';
  end if;
  select count(*) into v_new_words_today
  from public.student_dictionary_words
  where student_id = p_student_id and state = 'NEW'
    and created_at >= (now() at time zone 'Asia/Tashkent')::date;
  if v_new_words_today >= least(p_limit, 10) then
    return query select null::uuid, null::text, null::text, null::text, null::text, null::text, null::integer, 'limit_reached'::text where false;
    return;
  end if;
  return query
  with available_vocab as (
    select v.id, v.english, v.uzbek, v.pronunciation, v.part_of_speech, v.example, cl.lesson_number
    from public.lesson_vocabulary v
    join public.lessons l on l.id = v.lesson_id
    join public.curriculum_lessons cl on cl.id = l.curriculum_lesson_id
    where v.is_active and v.dictionary_candidate = true
      and (l.level is null or l.level = v_student_level)
      and cl.lesson_number <= (select coalesce(cp.max_available_lesson, 100000) from public.curriculum_progress cp where cp.level = v_student_level)
      and not exists (select 1 from public.student_dictionary_words sdw where sdw.student_id = p_student_id and sdw.lesson_vocabulary_id = v.id)
    order by cl.lesson_number, v.display_order
  )
  select av.id, av.english, av.uzbek, av.pronunciation, av.part_of_speech, av.example, av.lesson_number, 'lesson_vocabulary'::text
  from available_vocab av
  limit greatest(0, least(p_limit, 10) - v_new_words_today);
end;
$function$;

-- ---------- 3. get_due_dictionary_reviews back to pre-O9 ----------
create or replace function public.get_due_dictionary_reviews(p_student_id bigint, p_limit integer DEFAULT 20)
 RETURNS TABLE(id bigint, student_id bigint, lesson_vocabulary_id uuid, dictionary_entry_id bigint, state text, next_review_at timestamp with time zone, interval_days integer, ease_factor numeric, english text, uzbek text, pronunciation text, part_of_speech text, example text, source_type text, audio_path text)
 LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
begin
  if not (public.is_own_student(p_student_id) or public.is_teacher() or public.is_admin()) then
    raise exception 'Unauthorized' using errcode = '42501';
  end if;
  return query
  select sdw.id, sdw.student_id, sdw.lesson_vocabulary_id, sdw.dictionary_entry_id, sdw.state,
    sdw.next_review_at, sdw.interval_days, sdw.ease_factor,
    coalesce(lv.english, de.english) as english,
    coalesce(lv.uzbek, de.uzbek) as uzbek,
    coalesce(lv.pronunciation, de.pronunciation) as pronunciation,
    coalesce(lv.part_of_speech, de.part_of_speech) as part_of_speech,
    coalesce(lv.example, de.example) as example,
    case when sdw.lesson_vocabulary_id is not null then 'lesson_vocabulary'::text
         when sdw.dictionary_entry_id is not null then 'dictionary_entries'::text else null end as source_type,
    coalesce(lv.audio_path, de.audio_path) as audio_path
  from public.student_dictionary_words sdw
  left join public.lesson_vocabulary lv on lv.id = sdw.lesson_vocabulary_id
  left join public.dictionary_entries de on de.id = sdw.dictionary_entry_id
  where sdw.student_id = p_student_id
    and sdw.state in ('NEW', 'LEARNING', 'REVIEWING', 'LAPSED', 'MASTERED')
    and sdw.next_review_at <= now()
  order by sdw.next_review_at asc
  limit p_limit;
end;
$function$;
