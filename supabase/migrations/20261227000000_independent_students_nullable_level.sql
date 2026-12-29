-- Staging-only: independent students / nullable academic level + explicit per-student teacher assignment
-- Integration note (prod 7451400, feat/level-a1-to-d): prod's migration 20261229000101
-- renamed legacy 'A1' -> 'D' and phase B tightened students_level_check to
-- ('A','B','C','D'). The nullable CHECK below mirrors that prod set (D included,
-- A1 no longer valid), and level phase A/B treat it as already widened/settled.
BEGIN;

-- 1) Allow students.level to be NULL (same four academic levels as prod: A/B/C/D)
ALTER TABLE public.students ALTER COLUMN level DROP NOT NULL;
ALTER TABLE public.students DROP CONSTRAINT IF EXISTS students_level_check;
-- NOT VALID: fresh replays hit this migration before the A1->D rename (20261229000100); phase B's constraint rebuild validates existing rows.
ALTER TABLE public.students ADD CONSTRAINT students_level_check
  CHECK (level IS NULL OR level = ANY (ARRAY['A'::text,'B'::text,'C'::text,'D'::text])) NOT VALID;

-- 2) Explicit per-student teacher assignment (for independent/level-less students; also usable generally)
CREATE TABLE IF NOT EXISTS public.teacher_student_assignments (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  teacher_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  student_id bigint NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (teacher_id, student_id)
);
CREATE INDEX IF NOT EXISTS teacher_student_assignments_teacher_idx ON public.teacher_student_assignments(teacher_id);
CREATE INDEX IF NOT EXISTS teacher_student_assignments_student_idx ON public.teacher_student_assignments(student_id);

ALTER TABLE public.teacher_student_assignments ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS tsa_admin_all ON public.teacher_student_assignments;
CREATE POLICY tsa_admin_all ON public.teacher_student_assignments
  FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS tsa_teacher_read_own ON public.teacher_student_assignments;
CREATE POLICY tsa_teacher_read_own ON public.teacher_student_assignments
  FOR SELECT USING (teacher_id = auth.uid() AND public.is_teacher());

-- 3) Helper: teacher can access student?
-- Standard leveled students: preserve existing level-based access (teacher assigned to that level) OR any-teacher legacy? 
-- To preserve existing legitimate teacher access for standard students AND protect independent students:
-- - leveled student: accessible to admin/own/any teacher (legacy broad) BUT prefer level assignment; we keep broad teacher read for leveled students to avoid breaking existing flows.
-- - level-less student: accessible only to admin/own/explicitly assigned teacher.
CREATE OR REPLACE FUNCTION public.teacher_can_access_student(p_teacher_id uuid, p_student_id bigint)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path TO 'public'
AS $fn$
  select exists (
    select 1 from public.students s
    where s.id = p_student_id
      and (
        s.level is not null
        or exists (
          select 1 from public.teacher_student_assignments tsa
          where tsa.teacher_id = p_teacher_id and tsa.student_id = s.id
        )
      )
  );
$fn$;

-- 4) Students RLS: protect independent (null-level) students from unassigned teachers
DROP POLICY IF EXISTS students_teacher_read ON public.students;
CREATE POLICY students_teacher_read ON public.students
  FOR SELECT USING (
    public.is_teacher() AND (
      level IS NOT NULL
      OR EXISTS (
        SELECT 1 FROM public.teacher_student_assignments tsa
        WHERE tsa.teacher_id = auth.uid() AND tsa.student_id = students.id
      )
    )
  );

-- 5) students_view: same protection. Kept self-enforcing exactly as prod's
--    20261217000000 rebuild (security_invoker=false, own row scope, monthly_fee
--    masked for non-admins); only the teacher row scope changes here.
CREATE OR REPLACE VIEW public.students_view WITH (security_invoker = false) AS
 SELECT id,
    profile_id,
    real_name,
    english_name,
    level,
    phone,
    parent_phone,
    telegram_chat_id,
    join_date,
    payment_deadline,
        CASE
            WHEN is_admin() THEN monthly_fee
            ELSE NULL::numeric
        END AS monthly_fee,
    status,
    notes,
    group_name,
    group_id,
    points,
    created_at,
    paid_through_date
   FROM students
  WHERE is_admin() OR is_teacher() AND (level IS NOT NULL OR EXISTS (SELECT 1 FROM public.teacher_student_assignments tsa WHERE tsa.teacher_id = auth.uid() AND tsa.student_id = students.id)) OR profile_id = auth.uid();

GRANT SELECT ON public.students_view TO authenticated;
REVOKE SELECT ON public.students_view FROM anon;

-- 6) validate_point_transaction_level: allow null level when student level is null
CREATE OR REPLACE FUNCTION public.validate_point_transaction_level()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $fn$
begin
  if not exists (
    select 1 from public.students s
    where s.id = new.student_id
      and (s.level = new.level or (s.level is null and new.level is null))
  ) then
    raise exception 'point_transactions.level (%) does not match student %''s actual level', new.level, new.student_id;
  end if;
  return new;
end;
$fn$;

COMMIT;
