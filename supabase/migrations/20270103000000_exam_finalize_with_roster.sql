-- Controlled historical exam finalization with an explicitly reviewed roster.
-- Additive only. Preserves existing finalize_exam() unchanged.
-- No score rows are created/modified/deleted; no zeros/absences generated.
-- Finalization remains permanent (existing triggers enforce).

create table if not exists public.exam_finalization_audit (
  id bigint generated always as identity primary key,
  exam_id bigint not null references public.exams (id) on delete cascade,
  action text not null,
  finalized_by uuid references auth.users (id) on delete set null,
  finalized_at timestamptz not null default now(),
  reason text not null,
  approved_student_ids bigint[] not null default '{}',
  excluded_student_ids bigint[] not null default '{}',
  participant_count integer not null default 0,
  graded_count integer not null default 0,
  ungraded_count integer not null default 0,
  constraint exam_finalization_audit_action_check
    check (action in ('finalize_with_roster'))
);

create index if not exists exam_finalization_audit_exam_idx
  on public.exam_finalization_audit (exam_id, finalized_at);

alter table public.exam_finalization_audit enable row level security;

drop policy if exists exam_finalization_audit_select_admin on public.exam_finalization_audit;
create policy exam_finalization_audit_select_admin
  on public.exam_finalization_audit for select to authenticated
  using (public.is_admin ());

revoke all on public.exam_finalization_audit from anon, authenticated;
grant select on public.exam_finalization_audit to authenticated;

create or replace function public.finalize_exam_with_roster (
  p_exam_id bigint,
  p_student_ids bigint[],
  p_reason text,
  p_confirm boolean default false
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_exam public.exams;
  v_actor uuid := auth.uid ();
  v_reason text := btrim(coalesce(p_reason, ''));
  v_ids bigint[] := '{}';
  v_missing_score_holders bigint[] := '{}';
  v_invalid_ids bigint[] := '{}';
  v_excluded_ids bigint[] := '{}';
  v_participants int := 0;
  v_graded int := 0;
  v_ungraded int := 0;
begin
  if not public.is_admin () then
    raise exception 'Only administrators can call this function.';
  end if;

  if p_confirm is not true then
    raise exception 'Explicit confirmation is required.';
  end if;

  if v_reason = '' then
    raise exception 'Reason is required.';
  end if;

  select * into v_exam from public.exams where id = p_exam_id;
  if not found then
    raise exception 'Exam not found.';
  end if;

  if v_exam.finalized_at is not null then
    raise exception 'Exam is already finalized.';
  end if;

  select coalesce(array_agg(distinct sid order by sid), '{}')
    into v_ids
  from unnest(coalesce(p_student_ids, '{}')) as sid
  where sid is not null;

  -- all existing score holders must be included (never exclude scored students)
  select coalesce(array_agg(es.student_id order by es.student_id), '{}')
    into v_missing_score_holders
  from public.exam_scores es
  where es.exam_id = p_exam_id
    and not (es.student_id = any(v_ids));

  if coalesce(array_length(v_missing_score_holders, 1), 0) > 0 then
    raise exception 'Cannot exclude students with existing exam scores: %', v_missing_score_holders;
  end if;

  -- validate ids exist
  select coalesce(array_agg(sid order by sid), '{}')
    into v_invalid_ids
  from unnest(v_ids) as sid
  where not exists (select 1 from public.students s where s.id = sid);

  if coalesce(array_length(v_invalid_ids, 1), 0) > 0 then
    raise exception 'Unknown student ids in participant list: %', v_invalid_ids;
  end if;

  -- compute exclusions relative to normal finalize_exam rule (for audit record)
  select coalesce(array_agg(s.id order by s.id), '{}')
    into v_excluded_ids
  from public.students s
  where (
      exists (select 1 from public.exam_scores es where es.exam_id = p_exam_id and es.student_id = s.id)
      or (
        (v_exam.level is null or s.level = v_exam.level)
        and (s.join_date is null or v_exam.exam_date is null or s.join_date <= v_exam.exam_date)
      )
    )
    and not (s.id = any(v_ids));

  -- freeze only the explicitly approved roster (no score rows created/changed)
  insert into public.exam_participants (exam_id, student_id, level_at_exam, was_active)
  select
    p_exam_id,
    s.id,
    s.level,
    (s.status = 'Active')
  from public.students s
  where s.id = any(v_ids)
  on conflict (exam_id, student_id) do nothing;

  update public.exams
  set finalized_at = now (), finalized_by = v_actor
  where id = p_exam_id and finalized_at is null;

  if not found then
    raise exception 'Exam is already finalized.';
  end if;

  select count(*) into v_participants
    from public.exam_participants where exam_id = p_exam_id;
  select count(*) into v_graded
    from public.exam_participants ep
    join public.exam_scores es on es.exam_id = ep.exam_id and es.student_id = ep.student_id
    where ep.exam_id = p_exam_id and es.score is not null;
  v_ungraded := v_participants - v_graded;

  insert into public.exam_finalization_audit (
    exam_id, action, finalized_by, reason,
    approved_student_ids, excluded_student_ids,
    participant_count, graded_count, ungraded_count
  ) values (
    p_exam_id, 'finalize_with_roster', v_actor, v_reason,
    v_ids, v_excluded_ids,
    v_participants, v_graded, v_ungraded
  );

  return jsonb_build_object(
    'exam_id', p_exam_id,
    'participants', v_participants,
    'graded', v_graded,
    'ungraded', v_ungraded,
    'excluded_count', coalesce(array_length(v_excluded_ids, 1), 0),
    'excluded_student_ids', to_jsonb(v_excluded_ids)
  );
end;
$$;

revoke all on function public.finalize_exam_with_roster (bigint, bigint[], text, boolean) from public;
grant execute on function public.finalize_exam_with_roster (bigint, bigint[], text, boolean) to authenticated;
