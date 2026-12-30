-- Group Performance & Analytics: aggregate RPCs (admin-only, read-only).
-- Returns per-cohort metrics for Academy Levels (A/B/C/D, from current
-- active membership, except exams/games/points/awards which keep their
-- stored level snapshots) and custom groups (current active membership).
-- Active students only. Reversals in point_transactions already carry
-- negative points, so net points are a plain SUM. Vocabulary "mastered"
-- counts vocabulary_progress rows in 'review' state (SRS core learned).
-- Reverse with 20261229000201_group_analytics_down.sql (drops both).

create or replace function public.get_group_analytics(p_from date, p_to date)
returns jsonb
language plpgsql
security definer
set search_path = public
as $func$
declare
  v_role text;
  v_cohorts jsonb;
  v_weekly_att jsonb;
  v_weekly_hw jsonb;
  v_weekly_exam jsonb;
  v_weekly_online jsonb;
begin
  select role into v_role from public.profiles where id = auth.uid();
  if coalesce(v_role, '') <> 'administrator' then
    raise exception 'Only administrators can call this function.';
  end if;

  with act as (
    select id, level, group_id, profile_id from public.students where status = 'Active'
  ),
  cohorts as (
    select 'level:' || lvl as key, 'level' as kind, lvl as code, null::bigint as gid
    from (select distinct level as lvl from act where level is not null and level <> '') s
    union all
    select 'custom:' || g.id, 'custom', null, g.id from public.groups g
  ),
  per as (
    select
      c.key, c.kind, c.code, c.gid,
      (select count(*) from (select id, level, group_id, profile_id from public.students where status = 'Active') s where (c.kind = 'level' and s.level = c.code) or (c.kind = 'custom' and s.group_id = c.gid)) as students_n,
      -- attendance
      (select count(*) from public.attendance a join (select id, level, group_id, profile_id from public.students where status = 'Active') s on s.id = a.student_id
        where ((c.kind = 'level' and s.level = c.code) or (c.kind = 'custom' and s.group_id = c.gid))
          and a.date between p_from and p_to) as att_n,
      (select count(*) from public.attendance a join (select id, level, group_id, profile_id from public.students where status = 'Active') s on s.id = a.student_id
        where ((c.kind = 'level' and s.level = c.code) or (c.kind = 'custom' and s.group_id = c.gid))
          and a.date between p_from and p_to and a.status = 'Present') as att_present,
      (select count(*) from public.attendance a join (select id, level, group_id, profile_id from public.students where status = 'Active') s on s.id = a.student_id
        where ((c.kind = 'level' and s.level = c.code) or (c.kind = 'custom' and s.group_id = c.gid))
          and a.date between p_from and p_to and a.status = 'Late') as att_late,
      -- homework stages (eligible = non-locked; period anchored to homework due date,
      -- fallback created_at; started_at is NULL on prod so it is not used as window)
      (select count(*) from public.homework_stage_progress hsp
        join public.homework hw on hw.id = hsp.homework_id
        join (select id, level, group_id, profile_id from public.students where status = 'Active') s on s.id = hsp.student_id
        where ((c.kind = 'level' and s.level = c.code) or (c.kind = 'custom' and s.group_id = c.gid))
          and hsp.status <> 'locked'
          and coalesce(hw.due_date, hw.created_at::date) between p_from and p_to) as hw_instances,
      (select count(*) from public.homework_stage_progress hsp
        join public.homework hw on hw.id = hsp.homework_id
        join (select id, level, group_id, profile_id from public.students where status = 'Active') s on s.id = hsp.student_id
        where ((c.kind = 'level' and s.level = c.code) or (c.kind = 'custom' and s.group_id = c.gid))
          and hsp.status = 'completed'
          and coalesce(hw.due_date, hw.created_at::date) between p_from and p_to) as hw_completed,
      (select sum(hsp.points_earned) from public.homework_stage_progress hsp
        join public.homework hw on hw.id = hsp.homework_id
        join (select id, level, group_id, profile_id from public.students where status = 'Active') s on s.id = hsp.student_id
        where ((c.kind = 'level' and s.level = c.code) or (c.kind = 'custom' and s.group_id = c.gid))
          and hsp.status <> 'locked' and hsp.total_points > 0
          and coalesce(hw.due_date, hw.created_at::date) between p_from and p_to) as hw_points_earned,
      (select sum(hsp.total_points) from public.homework_stage_progress hsp
        join public.homework hw on hw.id = hsp.homework_id
        join (select id, level, group_id, profile_id from public.students where status = 'Active') s on s.id = hsp.student_id
        where ((c.kind = 'level' and s.level = c.code) or (c.kind = 'custom' and s.group_id = c.gid))
          and hsp.status <> 'locked' and hsp.total_points > 0
          and coalesce(hw.due_date, hw.created_at::date) between p_from and p_to) as hw_points_total,
      (select count(*) from public.homework_stage_progress hsp
        join public.homework hw on hw.id = hsp.homework_id
        join (select id, level, group_id, profile_id from public.students where status = 'Active') s on s.id = hsp.student_id
        where ((c.kind = 'level' and s.level = c.code) or (c.kind = 'custom' and s.group_id = c.gid))
          and hsp.status = 'completed'
          and coalesce(hw.due_date, hw.created_at::date) between p_from and p_to
          and hw.due_date is not null and hw.due_date <> '2026-09-18'::date
          and hsp.completed_at is not null and hsp.completed_at::date <= hw.due_date) as hw_ontime,
      -- on-time denominator: completed stages with reliable (non-missing, non-legacy) deadline
      (select count(*) from public.homework_stage_progress hsp
        join public.homework hw on hw.id = hsp.homework_id
        join (select id, level, group_id, profile_id from public.students where status = 'Active') s on s.id = hsp.student_id
        where ((c.kind = 'level' and s.level = c.code) or (c.kind = 'custom' and s.group_id = c.gid))
          and hsp.status = 'completed'
          and coalesce(hw.due_date, hw.created_at::date) between p_from and p_to
          and hw.due_date is not null and hw.due_date <> '2026-09-18'::date) as hw_ontime_eligible,
      -- homework activity: actual completions in selected period (independent of due-date window)
      (select count(*) from public.homework_stage_progress hsp
        join (select id, level, group_id, profile_id from public.students where status = 'Active') s on s.id = hsp.student_id
        where ((c.kind = 'level' and s.level = c.code) or (c.kind = 'custom' and s.group_id = c.gid))
          and hsp.status = 'completed' and hsp.completed_at is not null
          and hsp.completed_at::date between p_from and p_to) as hw_activity_completed,
      -- homework question answers (accuracy, separate from completion)
      (select count(*) from public.homework_answers ha join (select id, level, group_id, profile_id from public.students where status = 'Active') s on s.id = ha.student_id
        where ((c.kind = 'level' and s.level = c.code) or (c.kind = 'custom' and s.group_id = c.gid))
          and ha.submitted_at::date between p_from and p_to) as hw_answers_n,
      (select count(*) from public.homework_answers ha join (select id, level, group_id, profile_id from public.students where status = 'Active') s on s.id = ha.student_id
        where ((c.kind = 'level' and s.level = c.code) or (c.kind = 'custom' and s.group_id = c.gid))
          and ha.submitted_at::date between p_from and p_to and ha.is_correct) as hw_answers_correct,
      -- exams (level cohorts by stored exam level; custom by current membership)
      (select count(*) from public.exam_scores es join public.exams e on e.id = es.exam_id join (select id, level, group_id, profile_id from public.students where status = 'Active') s on s.id = es.student_id
        where ((c.kind = 'level' and e.level = c.code) or (c.kind = 'custom' and s.group_id = c.gid))
          and coalesce(es.submitted_at::date, e.exam_date) between p_from and p_to) as exam_n,
      (select count(*) from public.exam_scores es join public.exams e on e.id = es.exam_id join (select id, level, group_id, profile_id from public.students where status = 'Active') s on s.id = es.student_id
        where ((c.kind = 'level' and e.level = c.code) or (c.kind = 'custom' and s.group_id = c.gid))
          and es.submitted_at is null and e.exam_date between p_from and p_to) as exam_undated_n,
      (select avg(100.0 * es.score / nullif(e.max_score, 0)) from public.exam_scores es join public.exams e on e.id = es.exam_id join (select id, level, group_id, profile_id from public.students where status = 'Active') s on s.id = es.student_id
        where ((c.kind = 'level' and e.level = c.code) or (c.kind = 'custom' and s.group_id = c.gid))
          and coalesce(es.submitted_at::date, e.exam_date) between p_from and p_to and e.max_score > 0) as exam_avg_pct,
      -- online tests
      (select count(*) from public.online_test_attempts ota join (select id, level, group_id, profile_id from public.students where status = 'Active') s on s.id = ota.student_id
        where ((c.kind = 'level' and s.level = c.code) or (c.kind = 'custom' and s.group_id = c.gid))
          and ota.status = 'submitted' and ota.submitted_at::date between p_from and p_to) as online_n,
      (select avg(ota.percentage) from public.online_test_attempts ota join (select id, level, group_id, profile_id from public.students where status = 'Active') s on s.id = ota.student_id
        where ((c.kind = 'level' and s.level = c.code) or (c.kind = 'custom' and s.group_id = c.gid))
          and ota.status = 'submitted' and ota.submitted_at::date between p_from and p_to) as online_avg_pct,
      -- curriculum (stock % vs level cap + period completions)
      (select count(*) from public.student_lesson_progress slp join (select id, level, group_id, profile_id from public.students where status = 'Active') s on s.id = slp.student_id
        where ((c.kind = 'level' and s.level = c.code) or (c.kind = 'custom' and s.group_id = c.gid))
          and slp.status = 'completed') as curr_completed_total,
      (select count(*) from public.student_lesson_progress slp join (select id, level, group_id, profile_id from public.students where status = 'Active') s on s.id = slp.student_id
        where ((c.kind = 'level' and s.level = c.code) or (c.kind = 'custom' and s.group_id = c.gid))
          and slp.status = 'completed' and slp.completed_at::date between p_from and p_to) as curr_period_completed,
      (select avg(100.0 * done.n / cp.max_available_lesson)
         from (select id, level, group_id, profile_id from public.students where status = 'Active') s
         join public.curriculum_progress cp on cp.level = s.level
         join lateral (select count(*) as n from public.student_lesson_progress slp
                        where slp.student_id = s.id and slp.status = 'completed') done on true
        where ((c.kind = 'level' and s.level = c.code) or (c.kind = 'custom' and s.group_id = c.gid))
          and cp.max_available_lesson > 0) as curr_overall_pct,
      -- games (level cohorts by stored academy_level snapshot; custom by membership)
      (select count(*) from public.game_sessions gs join (select id, level, group_id, profile_id from public.students where status = 'Active') s on s.id = gs.student_id
        where ((c.kind = 'level' and gs.academy_level = c.code) or (c.kind = 'custom' and s.group_id = c.gid))
          and gs.played_at::date between p_from and p_to) as game_sessions,
      (select sum(gs.words_correct) from public.game_sessions gs join (select id, level, group_id, profile_id from public.students where status = 'Active') s on s.id = gs.student_id
        where ((c.kind = 'level' and gs.academy_level = c.code) or (c.kind = 'custom' and s.group_id = c.gid))
          and gs.played_at::date between p_from and p_to) as game_words_correct,
      (select sum(gs.words_total) from public.game_sessions gs join (select id, level, group_id, profile_id from public.students where status = 'Active') s on s.id = gs.student_id
        where ((c.kind = 'level' and gs.academy_level = c.code) or (c.kind = 'custom' and s.group_id = c.gid))
          and gs.played_at::date between p_from and p_to) as game_words_total,
      -- recognition points (reversals carry negative points; plain SUM nets them)
      (select coalesce(sum(pt.points), 0) from public.point_transactions pt join (select id, level, group_id, profile_id from public.students where status = 'Active') s on s.id = pt.student_id
        where ((c.kind = 'level' and s.level = c.code) or (c.kind = 'custom' and s.group_id = c.gid))
          and coalesce(pt.lesson_date, pt.created_at::date) between p_from and p_to) as points_net,
      -- recognition awards (non-superseded)
      (select count(*) from public.recognition_awards ra
        where ((c.kind = 'level' and ra.level = c.code)
               or (c.kind = 'custom' and exists (select 1 from (select id, level, group_id, profile_id from public.students where status = 'Active') s where s.id = ra.student_id and s.group_id = c.gid)))
          and ra.superseded_at is null and ra.period_start between p_from and p_to) as awards_n,
      -- vocabulary adoption/mastery coverage (SRS progress joined via profile)
      (select count(distinct vp.user_id) from public.vocabulary_progress vp join (select id, level, group_id, profile_id from public.students where status = 'Active') s on s.profile_id = vp.user_id
        where (c.kind = 'level' and s.level = c.code) or (c.kind = 'custom' and s.group_id = c.gid)) as vocab_adopted,
      (select count(distinct vp.user_id) from public.vocabulary_progress vp join (select id, level, group_id, profile_id from public.students where status = 'Active') s on s.profile_id = vp.user_id
        where ((c.kind = 'level' and s.level = c.code) or (c.kind = 'custom' and s.group_id = c.gid))
          and vp.state = 'review') as vocab_mastered_users
    from cohorts c
  )
  select jsonb_agg(to_jsonb(per)) into v_cohorts from per;

  select coalesce(jsonb_agg(row_to_json(w)), '[]'::jsonb) into v_weekly_att
  from (
    select 'level:' || s.level as cohort, date_trunc('week', a.date)::date as week,
           count(*) as n,
           round(100.0 * count(*) filter (where a.status in ('Present', 'Late')) / count(*), 1) as att_pct
    from public.attendance a join (select id, level, group_id, profile_id from public.students where status = 'Active') s on s.id = a.student_id
    where coalesce(s.level, '') <> '' and a.date between p_from and p_to
    group by 1, 2
    union all
    select 'custom:' || s.group_id, date_trunc('week', a.date)::date,
           count(*),
           round(100.0 * count(*) filter (where a.status in ('Present', 'Late')) / count(*), 1)
    from public.attendance a join (select id, level, group_id, profile_id from public.students where status = 'Active') s on s.id = a.student_id
    where s.group_id is not null and a.date between p_from and p_to
    group by 1, 2
  ) w;

  select coalesce(jsonb_agg(row_to_json(w)), '[]'::jsonb) into v_weekly_hw
  from (
    select 'level:' || s.level as cohort, date_trunc('week', hsp.completed_at)::date as week,
           count(*) as completed
    from public.homework_stage_progress hsp join (select id, level, group_id, profile_id from public.students where status = 'Active') s on s.id = hsp.student_id
    where coalesce(s.level, '') <> '' and hsp.status = 'completed'
      and hsp.completed_at::date between p_from and p_to
    group by 1, 2
    union all
    select 'custom:' || s.group_id, date_trunc('week', hsp.completed_at)::date, count(*)
    from public.homework_stage_progress hsp join (select id, level, group_id, profile_id from public.students where status = 'Active') s on s.id = hsp.student_id
    where s.group_id is not null and hsp.status = 'completed'
      and hsp.completed_at::date between p_from and p_to
    group by 1, 2
  ) w;

  select coalesce(jsonb_agg(row_to_json(w)), '[]'::jsonb) into v_weekly_exam
  from (
    select 'level:' || e.level as cohort, date_trunc('week', coalesce(es.submitted_at, e.exam_date::timestamp))::date as week,
           count(*) as n, round(avg(100.0 * es.score / nullif(e.max_score, 0))::numeric, 1) as avg_pct
    from public.exam_scores es join public.exams e on e.id = es.exam_id
    join (select id, level, group_id, profile_id from public.students where status = 'Active') s on s.id = es.student_id
    where e.max_score > 0 and coalesce(es.submitted_at::date, e.exam_date) between p_from and p_to
    group by 1, 2
    union all
    select 'custom:' || s.group_id, date_trunc('week', coalesce(es.submitted_at, e.exam_date::timestamp))::date,
           count(*), round(avg(100.0 * es.score / nullif(e.max_score, 0))::numeric, 1)
    from public.exam_scores es join public.exams e on e.id = es.exam_id
    join (select id, level, group_id, profile_id from public.students where status = 'Active') s on s.id = es.student_id
    where s.group_id is not null and e.max_score > 0 and coalesce(es.submitted_at::date, e.exam_date) between p_from and p_to
    group by 1, 2
  ) w;

  select coalesce(jsonb_agg(row_to_json(w)), '[]'::jsonb) into v_weekly_online
  from (
    select 'level:' || s.level as cohort, date_trunc('week', ota.submitted_at)::date as week,
           count(*) as n, round(avg(ota.percentage)::numeric, 1) as avg_pct
    from public.online_test_attempts ota join (select id, level, group_id, profile_id from public.students where status = 'Active') s on s.id = ota.student_id
    where coalesce(s.level, '') <> '' and ota.status = 'submitted'
      and ota.submitted_at::date between p_from and p_to
    group by 1, 2
    union all
    select 'custom:' || s.group_id, date_trunc('week', ota.submitted_at)::date,
           count(*), round(avg(ota.percentage)::numeric, 1)
    from public.online_test_attempts ota join (select id, level, group_id, profile_id from public.students where status = 'Active') s on s.id = ota.student_id
    where s.group_id is not null and ota.status = 'submitted'
      and ota.submitted_at::date between p_from and p_to
    group by 1, 2
  ) w;

  return jsonb_build_object(
    'from', p_from, 'to', p_to,
    'earliest_date', (
      select min(d) from (
        select min(date) as d from public.attendance
        union all select min(exam_date) from public.exams
        union all select min(created_at::date) from public.students
        union all select min(played_at::date) from public.game_sessions
        union all select min(created_at::date) from public.homework
      ) x
    ),
    'cohorts', coalesce(v_cohorts, '[]'::jsonb),
    'weekly', jsonb_build_object(
      'attendance', v_weekly_att, 'homework', v_weekly_hw,
      'exams', v_weekly_exam, 'online', v_weekly_online));
