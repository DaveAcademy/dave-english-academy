-- PRODUCTION ROLLBACK for prod-open-all-lessons-PRODUCTION.sql (prepared, NOT executed).
-- Restores the EXACT prior function bodies (captured live from pg_proc on
-- usqzcsoolkbuxyiiawmx before the fix). Removes the ledger entry. Transactional.

begin;

create or replace function public.can_read_lesson_pdf(p_lesson_id bigint)
 returns boolean
 language sql
 stable security definer
 set search_path to 'public'
as $function$
  select exists (
    select 1
    from public.lessons l
    join public.students s on s.profile_id = auth.uid()
    left join public.curriculum_lessons cl on cl.id = l.curriculum_lesson_id
    left join public.curriculum_progress cp on cp.level = s.level
    where l.id = p_lesson_id
      and (l.level is null or l.level = s.level)
      and (cl.lesson_number is null or cl.lesson_number <= coalesce(cp.max_available_lesson, 100000))
  );
$function$;

create or replace function public.can_read_lesson_vocabulary(p_lesson_id bigint)
 returns boolean
 language sql
 stable security definer
 set search_path to 'public'
as $function$
  select exists (
    select 1
    from public.lessons l
    join public.students s on s.profile_id = auth.uid()
    where l.id = p_lesson_id
      and (l.level is null or l.level = s.level)
  );
$function$;

delete from supabase_migrations.schema_migrations where version = '20261130000000';

commit;
