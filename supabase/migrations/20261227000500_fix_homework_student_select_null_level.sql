-- Allow independent (null-level) students with a student row (any status) to read global
-- (level IS NULL) homework. Gates on having a student row, preserving prod's scope for
-- leveled students (any status) while adding null-level students. Uses SECURITY DEFINER
-- helper to avoid requiring direct SELECT on students table from authenticated role.
CREATE OR REPLACE FUNCTION public.is_active_student()
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  select exists (select 1 from public.students s where s.profile_id = auth.uid());
$function$;

-- House pattern (20261225000200 revoked EXECUTE-by-default on new public functions):
-- grant explicitly so the RLS policy can call the helper as authenticated.
REVOKE EXECUTE ON FUNCTION public.is_active_student() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_active_student() TO authenticated;

DROP POLICY IF EXISTS homework_student_select ON public.homework;
CREATE POLICY homework_student_select ON public.homework
FOR SELECT
USING (
  public.is_active_student()
  AND ((level IS NULL) OR (level = own_student_level()))
);
