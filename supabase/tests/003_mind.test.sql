begin;
create extension if not exists pgtap;
select no_plan();

insert into auth.users (id, instance_id, email) values
  ('00000000-0000-0000-0000-00000000001a', '00000000-0000-0000-0000-000000000000', 'mind-a@t.test'),
  ('00000000-0000-0000-0000-00000000001b', '00000000-0000-0000-0000-000000000000', 'mind-b@t.test');
insert into learn.profiles (user_id, username, verified_human, timezone) values
  ('00000000-0000-0000-0000-00000000001a', 'pgtap_mia', true, 'UTC'),
  ('00000000-0000-0000-0000-00000000001b', 'pgtap_max', true, 'UTC');
insert into learn.subjects (id, slug, name) values
  ('00000000-0000-0000-0001-0000000000a1', 'pgtap-m1', 'M1'),
  ('00000000-0000-0000-0001-0000000000a2', 'pgtap-m2', 'M2');
insert into learn.pathways (id, subject_id, slug, title) values
  ('00000000-0000-0000-0001-0000000000b1', '00000000-0000-0000-0001-0000000000a1', 'pgtap-m1', 'P'),
  ('00000000-0000-0000-0001-0000000000b2', '00000000-0000-0000-0001-0000000000a2', 'pgtap-m2', 'P');
insert into learn.lessons (id, pathway_id, slug, position, title, status) values
  ('00000000-0000-0000-0001-0000000000c1', '00000000-0000-0000-0001-0000000000b1', 'pgtap-m1', 1, 'L', 'published'),
  ('00000000-0000-0000-0001-0000000000c2', '00000000-0000-0000-0001-0000000000b2', 'pgtap-m2', 1, 'L', 'published');
insert into learn.concepts (id, subject_id, slug, name)
  select ('00000000-0000-0000-0002-' || lpad(i::text, 12, '0'))::uuid,
         ('00000000-0000-0000-0001-0000000000a' || case when i <= 15 then 1 else 2 end)::uuid, 'pgtap-m' || i || '-c', 'C'
    from generate_series(1, 20) i;
insert into learn.exercises (id, lesson_id, slug, concept_id, kind, dimension, prompt)
  select ('00000000-0000-0000-0003-' || lpad(i::text, 12, '0'))::uuid,
         ('00000000-0000-0000-0001-0000000000c' || case when i <= 15 then 1 else 2 end)::uuid, 'pgtap-m' || i || '-e',
         ('00000000-0000-0000-0002-' || lpad(i::text, 12, '0'))::uuid, 'check', 'recall', 'q'
    from generate_series(1, 20) i;

create function pg_temp.study(p_ago int, p_items int[], p_score numeric default 1) returns void language plpgsql as $$
declare v_a uuid := gen_random_uuid(); v_u uuid := '00000000-0000-0000-0000-00000000001a'; v_at timestamptz := now() - make_interval(days => p_ago);
begin
  insert into learn.assessments (id, user_id, concepts, started_at, finished_at)
    values (v_a, v_u, array['00000000-0000-0000-0002-000000000001']::uuid[], v_at, v_at);
  insert into learn.attempts (user_id, exercise_id, answer, status, score, assessment_id, created_at)
    select v_u, ('00000000-0000-0000-0003-' || lpad(i::text, 12, '0'))::uuid, 'x', 'graded', p_score, v_a, v_at from unnest(p_items) i;
end $$;
create function pg_temp.ms(p_since date default null) returns jsonb language sql as $$ select learn.mind_status('00000000-0000-0000-0000-00000000001a', p_since) $$;
create function pg_temp.missed(p_ago int) returns int language sql as $$ select jsonb_array_length(pg_temp.ms((now() at time zone 'UTC')::date - p_ago)->'missed') $$;
create function pg_temp.lvl(p_slug text) returns numeric language sql as $$ select (s->>'level')::numeric from jsonb_array_elements(pg_temp.ms()->'subjects') s where s->>'slug' = p_slug $$;
create function pg_temp.mind() returns numeric language sql as $$ select (pg_temp.ms()->>'mind')::numeric $$;
create function pg_temp.lv(p_points numeric) returns numeric language sql as $$ select trunc(1.2 * sqrt(p_points), 2) $$;
create function pg_temp.fresh() returns void language sql as $$
  delete from learn.attempts where user_id = '00000000-0000-0000-0000-00000000001a';
  delete from learn.assessments where user_id = '00000000-0000-0000-0000-00000000001a';
  delete from learn.awaken_links where user_id = '00000000-0000-0000-0000-00000000001a' $$;
create function pg_temp.link(p_from int, p_to int default null) returns void language sql as $$
  insert into learn.awaken_links (user_id, linked_at, unlinked_at)
  values ('00000000-0000-0000-0000-00000000001a', now() - make_interval(days => p_from), now() - make_interval(days => p_to)) $$;

select is(pg_temp.ms(), '{"linked": false}'::jsonb, 'not linked: nothing is told');
select pg_temp.link(0);
select is(pg_temp.mind(), 0::numeric, 'linked, nothing learned: Mind 0');
select is(pg_temp.ms()->'studied_today', 'false'::jsonb, 'not studied today');

