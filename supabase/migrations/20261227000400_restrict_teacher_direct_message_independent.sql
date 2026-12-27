-- Restrict teacher->independent(null-level) student direct messaging to explicit assignment.
-- Preserves existing standard-student behavior.
CREATE OR REPLACE FUNCTION public.can_send_message(p_scope text, p_recipient_id uuid, p_level text, p_context_type text, p_context_id bigint)
 RETURNS boolean
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  my_role public.user_role;
  recipient_role public.user_role;
begin
  select role into my_role from public.profiles where id = auth.uid();
  if my_role is null then return false; end if;
  if p_scope = 'announcement' then return my_role = 'administrator'; end if;
  if p_scope = 'level' then return my_role in ('administrator', 'teacher') and p_level is not null; end if;
  if p_scope = 'direct' then
    if p_recipient_id is null or p_recipient_id = auth.uid() then return false; end if;
    select role into recipient_role from public.profiles where id = p_recipient_id;
    if my_role = 'administrator' then
      return recipient_role is not null;
    elsif my_role = 'teacher' then
      if recipient_role <> 'student' then return false; end if;
      return (
        exists (
          select 1 from public.students s
          where s.profile_id = p_recipient_id
            and (s.level is not null or exists (
              select 1 from public.teacher_student_assignments tsa
              where tsa.teacher_id = auth.uid() and tsa.student_id = s.id
            ))
        )
        or not exists (select 1 from public.students s where s.profile_id = p_recipient_id)
      );
    elsif my_role = 'student' then
      if recipient_role = 'administrator' then return true; end if;
      return recipient_role = 'teacher' and exists (
        select 1 from public.students s
        where s.profile_id = auth.uid()
          and (exists (select 1 from public.teacher_group_assignments tga where tga.teacher_id = p_recipient_id and tga.level = s.level)
            or exists (select 1 from public.teacher_student_assignments tsa where tsa.teacher_id = p_recipient_id and tsa.student_id = s.id))
      );
    end if;
    return false;
  end if;
  if p_scope = 'context' then
    if my_role in ('administrator', 'teacher') then return p_context_type is not null and p_context_id is not null; end if;
    if p_context_type = 'lesson' then
      return exists (select 1 from public.lessons l join public.students s on s.profile_id = auth.uid() where l.id = p_context_id and l.discussion_enabled and (l.level is null or l.level = s.level or (l.group_id is not null and l.group_id = s.group_id)));
    elsif p_context_type = 'homework' then
      return exists (select 1 from public.homework h join public.students s on s.profile_id = auth.uid() where h.id = p_context_id and (h.level is null or h.level = s.level));
    elsif p_context_type = 'exam' then
      return exists (select 1 from public.exams e join public.students s on s.profile_id = auth.uid() where e.id = p_context_id and (e.level is null or e.level = s.level));
    elsif p_context_type = 'certificate' then
      return exists (select 1 from public.certificates c join public.students s on s.profile_id = auth.uid() where c.id = p_context_id and c.student_id = s.id);
    end if;
    return false;
  end if;
  return false;
end;
$function$;
