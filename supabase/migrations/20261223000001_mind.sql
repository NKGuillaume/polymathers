create table learn.awaken_links (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  linked_at timestamptz not null default now(),
  unlinked_at timestamptz check (unlinked_at >= linked_at)
);
create unique index awaken_links_open on learn.awaken_links (user_id) where unlinked_at is null;
create index awaken_links_user on learn.awaken_links (user_id);
alter table learn.awaken_links enable row level security;
create policy own_read on learn.awaken_links for select to authenticated using (user_id = (select auth.uid()));
revoke all on learn.awaken_links from public, anon, authenticated;
grant all on learn.awaken_links to service_role;
grant select on learn.awaken_links to authenticated;

create function learn.mind_status(p_user uuid, p_since date default null) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare
  c_pass constant numeric := 0.7;
  c_first constant int := 3;
  c_most constant int := 10;
  c_day_cap constant int := 40;
  c_curve constant numeric := 1.2;
  c_subjects constant numeric := 4;
  c_drop constant numeric := 0.1;
  v_tz text; v_today date; v_result jsonb;
begin
  if p_user is null then raise exception 'null_argument' using errcode = 'P0001'; end if;
  if not exists (select 1 from learn.awaken_links where user_id = p_user and unlinked_at is null) then
    return jsonb_build_object('linked', false);
  end if;
  select timezone into v_tz from learn.profiles where user_id = p_user;
  begin
    v_tz := coalesce(v_tz, 'UTC');
    v_today := (now() at time zone v_tz)::date;
  exception when invalid_parameter_value then
    v_tz := 'UTC';
    v_today := (now() at time zone v_tz)::date;
  end;

  with passes as (
    select c.subject_id, c.id as concept_id, (a.created_at at time zone v_tz)::date as day, min(a.created_at) as at
      from learn.attempts a
      join learn.exercises e on e.id = a.exercise_id
      join learn.concepts c on c.id = e.concept_id
     where a.user_id = p_user and a.status = 'graded' and a.score >= c_pass and a.assessment_id is not null
     group by 1, 2, 3
  ), earned as (
    select subject_id, concept_id, day, at,
           case when before is null then c_first else least(c_most, floor(2 * sqrt(day - before))::int) end as points
      from (select *, lag(day) over (partition by concept_id order by day) as before from passes) p
  ), capped as (
    select subject_id, day, greatest(0, least(points, c_day_cap - coalesce(sum(points) over (
             partition by day order by at, concept_id rows between unbounded preceding and 1 preceding), 0))) as points
      from earned
  ), totals as (
    select subject_id, day, sum(sum(points)) over (partition by subject_id order by day) as total from capped group by 1, 2
  ), curve as (
    select subject_id, day, least(30, c_curve * sqrt(total)) as level from totals
  ), gains as (
    select day, level - coalesce(lag(level) over (partition by subject_id order by day), 0) as gain from curve
  ), studied as (
    select distinct (finished_at at time zone v_tz)::date as day
      from learn.assessments where user_id = p_user and finished_at is not null
  ), missed as (
    select distinct d::date as day
      from learn.awaken_links l
      cross join lateral generate_series(
        ((l.linked_at at time zone v_tz)::date + 1)::timestamp,
        (coalesce((l.unlinked_at at time zone v_tz)::date, v_today) - 1)::timestamp, interval '1 day') d
     where l.user_id = p_user and d::date not in (select day from studied)
  ), changes as (
    select day, sum(delta) as delta
      from (select day, gain / c_subjects as delta from gains union all select day, -c_drop from missed) x
     group by day
  ), running as (
    select day, sum(delta) over (order by day) as x from changes
  ), mind as (
    select coalesce((select x from running order by day desc limit 1) - least(0, (select min(x) from running)), 0) as value
  ), subjects as (
    select s.slug, s.name,
           coalesce((select max(k.level) from curve k where k.subject_id = s.id), 0) as level,
           (select count(*) from learn.concept_state cs join learn.concepts c on c.id = cs.concept_id
             where cs.user_id = p_user and c.subject_id = s.id and cs.due < now() - interval '1 day') as fading
      from learn.subjects s
     where exists (select 1 from learn.pathways p join learn.lessons l on l.pathway_id = p.id
                    where p.subject_id = s.id and p.owner_id is null and l.status = 'published')
  )
  select jsonb_build_object(
    'linked', true,
    'today', v_today,
    'studied_today', exists (select 1 from studied where day = v_today),
    'mind', trunc(least(30, (select value from mind)), 2),
    'subjects', coalesce((select jsonb_agg(jsonb_build_object('slug', slug, 'name', name, 'level', trunc(level, 2), 'fading', fading) order by name) from subjects), '[]'),
    'missed', coalesce((select jsonb_agg(day order by day) from missed where day > p_since), '[]')
  ) into v_result;
  return v_result;
end $$;
revoke execute on function learn.mind_status(uuid, date) from public, anon, authenticated;
grant execute on function learn.mind_status(uuid, date) to service_role;

create schema awaken;
grant usage on schema awaken to authenticated, service_role;
create function awaken.mind_status(p_since date default null) returns jsonb
language sql stable security definer set search_path = '' as $$ select learn.mind_status((select auth.uid()), p_since) $$;
revoke execute on function awaken.mind_status(date) from public, anon;
grant execute on function awaken.mind_status(date) to authenticated, service_role;
