-- record: drop unused SECURITY DEFINER helper (not wired; reduces surface)
DROP FUNCTION IF EXISTS public.teacher_can_access_student(uuid, bigint);
