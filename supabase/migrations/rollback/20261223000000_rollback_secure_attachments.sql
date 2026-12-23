-- ROLLBACK for 20261223000000_secure_attachments_close_permissive_fallback.sql
--
-- Restores the exact pre-migration state captured from production
-- (usqzcsoolkbuxyiiawmx) on 2026-12-23 before this migration was authored:
--   * attachments_read    = 0103-era blanket branch (chat/exams/homework/
--     homework-answers/library readable by any authenticated user)
--   * attachments_insert  = 0124-era CASE with `ELSE true`
--   * attachments_update  = 0103-era CASE with `ELSE true`
--   * can_read_chat_attachment = single-table (messages only) version
--
-- WARNING: rollback re-opens the audited vulnerabilities (cross-student
-- read of homework submissions; overwrite of teacher assignment files).
-- Only run if the new policies break a legitimate workflow.

create or replace function public.can_read_chat_attachment(p_path text)
returns boolean
language sql
stable
security definer
set search_path = 'public'
as $$
  select exists (
    select 1 from public.messages m
    where m.attachment_url = p_path
      and public.can_read_message(m.sender_id, m.scope, m.recipient_id, m.level, m.context_type, m.context_id)
  );
$$;

drop policy if exists attachments_read on storage.objects;
create policy attachments_read on storage.objects for select
  using (
    (bucket_id = 'attachments')
    and (auth.uid() is not null)
    and (
      is_admin()
      or is_teacher()
      or (
        ((storage.foldername(name))[1] is distinct from 'exam-answers')
        and ((storage.foldername(name))[1] is distinct from 'lesson-pdfs')
        and ((storage.foldername(name))[1] is distinct from 'vocabulary-images')
        and ((storage.foldername(name))[1] is distinct from 'lesson-work')
      )
      or is_own_exam_answer(name)
      or (
        (storage_lesson_id(name) is not null)
        and can_read_lesson_pdf(storage_lesson_id(name))
      )
      or (
        (storage_vocabulary_lesson_id(name) is not null)
        and can_read_lesson_vocabulary(storage_vocabulary_lesson_id(name))
      )
      or can_access_lesson_work_file(name)
    )
  );

drop policy if exists attachments_insert on storage.objects;
create policy attachments_insert on storage.objects for insert
  with check (
    (bucket_id = 'attachments')
    and (auth.uid() is not null)
    and case (storage.foldername(name))[1]
      when 'exams' then (is_admin() or is_teacher())
      when 'certificate-template' then is_admin()
      when 'lesson-pdfs' then (is_admin() or is_teacher())
      when 'vocabulary-images' then (is_admin() or is_teacher())
      when 'lesson-work' then (is_admin() or is_teacher() or can_access_lesson_work_file(name))
      when 'exam-answers' then (
        is_admin() or is_teacher()
        or (
          (storage_exam_answer_student_id(name) is not null)
          and is_own_active_student(storage_exam_answer_student_id(name))
        )
      )
      when 'homework-answers' then (
        is_admin() or is_teacher()
        or (
          (storage_homework_answer_student_id(name) is not null)
          and is_own_active_student(storage_homework_answer_student_id(name))
        )
      )
      else true
    end
  );

drop policy if exists attachments_update on storage.objects;
create policy attachments_update on storage.objects for update
  using (
    (bucket_id = 'attachments')
    and (auth.uid() is not null)
    and case (storage.foldername(name))[1]
      when 'exams' then (is_admin() or is_teacher())
      when 'certificate-template' then is_admin()
      when 'lesson-pdfs' then (is_admin() or is_teacher())
      when 'vocabulary-images' then (is_admin() or is_teacher())
      when 'lesson-work' then (is_admin() or is_teacher() or can_access_lesson_work_file(name))
      else true
    end
  );
