begin;
create extension if not exists pgtap;
select plan(20);

insert into auth.users (id, instance_id, email) values
  ('00000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-000000000000', 'a@t.test'),
  ('00000000-0000-0000-0000-00000000000b', '00000000-0000-0000-0000-000000000000', 'b@t.test'),
  ('00000000-0000-0000-0000-00000000000c', '00000000-0000-0000-0000-000000000000', 'c@t.test');
insert into learn.profiles (user_id, username, verified_human, timezone) values
  ('00000000-0000-0000-0000-00000000000a', 'ada', true, 'UTC'),
  ('00000000-0000-0000-0000-00000000000b', 'bob', false, 'UTC'),
  ('00000000-0000-0000-0000-00000000000c', 'cy', true, 'Pacific/Kiritimati');
insert into learn.subjects (id, slug, name) values ('00000000-0000-0000-0000-0000000000a1', 's', 'S');
insert into learn.concepts (id, subject_id, slug, name) values ('00000000-0000-0000-0000-0000000000e1', '00000000-0000-0000-0000-0000000000a1', 'c', 'C');
insert into learn.pathways (id, subject_id, slug, title) values ('00000000-0000-0000-0000-0000000000b1', '00000000-0000-0000-0000-0000000000a1', 'p', 'P');
insert into learn.lessons (id, pathway_id, slug, position, title, status) values
  ('00000000-0000-0000-0000-0000000000c1', '00000000-0000-0000-0000-0000000000b1', 'l1', 1, 'L1', 'published');
insert into learn.exercises (id, lesson_id, slug, concept_id, kind, dimension, prompt) values
  ('00000000-0000-0000-0000-0000000000d1', '00000000-0000-0000-0000-0000000000c1', 'e1', '00000000-0000-0000-0000-0000000000e1', 'check', 'recall', 'q'),
  ('00000000-0000-0000-0000-0000000000d3', '00000000-0000-0000-0000-0000000000c1', 'e3', null, 'end_check', 'recall', 'q'),
  ('00000000-0000-0000-0000-0000000000d4', '00000000-0000-0000-0000-0000000000c1', 'e4', null, 'end_check', 'recall', 'q');
insert into learn.enrollments (user_id, pathway_id) values
  ('00000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-0000000000b1');

-- save_attempt
select throws_ok($$select learn.save_attempt('00000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-0000000000d1', repeat('x', 4001))$$, 'P0001', 'answer_too_long');
select throws_ok($$select learn.save_attempt('00000000-0000-0000-0000-00000000000b', '00000000-0000-0000-0000-0000000000d1', 'x')$$, 'P0001', 'not_enrolled');
select learn.save_attempt('00000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-0000000000d3', 'x');
select is((select count(*) from learn.lesson_progress where completed_at is not null), 0::bigint, 'not complete after first end_check');
select learn.save_attempt('00000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-0000000000d4', 'x');
select is((select count(*) from learn.lesson_progress where completed_at is not null), 1::bigint, 'complete after last end_check');
create temp table t0 as select completed_at from learn.lesson_progress;
select pg_sleep(0.01);
select learn.save_attempt('00000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-0000000000d4', 'y');
select is((select completed_at from learn.lesson_progress), (select completed_at from t0), 'completed_at not overwritten');

-- record_result
create temp table t1 as select learn.save_attempt('00000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-0000000000d1', 'ans') as id;
select is(learn.record_result((select id from t1), '{"ok":1}', 0.5, 0.4, '{}', now(), 5, 'm'), 'stale', 'stale on wrong evidence');
select is((select status from learn.attempts where id = (select id from t1)), 'pending', 'stale leaves attempt pending');
select is(learn.record_result((select id from t1), '{"ok":1}', 0.5, 0.4, '{}', now(), 0, 'm'), 'ok', 'record ok');
select is((select evidence_count from learn.concept_state where concept_id = '00000000-0000-0000-0000-0000000000e1'), 1, 'evidence incremented');
select is(learn.record_result((select id from t1), '{"ok":1}', 0.5, 0.4, '{}', now(), 1, 'm'), 'already_graded', 'twice is already_graded');

-- take_ai_call
select is(learn.take_ai_call('00000000-0000-0000-0000-00000000000b', 'tutor', 5, 1000), 'unverified');
select is(learn.take_ai_call('00000000-0000-0000-0000-00000000000a', 'tutor', 1, 1000), 'ok');
select is(learn.take_ai_call('00000000-0000-0000-0000-00000000000a', 'tutor', 1, 1000), 'user_limit');
select is(learn.take_ai_call('00000000-0000-0000-0000-00000000000c', 'grade', 5, 1000), 'ok');
select is((select day from learn.ai_usage where user_id = '00000000-0000-0000-0000-00000000000c'), (now() at time zone 'Pacific/Kiritimati')::date, 'profile tz day');
select learn.add_ai_spend('00000000-0000-0000-0000-00000000000a', 10, 500);
select is(learn.take_ai_call('00000000-0000-0000-0000-00000000000a', 'grade', 5, 500), 'global_cap');

-- email_for_username
select is(learn.email_for_username('ADA'), 'a@t.test');

-- match_chunks
insert into learn.sources (id, slug, title, license, ai_allowed) values
  ('00000000-0000-0000-0000-0000000000f1', 'ok', 'T', 'cc-by', true),
  ('00000000-0000-0000-0000-0000000000f2', 'no', 'T', 'cc-by', false);
update learn.pathways set source_id = '00000000-0000-0000-0000-0000000000f1';
insert into learn.source_chunks (source_id, locator, ordinal, text, embedding) values
  ('00000000-0000-0000-0000-0000000000f1', 'a', 1, 'near', (select ('[1' || repeat(',0', 1535) || ']')::extensions.vector)),
  ('00000000-0000-0000-0000-0000000000f1', 'b', 2, 'far', (select ('[0,1' || repeat(',0', 1534) || ']')::extensions.vector)),
  ('00000000-0000-0000-0000-0000000000f2', 'c', 1, 'blocked', (select ('[1' || repeat(',0', 1535) || ']')::extensions.vector));
select is((select array_agg(text order by similarity desc) from learn.match_chunks((select ('[1' || repeat(',0', 1535) || ']')::extensions.vector), '00000000-0000-0000-0000-0000000000a1', 5)), array['near','far'], 'match_chunks filters and orders');
select is((select similarity from learn.match_chunks((select ('[1' || repeat(',0', 1535) || ']')::extensions.vector), '00000000-0000-0000-0000-0000000000a1', 1)), 1::float, 'similarity = 1 - distance, k limits');

-- privileges
set local role authenticated;
select throws_ok($$select learn.take_ai_call('00000000-0000-0000-0000-00000000000a', 'tutor', 1, 1)$$, '42501');
reset role;

select * from finish();
rollback;
