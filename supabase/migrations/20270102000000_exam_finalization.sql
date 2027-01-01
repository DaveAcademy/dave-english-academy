-- Exam finalization and historical participant preservation.
--
-- Permanent finalization for exams:
--   * exams.finalized_at / finalized_by mark a frozen, permanent exam.
--   * exam_participants freezes the roster at finalization time; transfers,
--     new registrations, deactivation, reactivation and level changes can
--     never alter a finalized roster.
--   * exam_scores rows are immutable once the exam is finalized; the only
--     write path is the administrator-only edit_finalized_score RPC, which
--     records a full audit trail in exam_score_audit.
--   * No scores are generated, no zeros are assigned, no historical rows are
--     modified. Absent students are explicit and never score-implicit.
--
-- Additive only. Rollback: drop the new objects; existing tables untouched.

-- ---------------------------------------------------------------- exams ----
alter table public.exams
  add column if not exists finalized_at timestamptz;
alter table public.exams
  add column if not exists finalized_by uuid references auth.users (id) on delete set null;

-- ---------------------------------------------------- exam_participants ----
create table if not exists public.exam_participants (
  id bigint generated always as identity primary key,
  exam_id bigint not null references public.exams (id) on delete cascade,
  student_id bigint not null references public.students (id) on delete cascade,
  level_at_exam text,
  was_active boolean not null default true,
  absent boolean not null default false,
  created_at timestamptz not null default now(),
  unique (exam_id, student_id)
);

create index if not exists exam_participants_student_idx
  on public.exam_participants (student_id);

alter table public.exam_participants enable row level security;

drop policy if exists exam_participants_select_authenticated on public.exam_participants;
create policy exam_participants_select_authenticated
  on public.exam_participants for select to authenticated
  using (true);

revoke all on public.exam_participants from anon, authenticated;
grant select on public.exam_participants to authenticated;

-- ----------------------------------------------------------------- audit ----
create table if not exists public.exam_score_audit (
  id bigint generated always as identity primary key,
  exam_id bigint not null,
  student_id bigint not null,
  previous_score numeric,
  new_score numeric,
  previous_feedback text,
  new_feedback text,
  changed_by uuid references auth.users (id) on delete set null,
  changed_at timestamptz not null default now(),
  source text not null default 'admin_edit',
  constraint exam_score_audit_source_check
    check (source in ('initial_entry', 'student_submit', 'admin_edit'))
);

create index if not exists exam_score_audit_exam_idx
  on public.exam_score_audit (exam_id, changed_at);

alter table public.exam_score_audit enable row level security;

drop policy if exists exam_score_audit_select_admin on public.exam_score_audit;
create policy exam_score_audit_select_admin
  on public.exam_score_audit for select to authenticated
  using (public.is_admin ());

revoke all on public.exam_score_audit from anon, authenticated;
grant select on public.exam_score_audit to authenticated;

-- ------------------------------------------------------------- triggers ----
-- Scores of finalized exams are immutable for every client role. Writes are
-- only permitted inside security definer functions owned by postgres
-- (edit_finalized_score). Direct table writes -- admin, teacher or student --
-- are rejected at the database level.

create or replace function public.enforce_exam_scores_finalized_guard ()
returns trigger
language plpgsql
as $$
declare
  v_finalized timestamptz;
begin
  if current_user = 'postgres' then
    return coalesce (new, old);
  end if;

  select finalized_at into v_finalized
  from public.exams
  where id = coalesce (new.exam_id, old.exam_id);

  if v_finalized is not null then
    raise exception 'Exam is finalized; scores are immutable. Use the administrator Edit Scores flow.';
  end if;

  return coalesce (new, old);
end;
$$;

drop trigger if exists trg_exam_scores_finalized_guard on public.exam_scores;
create trigger trg_exam_scores_finalized_guard
  before insert or update or delete on public.exam_scores
  for each row execute function public.enforce_exam_scores_finalized_guard ();

-- Finalization state is permanent: it cannot be set, cleared or changed from
-- the client, and finalized exams cannot be deleted.

create or replace function public.enforce_exam_finalization_lock ()
returns trigger
language plpgsql
as $$
begin
  if current_user = 'postgres' then
    return coalesce (new, old);
  end if;

  if tg_op = 'DELETE' and old.finalized_at is not null then
    raise exception 'Finalized exams cannot be deleted.';
  end if;

  if tg_op = 'UPDATE' then
    if old.finalized_at is not null and (
      new.finalized_at is distinct from old.finalized_at
      or new.finalized_by is distinct from old.finalized_by
    ) then
      raise exception 'Finalization state is permanent and cannot be changed.';
    end if;

    if old.finalized_at is null and new.finalized_at is not null then
      raise exception 'Finalization must be performed via the finalize_exam function.';
    end if;
  end if;

  return coalesce (new, old);
end;
$$;

drop trigger if exists trg_exams_finalization_guard on public.exams;
create trigger trg_exams_finalization_guard
  before update or delete on public.exams
  for each row execute function public.enforce_exam_finalization_lock ();

-- Participant rosters of finalized exams are server-managed only.

