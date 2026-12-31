-- Fix B (staging): allow ASSIGNED teacher to grade independent (NULL-level) students.
-- Root cause: homework_status_teacher_all required teacher_group_assignments.level = students.level
-- (NULL=NULL is false in SQL), so teacher_student_assignments (the independent-student path) was ignored.
-- Also tighten over-broad teacher-all stage-progress policies so unassigned teachers cannot read/write
-- an independent student's answers/progress (they must have group-level OR explicit student assignment).
-- Preserves: admin access, student self-access, existing level-based teacher access, restrictive policies.
--
-- ROLLBACK (exact restore):
-- DROP POLICY IF EXISTS homework_status_teacher_all ON public.homework_status;
-- CREATE POLICY homework_status_teacher_all ON public.homework_status
-- FOR ALL TO authenticated
-- USING (is_teacher() AND (EXISTS ( SELECT 1 FROM (students s JOIN teacher_group_assignments tga ON (((tga.level = s.level) AND (tga.teacher_id = auth.uid())))) WHERE (s.id = homework_status.student_id))))
-- WITH CHECK (is_teacher() AND (EXISTS ( SELECT 1 FROM (students s JOIN teacher_group_assignments tga ON (((tga.level = s.level) AND (tga.teacher_id = auth.uid())))) WHERE (s.id = homework_status.student_id))));
--
-- DROP POLICY IF EXISTS homework_stage_progress_teacher_all ON public.homework_stage_progress;
-- CREATE POLICY homework_stage_progress_teacher_all ON public.homework_stage_progress
-- FOR ALL TO authenticated USING (is_teacher()) WITH CHECK (is_teacher());
--
-- DROP POLICY IF EXISTS online_homework_progress_read_scope ON public.homework_stage_progress;
-- CREATE POLICY online_homework_progress_read_scope ON public.homework_stage_progress
-- FOR SELECT TO public USING ((is_admin() OR is_teacher() OR is_own_student(student_id)));
--
-- DROP POLICY IF EXISTS online_homework_progress_insert_scope ON public.homework_stage_progress;
-- CREATE POLICY online_homework_progress_insert_scope ON public.homework_stage_progress
-- FOR INSERT TO public WITH CHECK ((is_admin() OR is_teacher() OR (is_own_active_student(student_id) AND online_homework_student_access(homework_id, student_id))));
--
-- DROP POLICY IF EXISTS online_homework_progress_update_scope ON public.homework_stage_progress;
-- CREATE POLICY online_homework_progress_update_scope ON public.homework_stage_progress
-- FOR UPDATE TO public
-- USING ((is_admin() OR is_teacher() OR (is_own_active_student(student_id) AND online_homework_student_access(homework_id, student_id))))
-- WITH CHECK ((is_admin() OR is_teacher() OR (is_own_active_student(student_id) AND online_homework_student_access(homework_id, student_id))));

DROP POLICY IF EXISTS homework_status_teacher_all ON public.homework_status;
CREATE POLICY homework_status_teacher_all ON public.homework_status
FOR ALL TO authenticated
USING (
  is_teacher() AND (
    EXISTS (
      SELECT 1
      FROM public.students s
      JOIN public.teacher_group_assignments tga
        ON tga.level = s.level AND tga.teacher_id = auth.uid()
      WHERE s.id = homework_status.student_id
    )
    OR EXISTS (
      SELECT 1
      FROM public.teacher_student_assignments tsa
      WHERE tsa.teacher_id = auth.uid() AND tsa.student_id = homework_status.student_id
    )
  )
)
WITH CHECK (
  is_teacher() AND (
    EXISTS (
      SELECT 1
      FROM public.students s
      JOIN public.teacher_group_assignments tga
        ON tga.level = s.level AND tga.teacher_id = auth.uid()
      WHERE s.id = homework_status.student_id
    )
    OR EXISTS (
      SELECT 1
      FROM public.teacher_student_assignments tsa
      WHERE tsa.teacher_id = auth.uid() AND tsa.student_id = homework_status.student_id
    )
  )
);

