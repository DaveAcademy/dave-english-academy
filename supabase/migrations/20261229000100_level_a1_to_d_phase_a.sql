-- Phase A (compatibility widening) for Academy level rename A1 -> D.
-- Run BEFORE deploying the dual-compatible app. Widens every Academy-level
-- CHECK constraint to also accept 'D' and teaches the level-aware DB
-- functions to accept both 'A1' and 'D'. No data is changed. Idempotent.
-- Pair with 20261229000101 (data + tighten) and 20261229000102 (down).

begin;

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
    if position('''D''::text' in r.def) > 0 then continue; end if;
    v_def := replace(r.def, '''A1''::text', '''A1''::text, ''D''::text');
    if v_def = r.def then raise exception 'phase A: unexpected def for %', r.conname; end if;
    execute format('alter table %s drop constraint %I', r.tbl, r.conname);
    execute format('alter table %s add constraint %I %s', r.tbl, r.conname, v_def);
  end loop;
end $do$;

do $do$
declare v_def text; r record;
begin
  -- Level-validation lists accept 'D' alongside legacy 'A1'.
  for r in
    select pg_get_functiondef(p.oid) as def from pg_proc p
    join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'public' and p.proname in ('finalize_recognition_winner','get_group_leaderboard')
  loop
    execute replace(r.def, '''A1''', '''A1'', ''D''');
  end loop;

  -- _academic_at_least: 'D' is the same lowest level as legacy 'A1'.
  select pg_get_functiondef(p.oid) into v_def from pg_proc p
  join pg_namespace n on n.oid = p.pronamespace
  where n.nspname = 'public' and p.proname = '_academic_at_least';
  v_def := replace(v_def, 'p_required=''A1''', 'p_required in (''A1'', ''D'')');
  v_def := replace(v_def, 'p_student_level in (''A1'',''A'',''B'',''C'')',
                            'p_student_level in (''A1'',''D'',''A'',''B'',''C'')');
  execute v_def;

  -- get_reading_library: 'D' maps to CEFR a1 exactly like 'A1' did.
  select pg_get_functiondef(p.oid) into v_def from pg_proc p
  join pg_namespace n on n.oid = p.pronamespace
  where n.nspname = 'public' and p.proname = 'get_reading_library';
  v_def := replace(v_def, 'when ''A1'' then ''a1''', 'when ''A1'' then ''a1'' when ''D'' then ''a1''');
  execute v_def;
end $do$;

commit;
