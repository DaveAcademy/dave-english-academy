-- Automatic exam participant roster locking.
-- Additive. Preserves existing finalization and score-edit protections.
-- Roster locks when exam is explicitly started or before first score/submission, whichever comes first.
-- After lock, transfers/registrations/deactivation/reactivation do not auto-change roster.
-- Roster corrections before finalization: admin-only, confirmed, audited, never remove scored participant.

alter table public.exams
  add column if not exists roster_locked_at timestamptz;
alter table public.exams
  add column if not exists roster_locked_by uuid references auth.users (id) on delete set null;

create table if not exists public.exam_roster_audit (
  id bigint generated always as identity primary key,
  exam_id bigint not null references public.exams (id) on delete cascade,
  action text not null,
  student_id bigint references public.students (id) on delete set null,
  actor_id uuid references auth.users (id) on delete set null,
  reason text,
  created_at timestamptz not null default now(),
  meta jsonb not null default '{}'::jsonb,
  constraint exam_roster_audit_action_check
    check (action in ('lock_manual', 'lock_auto', 'add_participant', 'remove_participant'))
);

create index if not exists exam_roster_audit_exam_idx
  on public.exam_roster_audit (exam_id, created_at);

alter table public.exam_roster_audit enable row level security;

drop policy if exists exam_roster_audit_select_admin on public.exam_roster_audit;
create policy exam_roster_audit_select_admin
  on public.exam_roster_audit for select to authenticated
  using (public.is_admin ());

revoke all on public.exam_roster_audit from anon, authenticated;
grant select on public.exam_roster_audit to authenticated;

-- Internal: snapshot roster once. Caller must be trusted (SECDEF/trigger).
create or replace function public.internal_lock_exam_roster (
  p_exam_id bigint,
  p_actor uuid default null,
  p_reason text default null,
  p_action text default 'lock_auto'
)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  v_exam public.exams;
  v_inserted int := 0;
begin
  select * into v_exam from public.exams where id = p_exam_id for update;
  if not found then
    raise exception 'Exam not found.';
  end if;

  if v_exam.finalized_at is not null or v_exam.roster_locked_at is not null then
    return false;
  end if;

  insert into public.exam_participants (exam_id, student_id, level_at_exam, was_active)
  select
    p_exam_id,
    s.id,
    s.level,
    (s.status = 'Active')
  from public.students s
  where
    exists (
      select 1 from public.exam_scores es
      where es.exam_id = p_exam_id and es.student_id = s.id
    )
    or (
      (v_exam.level is null or s.level = v_exam.level)
      and (s.join_date is null or v_exam.exam_date is null or s.join_date <= v_exam.exam_date)
    )
  on conflict (exam_id, student_id) do nothing;
  get diagnostics v_inserted = row_count;

  update public.exams
  set roster_locked_at = now (), roster_locked_by = p_actor
  where id = p_exam_id and roster_locked_at is null and finalized_at is null;

  insert into public.exam_roster_audit (exam_id, action, actor_id, reason, meta)
  values (
    p_exam_id,
    case when p_action = 'lock_manual' then 'lock_manual' else 'lock_auto' end,
    p_actor,
    nullif(btrim(coalesce(p_reason, '')), ''),
    jsonb_build_object('participants_inserted', v_inserted)
  );

  return true;
end;
$$;

revoke all on function public.internal_lock_exam_roster (bigint, uuid, text, text) from public;

-- Auto-lock before first score/submission row is written.
-- Historical safety: only auto-lock when this is the first score row for the exam.
-- Existing partially graded historical exams remain unlocked and require reviewed recovery.
create or replace function public.exam_scores_auto_lock_roster ()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_existing int;
begin
  select count(*) into v_existing
  from public.exam_scores
  where exam_id = new.exam_id and id <> new.id;
  if v_existing = 0 then
    perform public.internal_lock_exam_roster (new.exam_id, auth.uid (), 'auto-lock before first score/submission', 'lock_auto');
  end if;
  return new;
end;
$$;

drop trigger if exists trg_exam_scores_auto_lock_roster on public.exam_scores;
create trigger trg_exam_scores_auto_lock_roster
  after insert on public.exam_scores
  for each row execute function public.exam_scores_auto_lock_roster ();

