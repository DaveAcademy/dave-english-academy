-- Down migration for the Academy level rename: restores legacy 'A1' from
-- the post-Phase-B state ('D' only). Single transaction, verified like the
-- up migration. Applies from the Phase-B-final state only (run Phase A
-- again afterwards if re-migrating). CEFR 'A1' references are untouched.

begin;

-- Widen constraints to accept 'A1' again alongside 'D'.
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
    if position('''A1''::text' in r.def) > 0 then continue; end if;
    v_def := replace(r.def, '''D''::text', '''A1''::text, ''D''::text');
    if v_def = r.def then raise exception 'down: unexpected def for %', r.conname; end if;
    execute format('alter table %s drop constraint %I', r.tbl, r.conname);
    execute format('alter table %s add constraint %I %s', r.tbl, r.conname, v_def);
  end loop;
end $do$;

-- level_labels: PK move D -> A1, guarded against a pre-existing A1 row.
do $do$
begin
  if exists (select 1 from public.level_labels where level = 'A1') then
    if exists (select 1 from public.level_labels where level = 'A1' and label = 'Level D') then
      delete from public.level_labels where level = 'D';
    else
      raise exception 'down: level_labels A1 row exists with a different label; resolve manually';
    end if;
  else
    update public.level_labels set level = 'A1' where level = 'D';
  end if;
end $do$;

update public.students set level = 'A1' where level = 'D';
update public.class_group set level = 'A1' where level = 'D';
update public.curriculum_progress set level = 'A1' where level = 'D';
update public.exams set level = 'A1' where level = 'D';
update public.homework set level = 'A1' where level = 'D';
update public.lessons set level = 'A1' where level = 'D';
update public.messages set level = 'A1' where level = 'D';
update public.game_sessions set academy_level = 'A1' where academy_level = 'D';
update public.point_transactions set level = 'A1' where level = 'D';
update public.premium_pet_definitions set min_academic_level = 'A1' where min_academic_level = 'D';
update public.recognition_awards set level = 'A1' where level = 'D';
update public.recognition_reopen_log set level = 'A1' where level = 'D';
update public.teacher_group_assignments set level = 'A1' where level = 'D';
update public.avatar_cosmetics set req_level = 'A1' where req_level = 'D';

-- Tighten constraints back to the legacy four values.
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
    v_def := replace(r.def, '''A1''::text, ''D''::text', '''A1''::text');
    v_def := replace(v_def, '''D''::text', '''A1''::text');
    if position('''D''' in v_def) > 0 then raise exception 'down: D remains in def for %', r.conname; end if;
    if v_def is distinct from r.def then
      execute format('alter table %s drop constraint %I', r.tbl, r.conname);
      execute format('alter table %s add constraint %I %s', r.tbl, r.conname, v_def);
    end if;
  end loop;
end $do$;

-- Restore the level-aware functions to legacy 'A1' logic.
do $do$
declare v_def text; r record;
begin
  for r in
    select pg_get_functiondef(p.oid) as def from pg_proc p
    join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'public' and p.proname in ('finalize_recognition_winner','get_group_leaderboard')
  loop
    v_def := replace(r.def, '''A'', ''D'', ''B'', ''C''', '''A'', ''A1'', ''B'', ''C''');
    if v_def is distinct from r.def then execute v_def; end if;
  end loop;

  select pg_get_functiondef(p.oid) into v_def from pg_proc p
  join pg_namespace n on n.oid = p.pronamespace
  where n.nspname = 'public' and p.proname = '_academic_at_least';
  v_def := replace(v_def, 'p_required=''D''', 'p_required=''A1''');
  v_def := replace(v_def, 'p_student_level in (''D'',''A'',''B'',''C'')',
                            'p_student_level in (''A1'',''A'',''B'',''C'')');
  execute v_def;

  select pg_get_functiondef(p.oid) into v_def from pg_proc p
  join pg_namespace n on n.oid = p.pronamespace
  where n.nspname = 'public' and p.proname = 'get_reading_library';
  v_def := replace(v_def, 'when ''D'' then ''a1''', 'when ''A1'' then ''a1''');
  execute v_def;

  select pg_get_functiondef(p.oid) into v_def from pg_proc p
  join pg_namespace n on n.oid = p.pronamespace
  where n.nspname = 'public' and p.proname = 'placement_recommended_academy_level';
  v_def := replace(v_def, 'then ''D''', 'then ''A1''');
  execute v_def;
end $do$;

-- Verification: abort if any migrated 'D' Academy value remains.
do $do$
declare n bigint;
begin
  select
      (select count(*) from public.students where level = 'D')
    + (select count(*) from public.level_labels where level = 'D')
    + (select count(*) from public.class_group where level = 'D')
    + (select count(*) from public.curriculum_progress where level = 'D')
    + (select count(*) from public.exams where level = 'D')
    + (select count(*) from public.homework where level = 'D')
    + (select count(*) from public.lessons where level = 'D')
    + (select count(*) from public.messages where level = 'D')
    + (select count(*) from public.game_sessions where academy_level = 'D')
    + (select count(*) from public.point_transactions where level = 'D')
    + (select count(*) from public.premium_pet_definitions where min_academic_level = 'D')
    + (select count(*) from public.recognition_awards where level = 'D')
    + (select count(*) from public.recognition_reopen_log where level = 'D')
    + (select count(*) from public.teacher_group_assignments where level = 'D')
    + (select count(*) from public.avatar_cosmetics where req_level = 'D')
    into n;
  if n > 0 then raise exception 'down verification failed: % Academy D values remain', n; end if;
end $do$;

commit;
