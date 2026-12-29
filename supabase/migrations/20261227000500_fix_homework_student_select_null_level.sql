-- Allow independent (null-level) active students to read global (level IS NULL) homework.
-- Preserve level scoping for leveled students. Uses SECURITY DEFINER helper to avoid
-- requiring direct SELECT on students table from authenticated role.
CREATE OR REPLACE FUNCTION public.is_active_student()
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  select exists (select 1 from public.students s where s.profile_id = auth.uid() and s.status = 'Active');
$function$;

DROP POLICY IF EXISTS homework_student_select ON public.homework;
CREATE POLICY homework_student_select ON public.homework
FOR SELECT
USING (
  public.is_active_student()
  AND ((level IS NULL) OR (level = own_student_level()))
);