select pg_temp.study(0, array[1], 0.69);
select is(pg_temp.lvl('pgtap-m1'), 0::numeric, 'a miss earns nothing');
select is(pg_temp.ms()->'studied_today', 'true'::jsonb, 'but submitting counts as studying');
insert into learn.attempts (user_id, exercise_id, answer, status, score)
  values ('00000000-0000-0000-0000-00000000001a', '00000000-0000-0000-0003-000000000001', 'x', 'graded', 1);
select is(pg_temp.lvl('pgtap-m1'), 0::numeric, 'an answer outside a recall or review earns nothing');
select pg_temp.study(0, array[1], 0.7);
select is(pg_temp.lvl('pgtap-m1'), pg_temp.lv(3), 'a first pass earns 3');
select pg_temp.study(0, array[1]);
select is(pg_temp.lvl('pgtap-m1'), pg_temp.lv(3), 'the same idea again on the same day earns nothing');
select pg_temp.study(9, array[1]);
select is(pg_temp.lvl('pgtap-m1'), pg_temp.lv(3 + 6), 'remembered after 9 days earns 6');
select pg_temp.study(400, array[1]);
select is(pg_temp.lvl('pgtap-m1'), pg_temp.lv(3 + 10 + 6), 'never more than 10, however long');
select pg_temp.fresh(); select pg_temp.link(0);
select pg_temp.study(0, array(select generate_series(1, 15)));
select is(pg_temp.lvl('pgtap-m1'), pg_temp.lv(40), 'at most 40 points a day');

select pg_temp.fresh(); select pg_temp.link(0);
select pg_temp.study(1, array[1,2,3,4,5]);
create temp table before as select pg_temp.mind() as m;
select pg_temp.study(0, array[6,7,8]);
create temp table deep as select pg_temp.mind() as m;
select pg_temp.fresh(); select pg_temp.link(0);
select pg_temp.study(1, array[1,2,3,4,5]); select pg_temp.study(0, array[16,17,18]);
select cmp_ok((select m from deep), '>', (select m from before), 'going deeper lifts Mind');
select cmp_ok(pg_temp.mind(), '>', (select m from deep), 'the same points in a new subject lift it more');

select is(pg_temp.missed(30), 0, 'days before linking do not count');
select pg_temp.fresh(); select pg_temp.link(4); select pg_temp.study(1, array[1]);
select is(pg_temp.missed(30), 2, 'linked 4 days ago, studied yesterday: 2 missed; the link day and today are free');
select is(pg_temp.missed(3), 1, 'only the days after p_since');
select is(pg_temp.ms()->'missed', '[]'::jsonb, 'no p_since: none listed');
select is(pg_temp.mind(), trunc(1.2 * sqrt(3.0) / 4, 2), 'days missed at Mind 0 leave no debt');
select pg_temp.fresh(); select pg_temp.link(4); select pg_temp.study(4, array[1,2,3,4,5,16,17,18]);
select is(pg_temp.mind(), trunc((1.2 * sqrt(15.0) + 1.2 * sqrt(9.0)) / 4 - 0.3, 2), '3 missed days cost 0.3');
select is(pg_temp.lvl('pgtap-m1'), pg_temp.lv(15), 'a missed day never lowers a subject');
select pg_temp.fresh(); select pg_temp.link(200); select pg_temp.study(150, array[1]); select pg_temp.study(0, array[2]);
select cmp_ok(pg_temp.mind(), '>', 0::numeric, 'after a long absence the next lesson counts at once');
select pg_temp.fresh(); select pg_temp.link(10, 6); select pg_temp.link(2);
select is(pg_temp.missed(30), 4, 'days while unlinked do not count');
select throws_ok($$select pg_temp.link(0)$$, '23505', null, 'one open link');

select is(array(select jsonb_object_keys(pg_temp.ms()) order by 1), array['linked','mind','missed','studied_today','subjects','today'], 'no other fields');

select throws_ok($$select learn.mind_status(null)$$, 'P0001', 'null_argument');
set local role authenticated;
set local request.jwt.claims = '{"sub":"00000000-0000-0000-0000-00000000001b","role":"authenticated"}';
select is(awaken.mind_status(), '{"linked": false}'::jsonb, 'a player gets only their own numbers');
select is((select count(*) from learn.awaken_links), 0::bigint, 'and sees only their own links');
select throws_ok($$insert into learn.awaken_links (user_id) values ('00000000-0000-0000-0000-00000000001b')$$, '42501', null, 'clients cannot write links');
set local request.jwt.claims = '{"sub":"00000000-0000-0000-0000-00000000001a","role":"authenticated"}';
select is(awaken.mind_status()->'linked', 'true'::jsonb, 'the linked player gets Mind');
reset role;
set local role anon;
select throws_ok($$select awaken.mind_status()$$, '42501', null, 'signed out: refused');
reset role;
select * from finish();
rollback;