end $func$;

comment on function public.get_group_analytics(date, date) is
  'Admin-only per-cohort group analytics aggregates (levels + custom groups). Active students only.';

create or replace function public.get_group_attention(p_from date, p_to date)
returns jsonb
language plpgsql
security definer
set search_path = public
as $func$
declare
  v_role text;
  v_rows jsonb;
begin
  select role into v_role from public.profiles where id = auth.uid();
  if coalesce(v_role, '') <> 'administrator' then
    raise exception 'Only administrators can call this function.';
  end if;

  with act as (
    select id, level, group_id from public.students where status = 'Active'
  )
  select coalesce(jsonb_agg(row_to_json(x)), '[]'::jsonb) into v_rows
  from (
    select
      s.id as student_id, s.level, s.group_id,
      (select round(100.0 * count(*) filter (where a.status in ('Present', 'Late')) / nullif(count(*), 0), 1)
         from public.attendance a where a.student_id = s.id and a.date between p_from and p_to) as att_pct,
      (select count(*) from public.attendance a where a.student_id = s.id and a.date between p_from and p_to) as att_n,
      (select round(100.0 * count(*) filter (where hsp.status = 'completed') / nullif(count(*), 0), 1)
         from public.homework_stage_progress hsp join public.homework hw on hw.id = hsp.homework_id
         where hsp.student_id = s.id and hsp.status <> 'locked'
           and coalesce(hw.due_date, hw.created_at::date) between p_from and p_to) as stage_pct,
      (select count(*) from public.homework_stage_progress hsp join public.homework hw on hw.id = hsp.homework_id
         where hsp.student_id = s.id and hsp.status <> 'locked'
           and coalesce(hw.due_date, hw.created_at::date) between p_from and p_to) as stage_n,
      (select round(avg(100.0 * es.score / nullif(e.max_score, 0))::numeric, 1)
         from public.exam_scores es join public.exams e on e.id = es.exam_id
        where es.student_id = s.id and e.max_score > 0 and coalesce(es.submitted_at::date, e.exam_date) between p_from and p_to) as exam_avg_pct,
      (select round(avg(ota.percentage)::numeric, 1)
         from public.online_test_attempts ota
        where ota.student_id = s.id and ota.status = 'submitted'
          and ota.submitted_at::date between p_from and p_to) as online_avg_pct,
      greatest(
        (select max(a.date) from public.attendance a where a.student_id = s.id),
        (select max(ha.submitted_at::date) from public.homework_answers ha where ha.student_id = s.id),
        (select max(ota.submitted_at::date) from public.online_test_attempts ota where ota.student_id = s.id and ota.status = 'submitted'),
        (select max(gs.played_at::date) from public.game_sessions gs where gs.student_id = s.id),
        (select max(slp.updated_at::date) from public.student_lesson_progress slp where slp.student_id = s.id)
      ) as last_activity
    from (select id, level, group_id, profile_id from public.students where status = 'Active') s
  ) x;
  return coalesce(v_rows, '[]'::jsonb);
end $func$;

comment on function public.get_group_attention(date, date) is
  'Admin-only per-student attention signals for active students.';

revoke all on function public.get_group_analytics(date, date) from public;
revoke all on function public.get_group_attention(date, date) from public;
grant execute on function public.get_group_analytics(date, date) to authenticated;
grant execute on function public.get_group_attention(date, date) to authenticated;
