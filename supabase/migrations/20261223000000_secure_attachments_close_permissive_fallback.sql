-- 20261223000000_secure_attachments_close_permissive_fallback.sql
--
-- H1 (Homework Submission Audit 2026-12-23, findings B1/B2 + adjacent chat gap):
-- the shared 'attachments' bucket's UPDATE and INSERT policies end in
-- `ELSE true`, and the READ policy's blanket branch still covers 'chat',
-- 'exams', 'homework', 'homework-answers' and 'library'. Confirmed live on
-- staging (and by identical policy text in production):
--
--   * any authenticated user could OVERWRITE the teacher assignment files
--     in 'homework/' (audit probe: student PUT succeeded, tampered content
--     persisted), and could INSERT new objects anywhere not in the CASE;
--   * any authenticated user could READ every other student's submission
--     files in 'homework-answers/...' (audit probe: cross-student GET
--     returned the file content, and createSignedUrl succeeded);
--   * chat attachments were readable by any authenticated user.
--
-- Migration 0039 fixed exactly this once; 0103 recreated the then-live
-- production state (documented as deferred), and only 0124 restored the
-- INSERT branch for 'homework-answers'/'exam-answers'. This migration is
-- the promised reconciliation. It follows migration 0046's intent for the
-- 'chat' folder (read gated by can_read_message via can_read_chat_attachment)
-- and closes every remaining fallback: unknown folders become DENY by
-- default. Any future folder (e.g. the planned dictionary audio pilot)
-- must add its own explicit branch.
--
-- Folder → rule matrix after this migration:
--
--   lesson-pdfs          read: staff | can_read_lesson_pdf
--                        write: staff
--   vocabulary-images    read: staff | can_read_lesson_vocabulary
--                        write: staff
--   lesson-work          read: staff | can_access_lesson_work_file
--                        write: staff | own active student (path-bound)
--   exam-answers         read: staff | is_own_exam_answer
--                        write: staff | own active student (path-bound)
--   exams                read: staff | can_read_exam_file
--                        write: staff
--   homework             read: staff | can_read_homework_file (level-scoped)
--                        write: staff
--   homework-answers     read: staff | is_own_homework_answer
--                        write: staff | own active student (path-bound)
--   chat                 read: can_read_chat_attachment (messages +
--                        message_attachments), admin; teacher blanket
--                        bypass removed per 0046
--                        write: authenticated (upload happens before the
--                        message row exists); update only by participants
--   certificate-template read: any authenticated (MyCertificates renders
--                        templates; not student-personal data)
--                        write: admin
--   library              staff only (FileManager route currently disabled)
--   anything else        DENY
--   delete (all)         admin only (unchanged, attachments_delete_admin)
--
-- Behaviour-preservation notes:
--   * Production 'homework/' (3) and 'homework-answers/' (2) objects are
--     legacy orphans — no homework.file_url, homework_status.answer_file_url
--     or homework_submission_files row references them — so the new
--     path-scoped homework branches cannot break an existing student flow.
--   * certificate-template stays authenticated-readable: MyCertificates.jsx
--     fetches row.file_url from that folder for the student's own certificate.
--   * The 'exams' read branch (was implicitly public) is now staff |
--     can_read_exam_file; MyExams/Exams student reads go through
--     can_read_exam_file, which already governed exam-answers.
--   * can_read_chat_attachment is extended to also match
--     public.message_attachments.url (introduced by 0047) — without this,
--     gating chat reads would have hidden every multi-attachment message.
--
-- Rollback: see supabase/migrations/rollback/20261223000000_rollback_secure_attachments.sql
-- (restores the pre-audit 0103/0124 state verbatim).

-- ---------------------------------------------------------------------------
-- 1. can_read_chat_attachment: cover single- and multi-attachment messages
-- ---------------------------------------------------------------------------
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
  )
  or exists (
    select 1
    from public.message_attachments ma
    join public.messages m on m.id = ma.message_id
    where ma.url = p_path
      and public.can_read_message(m.sender_id, m.scope, m.recipient_id, m.level, m.context_type, m.context_id)
  );
$$;

-- ---------------------------------------------------------------------------
-- 2. READ: no blanket fallback for chat/exams/homework/homework-answers/library
-- ---------------------------------------------------------------------------
drop policy if exists attachments_read on storage.objects;
create policy attachments_read on storage.objects for select
  using (
    (bucket_id = 'attachments')
    and (auth.uid() is not null)
    and (
      is_admin()
      or (
        (storage.foldername(name))[1] = 'chat'
        and can_read_chat_attachment(name)
      )
      or (
        (storage.foldername(name))[1] is distinct from 'chat'
        and (
          is_teacher()
          or (
            (storage.foldername(name))[1] is distinct from 'exam-answers'
            and (storage.foldername(name))[1] is distinct from 'lesson-pdfs'
            and (storage.foldername(name))[1] is distinct from 'vocabulary-images'
            and (storage.foldername(name))[1] is distinct from 'lesson-work'
            and (storage.foldername(name))[1] is distinct from 'exams'
            and (storage.foldername(name))[1] is distinct from 'homework'
            and (storage.foldername(name))[1] is distinct from 'homework-answers'
            and (storage.foldername(name))[1] is distinct from 'library'
          )
          or is_own_exam_answer(name)
          or (
            (storage_lesson_id(name) is not null)
            and can_read_lesson_pdf(storage_lesson_id(name))
          )
          or can_read_exam_file(name)
          or can_read_homework_file(name)
          or is_own_homework_answer(name)
          or (
            (storage_vocabulary_lesson_id(name) is not null)
            and can_read_lesson_vocabulary(storage_vocabulary_lesson_id(name))
          )
          or can_access_lesson_work_file(name)
        )
      )
    )
  );

-- ---------------------------------------------------------------------------
-- 3. INSERT: explicit allow-list, unknown folders denied
-- ---------------------------------------------------------------------------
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
      when 'homework' then (is_admin() or is_teacher())
      when 'library' then (is_admin() or is_teacher())
      when 'chat' then true  -- upload precedes the message row; read is gated
      else false
    end
  );

-- ---------------------------------------------------------------------------
-- 4. UPDATE: mirror the INSERT allow-list exactly
--    (Supabase storage updates re-check INSERT for the new version row, so
--    this closing the old `ELSE true` also removes the cross-student
--    overwrite path that the INSERT branch alone left open for 'homework/'.)
-- ---------------------------------------------------------------------------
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
      when 'homework' then (is_admin() or is_teacher())
      when 'library' then (is_admin() or is_teacher())
      when 'chat' then can_read_chat_attachment(name)
      else false
    end
  );

-- DELETE policy (attachments_delete_admin) is intentionally unchanged.
