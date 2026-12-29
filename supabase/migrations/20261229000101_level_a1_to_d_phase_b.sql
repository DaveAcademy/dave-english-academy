-- Phase B (data migration + tighten) for Academy level rename A1 -> D.
-- Run AFTER the dual-compatible app is live (Phase A constraints/functions
-- already accept 'D'). Single transaction: label row, every Academy-level
-- data column, constraint tightening to ('A','B','C','D'), function
-- finalization, and verification raises that abort the whole migration if
-- any legacy 'A1' Academy value remains. CEFR 'A1' (difficulty/reading/
-- placement-question band labels and placement numeric levels) is untouched.
-- Reverse with 20261229000102.

begin;

-- level_labels: PK move A1 -> D, guarded against a pre-existing D row.
do $do$
begin
  if exists (select 1 from public.level_labels where level = 'D') then
    if exists (select 1 from public.level_labels where level = 'D' and label = 'Level D') then
      delete from public.level_labels where level = 'A1';
    else
      raise exception 'level_labels: D row exists with a different label; resolve manually before migrating';
    end if;
  else
    update public.level_labels set level = 'D' where level = 'A1';
  end if;
end $do$;

update public.students set level = 'D' where level = 'A1';
update public.class_group set level = 'D' where level = 'A1';
update public.curriculum_progress set level = 'D' where level = 'A1';
update public.exams set level = 'D' where level = 'A1';
update public.homework set level = 'D' where level = 'A1';
update public.lessons set level = 'D' where level = 'A1';
update public.messages set level = 'D' where level = 'A1';
update public.game_sessions set academy_level = 'D' where academy_level = 'A1';
update public.point_transactions set level = 'D' where level = 'A1';
update public.premium_pet_definitions set min_academic_level = 'D' where min_academic_level = 'A1';
update public.recognition_awards set level = 'D' where level = 'A1';
update public.recognition_reopen_log set level = 'D' where level = 'A1';
update public.teacher_group_assignments set level = 'D' where level = 'A1';
update public.avatar_cosmetics set req_level = 'D' where req_level = 'A1';

-- Tighten CHECK constraints back to the four official levels.
do $do$
declare r record; v_def text;
begin
  for r in
    select c.conname, c.conrelid::regclass::text as tbl, pg_get_constraintdef(c.oid) as def
    from pg_constraint c
    where c.conname in (
      'students_level_check','lessons_level_check','exams_level_check','homework_level_check',
      'curriculum_progress_level_check','messages_level_check',
      'premium_pet_definitions_min_academic_level_check','point_transactions_level_check',
      'teacher_group_assignments_level_check','recognition_awards_level_check',
      'class_group_level_check','game_sessions_academy_level_check')
  loop
    v_def := replace(r.def, '''A1''::text, ''D''::text', '''D''::text');
    v_def := replace(v_def, '''A1''::text', '''D''::text');
    if position('''A1''' in v_def) > 0 then raise exception 'phase B: A1 remains in def for %', r.conname; end if;
    if v_def is distinct from r.def then
      execute format('alter table %s drop constraint %I', r.tbl, r.conname);
      execute format('alter table %s add constraint %I %s', r.tbl, r.conname, v_def);
    end if;
  end loop;
end $do$;

-- Finalize the level-aware functions to 'D' only.
do $do$
declare v_def text; r record;
begin
  for r in
    select pg_get_functiondef(p.oid) as def from pg_proc p
    join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'public' and p.proname in ('finalize_recognition_winner','get_group_leaderboard')
  loop
    v_def := replace(r.def, '''A1'', ''D''', '''D''');
    if v_def is distinct from r.def then execute v_def; end if;
  end loop;

  select pg_get_functiondef(p.oid) into v_def from pg_proc p
  join pg_namespace n on n.oid = p.pronamespace
  where n.nspname = 'public' and p.proname = '_academic_at_least';
  v_def := replace(v_def, 'p_required in (''A1'', ''D'')', 'p_required=''D''');
  v_def := replace(v_def, 'p_student_level in (''A1'',''D'',''A'',''B'',''C'')',
                            'p_student_level in (''D'',''A'',''B'',''C'')');
  execute v_def;

  select pg_get_functiondef(p.oid) into v_def from pg_proc p
  join pg_namespace n on n.oid = p.pronamespace
  where n.nspname = 'public' and p.proname = 'get_reading_library';
  v_def := replace(v_def, 'when ''A1'' then ''a1'' when ''D'' then ''a1''', 'when ''D'' then ''a1''');
  execute v_def;

  select pg_get_functiondef(p.oid) into v_def from pg_proc p
  join pg_namespace n on n.oid = p.pronamespace
  where n.nspname = 'public' and p.proname = 'placement_recommended_academy_level';
  v_def := replace(v_def, 'then ''A1''', 'then ''D''');
  execute v_def;
end $do$;

-- Verification: abort (rolling back everything) if any legacy value remains.
do $do$
declare n bigint;
begin
  select
      (select count(*) from public.students where level = 'A1')
    + (select count(*) from public.level_labels where level = 'A1')
    + (select count(*) from public.class_group where level = 'A1')
    + (select count(*) from public.curriculum_progress where level = 'A1')
    + (select count(*) from public.exams where level = 'A1')
    + (select count(*) from public.homework where level = 'A1')
    + (select count(*) from public.lessons where level = 'A1')
    + (select count(*) from public.messages where level = 'A1')
    + (select count(*) from public.game_sessions where academy_level = 'A1')
    + (select count(*) from public.point_transactions where level = 'A1')
    + (select count(*) from public.premium_pet_definitions where min_academic_level = 'A1')
    + (select count(*) from public.recognition_awards where level = 'A1')
    + (select count(*) from public.recognition_reopen_log where level = 'A1')
    + (select count(*) from public.teacher_group_assignments where level = 'A1')
    + (select count(*) from public.avatar_cosmetics where req_level = 'A1')
    into n;
  if n > 0 then raise exception 'phase B verification failed: % Academy A1 values remain', n; end if;
  if exists (select 1 from pg_constraint c where c.conname in (
      'students_level_check','lessons_level_check','exams_level_check','homework_level_check',
      'curriculum_progress_level_check','messages_level_check',
      'premium_pet_definitions_min_academic_level_check','point_transactions_level_check',
      'teacher_group_assignments_level_check','recognition_awards_level_check',
      'class_group_level_check','game_sessions_academy_level_check')
      and pg_get_constraintdef(c.oid) like '%A1%') then
    raise exception 'phase B verification failed: A1 remains in a CHECK constraint';
  end if;
end $do$;

commit;