-- Explicit admin start/lock (no extra steps required; auto-lock also happens).
create or replace function public.lock_exam_roster (p_exam_id bigint, p_reason text default null)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_exam public.exams;
  v_locked boolean;
begin
  if not public.is_admin () then
    raise exception 'Only administrators can call this function.';
  end if;

  select * into v_exam from public.exams where id = p_exam_id;
  if not found then
    raise exception 'Exam not found.';
  end if;
  if v_exam.finalized_at is not null then
    raise exception 'Exam is already finalized.';
  end if;
  if v_exam.roster_locked_at is not null then
    return jsonb_build_object('exam_id', p_exam_id, 'locked', true, 'already_locked', true);
  end if;

  v_locked := public.internal_lock_exam_roster (p_exam_id, auth.uid (), coalesce(p_reason, 'manual start'), 'lock_manual');

  return jsonb_build_object(
    'exam_id', p_exam_id,
    'locked', v_locked,
    'participants', (select count(*) from public.exam_participants where exam_id = p_exam_id)
  );
end;
$$;

revoke all on function public.lock_exam_roster (bigint, text) from public;
grant execute on function public.lock_exam_roster (bigint, text) to authenticated;

-- Intentional admin roster correction before finalization only.
create or replace function public.admin_update_exam_roster (
  p_exam_id bigint,
  p_student_id bigint,
  p_action text,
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
  v_has_score boolean;
  v_reason text := btrim(coalesce(p_reason, ''));
  v_action text := lower(btrim(coalesce(p_action, '')));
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
  if v_action not in ('add', 'remove') then
    raise exception 'Action must be add or remove.';
  end if;

  select * into v_exam from public.exams where id = p_exam_id;
  if not found then
    raise exception 'Exam not found.';
  end if;
  if v_exam.finalized_at is not null then
    raise exception 'Exam is finalized; roster cannot be changed.';
  end if;

  -- Ensure roster is locked before manual correction (captures baseline).
  if v_exam.roster_locked_at is null then
    perform public.internal_lock_exam_roster (p_exam_id, auth.uid (), 'auto-lock before roster correction', 'lock_auto');
  end if;

  if not exists (select 1 from public.students s where s.id = p_student_id) then
    raise exception 'Student not found.';
  end if;

  select exists (
    select 1 from public.exam_scores es
    where es.exam_id = p_exam_id and es.student_id = p_student_id
  ) into v_has_score;

  if v_action = 'remove' then
    if v_has_score then
      raise exception 'Cannot remove a participant with an existing score.';
    end if;
    delete from public.exam_participants
    where exam_id = p_exam_id and student_id = p_student_id;
    if not found then
      raise exception 'Participant not found in locked roster.';
    end if;
    insert into public.exam_roster_audit (exam_id, action, student_id, actor_id, reason)
    values (p_exam_id, 'remove_participant', p_student_id, auth.uid (), v_reason);
  else
    insert into public.exam_participants (exam_id, student_id, level_at_exam, was_active)
    select p_exam_id, s.id, s.level, (s.status = 'Active')
    from public.students s
    where s.id = p_student_id
    on conflict (exam_id, student_id) do nothing;
    insert into public.exam_roster_audit (exam_id, action, student_id, actor_id, reason)
    values (p_exam_id, 'add_participant', p_student_id, auth.uid (), v_reason);
  end if;

  return jsonb_build_object(
    'exam_id', p_exam_id,
    'student_id', p_student_id,
    'action', v_action,
    'participants', (select count(*) from public.exam_participants where exam_id = p_exam_id)
  );
end;
$$;

revoke all on function public.admin_update_exam_roster (bigint, bigint, text, text, boolean) from public;
grant execute on function public.admin_update_exam_roster (bigint, bigint, text, text, boolean) to authenticated;


-- Extend finalized-score guard to also reject submissions outside locked roster.
create or replace function public.enforce_exam_scores_finalized_guard ()
returns trigger
language plpgsql
as $$
declare
  v_finalized timestamptz;
  v_locked timestamptz;
begin
  if current_user = 'postgres' then
    return coalesce (new, old);
  end if;

  select finalized_at, roster_locked_at into v_finalized, v_locked
  from public.exams
  where id = coalesce (new.exam_id, old.exam_id);

  if v_finalized is not null then
    raise exception 'Exam is finalized; scores are immutable. Use the administrator Edit Scores flow.';
  end if;

  if v_locked is not null and tg_op in ('INSERT', 'UPDATE') then
    if not exists (
      select 1 from public.exam_participants ep
      where ep.exam_id = new.exam_id and ep.student_id = new.student_id
    ) then
      raise exception 'Student is not in the locked exam roster.';
    end if;
  end if;

  return coalesce (new, old);
end;
$$;

-- finalize_exam: respects locked roster (does not recompute when locked).
create or replace function public.finalize_exam (p_exam_id bigint)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_exam public.exams;
begin
  if not public.is_admin () then
    raise exception 'Only administrators can call this function.';
  end if;

  select * into v_exam from public.exams where id = p_exam_id;
  if not found then
    raise exception 'Exam not found.';
  end if;
  if v_exam.finalized_at is not null then
    raise exception 'Exam is already finalized.';
  end if;

  if v_exam.roster_locked_at is null then
    perform public.internal_lock_exam_roster (p_exam_id, auth.uid (), 'lock at finalization', 'lock_auto');
  end if;

  update public.exams
  set finalized_at = now (), finalized_by = auth.uid (),
      roster_locked_at = coalesce (roster_locked_at, now ()),
      roster_locked_by = coalesce (roster_locked_by, auth.uid ())
  where id = p_exam_id and finalized_at is null;

  return jsonb_build_object (
    'exam_id', p_exam_id,
    'participants', (select count (*) from public.exam_participants where exam_id = p_exam_id),
    'graded', (
      select count (*) from public.exam_participants ep
      join public.exam_scores es on es.exam_id = ep.exam_id and es.student_id = ep.student_id
      where ep.exam_id = p_exam_id and es.score is not null
    ),
    'ungraded', (
      select count (*) from public.exam_participants ep
      left join public.exam_scores es on es.exam_id = ep.exam_id and es.student_id = ep.student_id
      where ep.exam_id = p_exam_id and es.id is null
    )
  );
end;
$$;

revoke all on function public.finalize_exam (bigint) from public;
grant execute on function public.finalize_exam (bigint) to authenticated;

-- finalize_exam_with_roster: preserves explicit reviewed roster behavior.
-- If roster already locked, this refuses to avoid silent roster mutation; use before lock/finalization.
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
  if v_exam.roster_locked_at is not null then
    raise exception 'Exam roster is already locked; use roster correction before finalization or finalize as-is.';
  end if;

  select coalesce(array_agg(distinct sid order by sid), '{}')
    into v_ids
  from unnest(coalesce(p_student_ids, '{}')) as sid
  where sid is not null;

  select coalesce(array_agg(es.student_id order by es.student_id), '{}')
    into v_missing_score_holders
  from public.exam_scores es
  where es.exam_id = p_exam_id
    and not (es.student_id = any(v_ids));
  if coalesce(array_length(v_missing_score_holders, 1), 0) > 0 then
    raise exception 'Cannot exclude students with existing exam scores: %', v_missing_score_holders;
  end if;

  select coalesce(array_agg(sid order by sid), '{}')
    into v_invalid_ids
  from unnest(v_ids) as sid
  where not exists (select 1 from public.students s where s.id = sid);
  if coalesce(array_length(v_invalid_ids, 1), 0) > 0 then
    raise exception 'Unknown student ids in participant list: %', v_invalid_ids;
  end if;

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

  insert into public.exam_participants (exam_id, student_id, level_at_exam, was_active)
  select p_exam_id, s.id, s.level, (s.status = 'Active')
  from public.students s
  where s.id = any(v_ids)
  on conflict (exam_id, student_id) do nothing;

  update public.exams
  set finalized_at = now (), finalized_by = v_actor,
      roster_locked_at = coalesce (roster_locked_at, now ()),
      roster_locked_by = coalesce (roster_locked_by, v_actor)
  where id = p_exam_id and finalized_at is null;
  if not found then
    raise exception 'Exam is already finalized.';
  end if;

  select count(*) into v_participants from public.exam_participants where exam_id = p_exam_id;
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

