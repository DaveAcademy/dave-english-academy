-- Allow teachers (in addition to admins) to read student login info.
--
-- Root cause (confirmed): get_student_login_info() (0102) raised 'Unauthorized'
-- for any non-admin. The /students page and Dashboard Website Engagement call it
-- on mount for any signed-in staff session; teachers opening those pages got
-- HTTP 400 from PostgREST.
--
-- Least-privilege decision: teachers already have SELECT on all active students
-- via RLS (0003 students_teacher_read). This RPC returns only non-sensitive
-- metadata (student_id, last_sign_in_at, account_created_at) for active students
-- — no credentials, no passwords, no auth secrets. Allowing is_teacher() matches
-- the existing students-table authorization scope and preserves intended
-- Website Engagement UI for teachers without broadening access beyond what RLS
-- already permits. Anonymous/public remain revoked. No RLS changes.
--
-- Migration version note: 20261225000000 was already used by
-- homework_optional_review_after_finalization.sql (code-present; not applied to
-- prod/staging DB per migration inventory 2026-12-25). This uses 20261225000001
-- to avoid version collision. Do not rename/apply-conflict the homework file.

create or replace function public.get_student_login_info()
returns table(
  student_id bigint,
  last_sign_in_at timestamptz,
  account_created_at timestamptz
)
language plpgsql
stable
security definer
set search_path = public
as $$
begin
  if not (is_admin() or is_teacher()) then
    raise exception 'Unauthorized';
  end if;

  return query
    select s.id, u.last_sign_in_at, u.created_at
    from public.students s
    join public.profiles p on p.id = s.profile_id
    join auth.users u on u.id = p.id
    where s.status = 'Active';
end;
$$;

revoke execute on function public.get_student_login_info() from anon;
revoke execute on function public.get_student_login_info() from public;
grant execute on function public.get_student_login_info() to authenticated;