-- Stage progress: require legitimate teacher-student relationship (group level OR explicit assignment).
DROP POLICY IF EXISTS homework_stage_progress_teacher_all ON public.homework_stage_progress;
CREATE POLICY homework_stage_progress_teacher_all ON public.homework_stage_progress
FOR ALL TO authenticated
USING (
  is_teacher() AND (
    EXISTS (
      SELECT 1 FROM public.students s
      JOIN public.teacher_group_assignments tga
        ON tga.level = s.level AND tga.teacher_id = auth.uid()
      WHERE s.id = homework_stage_progress.student_id
    )
    OR EXISTS (
      SELECT 1 FROM public.teacher_student_assignments tsa
      WHERE tsa.teacher_id = auth.uid() AND tsa.student_id = homework_stage_progress.student_id
    )
  )
)
WITH CHECK (
  is_teacher() AND (
    EXISTS (
      SELECT 1 FROM public.students s
      JOIN public.teacher_group_assignments tga
        ON tga.level = s.level AND tga.teacher_id = auth.uid()
      WHERE s.id = homework_stage_progress.student_id
    )
    OR EXISTS (
      SELECT 1 FROM public.teacher_student_assignments tsa
      WHERE tsa.teacher_id = auth.uid() AND tsa.student_id = homework_stage_progress.student_id
    )
  )
);

DROP POLICY IF EXISTS online_homework_progress_read_scope ON public.homework_stage_progress;
CREATE POLICY online_homework_progress_read_scope ON public.homework_stage_progress
FOR SELECT TO public
USING (
  is_admin()
  OR is_own_student(student_id)
  OR (is_teacher() AND (
    EXISTS (
      SELECT 1 FROM public.students s
      JOIN public.teacher_group_assignments tga ON tga.level = s.level AND tga.teacher_id = auth.uid()
      WHERE s.id = homework_stage_progress.student_id
    )
    OR EXISTS (
      SELECT 1 FROM public.teacher_student_assignments tsa
      WHERE tsa.teacher_id = auth.uid() AND tsa.student_id = homework_stage_progress.student_id
    )
  ))
);

DROP POLICY IF EXISTS online_homework_progress_insert_scope ON public.homework_stage_progress;
CREATE POLICY online_homework_progress_insert_scope ON public.homework_stage_progress
FOR INSERT TO public
WITH CHECK (
  is_admin()
  OR (is_teacher() AND (
    EXISTS (
      SELECT 1 FROM public.students s
      JOIN public.teacher_group_assignments tga ON tga.level = s.level AND tga.teacher_id = auth.uid()
      WHERE s.id = homework_stage_progress.student_id
    )
    OR EXISTS (
      SELECT 1 FROM public.teacher_student_assignments tsa
      WHERE tsa.teacher_id = auth.uid() AND tsa.student_id = homework_stage_progress.student_id
    )
  ))
  OR (is_own_active_student(student_id) AND online_homework_student_access(homework_id, student_id))
);

DROP POLICY IF EXISTS online_homework_progress_update_scope ON public.homework_stage_progress;
CREATE POLICY online_homework_progress_update_scope ON public.homework_stage_progress
FOR UPDATE TO public
USING (
  is_admin()
  OR (is_teacher() AND (
    EXISTS (
      SELECT 1 FROM public.students s
      JOIN public.teacher_group_assignments tga ON tga.level = s.level AND tga.teacher_id = auth.uid()
      WHERE s.id = homework_stage_progress.student_id
    )
    OR EXISTS (
      SELECT 1 FROM public.teacher_student_assignments tsa
      WHERE tsa.teacher_id = auth.uid() AND tsa.student_id = homework_stage_progress.student_id
    )
  ))
  OR (is_own_active_student(student_id) AND online_homework_student_access(homework_id, student_id))
)
WITH CHECK (
  is_admin()
  OR (is_teacher() AND (
    EXISTS (
      SELECT 1 FROM public.students s
      JOIN public.teacher_group_assignments tga ON tga.level = s.level AND tga.teacher_id = auth.uid()
      WHERE s.id = homework_stage_progress.student_id
    )
    OR EXISTS (
      SELECT 1 FROM public.teacher_student_assignments tsa
      WHERE tsa.teacher_id = auth.uid() AND tsa.student_id = homework_stage_progress.student_id
    )
  ))
  OR (is_own_active_student(student_id) AND online_homework_student_access(homework_id, student_id))
);