create or replace function public.enforce_exam_participants_guard ()
returns trigger
language plpgsql
as $$
declare
  v_finalized timestamptz;
  v_exam_id bigint;
begin
  if current_user = 'postgres' then
    return coalesce (new, old);
  end if;

  v_exam_id := coalesce (new.exam_id, old.exam_id);

  select finalized_at into v_finalized
  from public.exams
  where id = v_exam_id;

  if v_finalized is not null then
    raise exception 'Participants of a finalized exam are frozen.';
  end if;

  raise exception 'Participants are managed by the finalize_exam function.';
end;
$$;

drop trigger if exists trg_exam_participants_guard on public.exam_participants;
create trigger trg_exam_participants_guard
  before insert or update or delete on public.exam_participants
  for each row execute function public.enforce_exam_participants_guard ();

-- Audit initial entries (unfinalized exams) so every score change through the
-- normal grading flow is traceable as well. Rows written by the admin edit RPC
-- (current_user = postgres) audit themselves and are skipped here.

create or replace function public.audit_exam_score_entry ()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_is_student_self boolean;
begin
  if current_setting('app.exam_score_audit_skip', true) = 'on' then
    return new;
  end if;

  select exists (
    select 1 from public.students s
    where s.id = new.student_id and s.profile_id = auth.uid ()
  ) into v_is_student_self;

  -- students rows may not map to a login; treat unknown as staff entry
  insert into public.exam_score_audit (
    exam_id, student_id, previous_score, new_score,
    previous_feedback, new_feedback, changed_by, source
  )
  values (
    new.exam_id, new.student_id, null, new.score,
    null, new.feedback, auth.uid (),
    case when v_is_student_self then 'student_submit' else 'initial_entry' end
  );

  return new;
end;
$$;

drop trigger if exists trg_exam_scores_entry_audit on public.exam_scores;
create trigger trg_exam_scores_entry_audit
  after insert on public.exam_scores
  for each row execute function public.audit_exam_score_entry ();

-- --------------------------------------------------------------- RPCs ------

-- Freeze the roster of one exam. Administrator-only, idempotence-guarded.
-- Snapshot rule: everyone with an existing score row for the exam (any level,
-- any status -- preserves cross-level history) plus everyone matching the
-- exam's eligibility rule at finalization time (level match, join_date not
-- after the exam date). No score rows are created or modified.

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

  update public.exams
  set finalized_at = now (), finalized_by = auth.uid ()
  where id = p_exam_id;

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

-- Administrator-only correction of a finalized exam's scores. The participant
-- must already be frozen in exam_participants -- corrections can never expand
-- the roster. Every call writes an audit row (previous + new + admin + time).
-- The exam stays finalized: there is no unlock step.

create or replace function public.edit_finalized_score (
  p_exam_id bigint,
  p_student_id bigint,
  p_score numeric default null,
  p_feedback text default null,
  p_absent boolean default null
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_exam public.exams;
  v_old public.exam_scores;
  v_row public.exam_scores;
  v_audit_id bigint;
  v_had_row boolean;
begin
  if not public.is_admin () then
    raise exception 'Only administrators can call this function.';
  end if;

  select * into v_exam from public.exams where id = p_exam_id;
  if not found then
    raise exception 'Exam not found.';
  end if;

  if v_exam.finalized_at is null then
    raise exception 'Exam is not finalized; use the normal grading flow.';
  end if;

  if not exists (
    select 1 from public.exam_participants
    where exam_id = p_exam_id and student_id = p_student_id
  ) then
    raise exception 'Student is not a participant of this finalized exam.';
  end if;

  if p_score is not null and (p_score < 0 or p_score > v_exam.max_score) then
    raise exception 'Score must be between 0 and %.', v_exam.max_score;
  end if;

  select * into v_old from public.exam_scores
  where exam_id = p_exam_id and student_id = p_student_id;
  v_had_row := found;

  if p_absent is not null then
    update public.exam_participants
    set absent = p_absent
    where exam_id = p_exam_id and student_id = p_student_id;
  end if;

  perform set_config('app.exam_score_audit_skip', 'on', true);

  if v_had_row then
    update public.exam_scores
    set score = p_score, feedback = coalesce (p_feedback, feedback)
    where exam_id = p_exam_id and student_id = p_student_id
    returning * into v_row;
  else
    insert into public.exam_scores (exam_id, student_id, score, feedback)
    values (p_exam_id, p_student_id, p_score, p_feedback)
    returning * into v_row;
  end if;

  insert into public.exam_score_audit (
    exam_id, student_id, previous_score, new_score,
    previous_feedback, new_feedback, changed_by, source
  )
  values (
    p_exam_id, p_student_id, v_old.score, v_row.score,
    v_old.feedback, v_row.feedback, auth.uid (), 'admin_edit'
  )
  returning id into v_audit_id;

  return jsonb_build_object ('score', to_jsonb (v_row), 'audit_id', v_audit_id);
end;
$$;

revoke all on function public.edit_finalized_score (bigint, bigint, numeric, text, boolean) from public;
grant execute on function public.edit_finalized_score (bigint, bigint, numeric, text, boolean) to authenticated;
