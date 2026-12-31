begin;
create extension if not exists pgtap;
select plan(102);

insert into auth.users (id, instance_id, email) values
  ('00000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-000000000000', 'a@t.test'),
  ('00000000-0000-0000-0000-00000000000b', '00000000-0000-0000-0000-000000000000', 'b@t.test'),
  ('00000000-0000-0000-0000-00000000000c', '00000000-0000-0000-0000-000000000000', 'c@t.test'),
  ('00000000-0000-0000-0000-00000000000d', '00000000-0000-0000-0000-000000000000', 'd@t.test'),
  ('00000000-0000-0000-0000-00000000000e', '00000000-0000-0000-0000-000000000000', 'e@t.test'),
  ('00000000-0000-0000-0000-00000000000f', '00000000-0000-0000-0000-000000000000', 'f@t.test');
insert into learn.profiles (user_id, username, verified_human, timezone) values
  ('00000000-0000-0000-0000-00000000000a', 'pgtap_ada', true, 'UTC'),
  ('00000000-0000-0000-0000-00000000000b', 'pgtap_bob', false, 'UTC'),
  ('00000000-0000-0000-0000-00000000000c', 'pgtap_cy', true, 'Pacific/Kiritimati');
alter table learn.profiles disable trigger user;
insert into learn.profiles (user_id, username, verified_human, timezone) values
  ('00000000-0000-0000-0000-00000000000d', 'pgtap_dee', true, 'Not/AZone');
alter table learn.profiles enable trigger user;
insert into learn.subjects (id, slug, name) values ('00000000-0000-0000-0000-0000000000a1', 'pgtap-s', 'S');
insert into learn.concepts (id, subject_id, slug, name) values ('00000000-0000-0000-0000-0000000000e1', '00000000-0000-0000-0000-0000000000a1', 'pgtap-c', 'C');
insert into learn.pathways (id, subject_id, slug, title) values ('00000000-0000-0000-0000-0000000000b1', '00000000-0000-0000-0000-0000000000a1', 'pgtap-p', 'P');
insert into learn.lessons (id, pathway_id, slug, position, title, status) values
  ('00000000-0000-0000-0000-0000000000c1', '00000000-0000-0000-0000-0000000000b1', 'pgtap-l1', 1, 'L1', 'published');
insert into learn.exercises (id, lesson_id, slug, concept_id, kind, dimension, prompt) values
  ('00000000-0000-0000-0000-0000000000d1', '00000000-0000-0000-0000-0000000000c1', 'pgtap-e1', '00000000-0000-0000-0000-0000000000e1', 'check', 'recall', 'q'),
  ('00000000-0000-0000-0000-0000000000d3', '00000000-0000-0000-0000-0000000000c1', 'pgtap-e3', null, 'end_check', 'recall', 'q'),
  ('00000000-0000-0000-0000-0000000000d4', '00000000-0000-0000-0000-0000000000c1', 'pgtap-e4', null, 'end_check', 'recall', 'q');
insert into learn.enrollments (user_id, pathway_id) values
  ('00000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-0000000000b1');

delete from learn.ai_spend where day = (now() at time zone 'UTC')::date;

select throws_ok($$select learn.save_attempt('00000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-0000000000d1', repeat('x', 4001))$$, 'P0001', 'answer_too_long');
select throws_ok($$select learn.save_attempt('00000000-0000-0000-0000-00000000000b', '00000000-0000-0000-0000-0000000000d1', 'x')$$, 'P0001', 'not_enrolled');
insert into learn.assessments (id, user_id, lesson_id, concepts) values
  ('00000000-0000-0000-0000-000000000091', '00000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-0000000000c1', array['00000000-0000-0000-0000-0000000000e1']::uuid[]);
select throws_ok($$insert into learn.assessments (user_id, lesson_id, concepts) values ('00000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-0000000000c1', array['00000000-0000-0000-0000-0000000000e1']::uuid[])$$, '23505', null, 'one open recall per lesson');
select learn.save_attempt('00000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-0000000000d3', 'x', '00000000-0000-0000-0000-000000000091');
select throws_ok($$select learn.save_attempt('00000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-0000000000d3', 'y', '00000000-0000-0000-0000-000000000091')$$, 'P0001', 'already_answered', 'a question is answered once per session');
select throws_ok($$select learn.save_attempt('00000000-0000-0000-0000-00000000000b', '00000000-0000-0000-0000-0000000000d4', 'x', '00000000-0000-0000-0000-000000000091')$$, 'P0001', 'not_enrolled', 'another learner cannot answer into it');
insert into learn.enrollments (user_id, pathway_id) values ('00000000-0000-0000-0000-00000000000b', '00000000-0000-0000-0000-0000000000b1');
select throws_ok($$select learn.save_attempt('00000000-0000-0000-0000-00000000000b', '00000000-0000-0000-0000-0000000000d4', 'x', '00000000-0000-0000-0000-000000000091')$$, 'P0001', 'assessment_closed', 'not even when enrolled');
delete from learn.enrollments where user_id = '00000000-0000-0000-0000-00000000000b';
select learn.save_attempt('00000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-0000000000d4', 'x');
select is((select count(*) from learn.lesson_progress where user_id = '00000000-0000-0000-0000-00000000000a' and completed_at is not null), 0::bigint, 'answering every end_check does not complete a lesson');
select learn.finish_assessment('00000000-0000-0000-0000-00000000000b', '00000000-0000-0000-0000-000000000091', '{}');
select is((select finished_at from learn.assessments where id = '00000000-0000-0000-0000-000000000091'), null, 'another learner cannot finish it');
select learn.finish_assessment('00000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-000000000091', '{"concepts":{}}');
select is((select count(*) from learn.lesson_progress where user_id = '00000000-0000-0000-0000-00000000000a' and completed_at is not null), 1::bigint, 'finishing the recall completes the lesson');
select throws_ok($$select learn.save_attempt('00000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-0000000000d1', 'x', '00000000-0000-0000-0000-000000000091')$$, 'P0001', 'assessment_closed', 'no answers after it is finished');
update learn.lesson_progress set completed_at = '2000-01-01' where user_id = '00000000-0000-0000-0000-00000000000a';
insert into learn.assessments (id, user_id, lesson_id, concepts) values
  ('00000000-0000-0000-0000-000000000092', '00000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-0000000000c1', array['00000000-0000-0000-0000-0000000000e1']::uuid[]);
select learn.finish_assessment('00000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-000000000092', '{}');
select is((select completed_at from learn.lesson_progress where user_id = '00000000-0000-0000-0000-00000000000a'), '2000-01-01'::timestamptz, 'completed_at not overwritten');

create temp table t1 as select learn.save_attempt('00000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-0000000000d1', 'ans') as id;
select is(learn.record_result((select id from t1), '{"ok":1}', 0.5, 0.4, '{}', now(), 5, 'm'), 'stale', 'stale on wrong evidence');
select is((select status from learn.attempts where id = (select id from t1)), 'pending', 'stale leaves attempt pending');
select is(learn.record_result((select id from t1), '{"ok":1}', 0.5, 0.4, '{}', now(), 0, 'm'), 'ok', 'record ok');
select is((select evidence_count from learn.concept_state where concept_id = '00000000-0000-0000-0000-0000000000e1'), 1, 'evidence incremented');
select is(learn.record_result((select id from t1), '{"ok":1}', 0.5, 0.4, '{}', now(), 1, 'm'), 'already_graded', 'twice is already_graded');

select is(learn.take_ai_call('00000000-0000-0000-0000-00000000000b', 'grade', 5, 1000, 0), 'unverified');
select is(learn.take_ai_call('00000000-0000-0000-0000-00000000000a', 'grade', 1, 1000, 0), 'ok');
select is(learn.take_ai_call('00000000-0000-0000-0000-00000000000a', 'grade', 1, 1000, 0), 'user_limit');
select is(learn.take_ai_call('00000000-0000-0000-0000-00000000000c', 'grade', 5, 1000, 0), 'ok');
select is((select day from learn.ai_usage where user_id = '00000000-0000-0000-0000-00000000000c'), (now() at time zone 'Pacific/Kiritimati')::date, 'profile tz day');
select learn.add_ai_spend('00000000-0000-0000-0000-00000000000a', 10, 500, 0);
select is(learn.take_ai_call('00000000-0000-0000-0000-00000000000a', 'grade', 5, 500, 0), 'global_cap');

delete from learn.ai_spend;
select is(learn.take_ai_call('00000000-0000-0000-0000-00000000000c', 'grade', 50, 1000, 400), 'ok', 'reserve 400 of 1000');
select is((select reserved from learn.ai_spend), 400::numeric, 'reservation recorded');
select is(learn.take_ai_call('00000000-0000-0000-0000-00000000000c', 'grade', 50, 1000, 400), 'ok', 'reserve 800 of 1000');
select is(learn.take_ai_call('00000000-0000-0000-0000-00000000000c', 'grade', 50, 1000, 400), 'global_cap', 'a third worst case would pass the cap');
select is((select reserved from learn.ai_spend), 800::numeric, 'refused call reserves nothing');
select is(learn.take_ai_call('00000000-0000-0000-0000-00000000000a', 'grade', 1, 1000, 100), 'user_limit', 'user_limit refusal');
select is((select reserved from learn.ai_spend), 800::numeric, 'user_limit refusal reserves nothing');
select learn.add_ai_spend('00000000-0000-0000-0000-00000000000c', 10, 30, 400);
select is((select (cents, reserved)::text from learn.ai_spend), '(30,400)', 'spend adds the actual cost and releases the reservation');
select is(learn.take_ai_call('00000000-0000-0000-0000-00000000000c', 'grade', 50, 1000, 400), 'ok', 'released room is usable again');
select learn.add_ai_spend('00000000-0000-0000-0000-00000000000c', 0, 0, 5000);
select is((select reserved from learn.ai_spend), 0::numeric, 'release never goes below zero');
select throws_ok($$select learn.take_ai_call('00000000-0000-0000-0000-00000000000c', 'grade', 50, 1000, -1)$$, 'P0001', 'negative_spend', 'take_ai_call: negative reservation rejected');
select throws_ok($$select learn.add_ai_spend('00000000-0000-0000-0000-00000000000c', 0, 0, -1)$$, 'P0001', 'negative_spend', 'add_ai_spend: negative release rejected');

select is(learn.take_ai_call('00000000-0000-0000-0000-00000000000d', 'grade', 5, 100000, 0), 'ok', 'bad tz: take_ai_call ok');
select learn.add_ai_spend('00000000-0000-0000-0000-00000000000d', 7, 3, 0);
select is((select day from learn.ai_usage where user_id = '00000000-0000-0000-0000-00000000000d'), (now() at time zone 'UTC')::date, 'bad tz: usage on UTC day');
select is((select tokens from learn.ai_usage where user_id = '00000000-0000-0000-0000-00000000000d'), 7, 'bad tz: add_ai_spend recorded usage');
select is((select cents from learn.ai_spend where day = (now() at time zone 'UTC')::date), 33::numeric, 'bad tz: spend counted globally');

select lives_ok($$insert into learn.profiles (user_id, username, timezone) values ('00000000-0000-0000-0000-00000000000e', 'pgtap_eve', 'America/New_York')$$, 'IANA zone accepted on insert');
select throws_ok($$insert into learn.profiles (user_id, timezone) values ('00000000-0000-0000-0000-00000000000f', 'XXX-167')$$, 'P0001', 'invalid_timezone', 'POSIX offset zone rejected');
select throws_ok($$update learn.profiles set timezone = 'posix/Europe/Paris' where user_id = '00000000-0000-0000-0000-00000000000e'$$, 'P0001', 'invalid_timezone', 'posix/ zone rejected');
select lives_ok($$update learn.profiles set timezone = 'Europe/Paris' where user_id = '00000000-0000-0000-0000-00000000000e'$$, 'first change after insert is free');
select throws_ok($$update learn.profiles set timezone = 'Asia/Tokyo' where user_id = '00000000-0000-0000-0000-00000000000e'$$, 'P0001', 'timezone_change_too_soon', 'second change within 24h rejected');
select lives_ok($$update learn.profiles set timezone = 'Europe/Paris' where user_id = '00000000-0000-0000-0000-00000000000e'$$, 're-saving the same zone is not a change');
set local role service_role;
update learn.profiles set timezone_changed_at = now() - interval '48 hours' where user_id = '00000000-0000-0000-0000-00000000000e';
reset role;
select is((select timezone_changed_at from learn.profiles where user_id = '00000000-0000-0000-0000-00000000000e'), now(), 'service_role cannot backdate the stamp');
alter table learn.profiles disable trigger user;
update learn.profiles set timezone_changed_at = now() - interval '25 hours' where user_id = '00000000-0000-0000-0000-00000000000e';
alter table learn.profiles enable trigger user;
select lives_ok($$update learn.profiles set timezone = 'Asia/Tokyo' where user_id = '00000000-0000-0000-0000-00000000000e'$$, 'change accepted 25h after the last');
insert into learn.profiles (user_id, timezone, timezone_changed_at) values ('00000000-0000-0000-0000-00000000000f', 'UTC', now() - interval '48 hours');
select is((select timezone_changed_at from learn.profiles where user_id = '00000000-0000-0000-0000-00000000000f'), '-infinity'::timestamptz, 'insert stores the stamp as -infinity');

create temp table spend_before as select coalesce((select cents from learn.ai_spend where day = (now() at time zone 'UTC')::date), 0) as c;
select lives_ok($$select learn.add_ai_spend('00000000-0000-0000-0000-0000000000ff', 1, 7, 0)$$, 'spend for unknown user does not raise');
select is((select cents from learn.ai_spend where day = (now() at time zone 'UTC')::date) - (select c from spend_before), 7::numeric, 'spend for unknown user raises ai_spend');
select throws_ok($$select learn.add_ai_spend('00000000-0000-0000-0000-00000000000a', 1, -5, 0)$$, 'P0001', 'negative_spend', 'add_ai_spend: negative cents rejected');

select is(learn.email_for_username('PGTAP_ADA'), 'a@t.test');

create temp table t2 as select learn.save_attempt('00000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-0000000000d1', 'ans2') as id;
select throws_ok($$select learn.save_attempt(null, '00000000-0000-0000-0000-0000000000d1', 'x')$$, 'P0001', 'null_argument', 'save_attempt: null p_user');
select throws_ok($$select learn.record_result((select id from t2), '{"ok":1}', 0.5, 0.4, '{}', now(), null, 'm')$$, 'P0001', 'null_argument', 'record_result: null p_expected_evidence');
select throws_ok($$select learn.record_result((select id from t2), '{"ok":1}', 0.5, 0.4, null, now(), 1, 'm')$$, 'P0001', 'null_argument', 'record_result: null p_card on a concept exercise');
create temp table t3 as select learn.save_attempt('00000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-0000000000d3', 'z') as id;
select lives_ok($$select learn.record_result((select id from t3), '{"ok":1}', 1, null, null, null, 0, 'm')$$, 'record_result: concept-less exercise accepts null mastery, card, due');
select is((select status from learn.attempts where id = (select id from t3)), 'graded', 'concept-less attempt graded');
select throws_ok($$select learn.take_ai_call('00000000-0000-0000-0000-00000000000a', 'grade', 5, null, 0)$$, 'P0001', 'null_argument', 'take_ai_call: null p_global_cap_cents');
select throws_ok($$select learn.add_ai_spend('00000000-0000-0000-0000-00000000000a', 1, null, 0)$$, 'P0001', 'null_argument', 'add_ai_spend: null p_cents');
select throws_ok($$select learn.take_ai_call('00000000-0000-0000-0000-00000000000a', 'grade', 5, 1000, null)$$, 'P0001', 'null_argument', 'take_ai_call: null p_reserve_cents');
select throws_ok($$select learn.add_ai_spend('00000000-0000-0000-0000-00000000000a', 1, 1, null)$$, 'P0001', 'null_argument', 'add_ai_spend: null p_release_cents');
select throws_ok($$select learn.email_for_username(null)$$, 'P0001', 'null_argument', 'email_for_username: null p_username');

insert into learn.exercises (id, lesson_id, slug, concept_id, kind, dimension, prompt) values ('00000000-0000-0000-0000-0000000000d5', '00000000-0000-0000-0000-0000000000c1', 'pgtap-e5', '00000000-0000-0000-0000-0000000000e1', 'end_check', 'recall', 'q');
insert into learn.enrollments (user_id, pathway_id) values ('00000000-0000-0000-0000-00000000000c', '00000000-0000-0000-0000-0000000000b1');
select throws_ok($$insert into learn.assessments (user_id, concepts, test_out) values ('00000000-0000-0000-0000-00000000000c', array['00000000-0000-0000-0000-0000000000e1']::uuid[], true)$$, '23514', null, 'a test-out belongs to a lesson');
insert into learn.assessments (id, user_id, lesson_id, concepts, test_out) values ('00000000-0000-0000-0000-000000000093', '00000000-0000-0000-0000-00000000000c', '00000000-0000-0000-0000-0000000000c1', array['00000000-0000-0000-0000-0000000000e1']::uuid[], true);
create temp table t4 as select learn.save_attempt('00000000-0000-0000-0000-00000000000c', '00000000-0000-0000-0000-0000000000d5', 'x', '00000000-0000-0000-0000-000000000093') as id;
select throws_ok($$select learn.record_result((select id from t4), '{"ok":1}', 0, null, '{}', null, 0, 'm')$$, 'P0001', 'null_argument', 'a half-empty result is refused');
select is(learn.record_result((select id from t4), '{"ok":1}', 0, null, null, null, 0, 'm'), 'ok', 'a missed test-out answer is graded');
select is((select count(*) from learn.concept_state where user_id = '00000000-0000-0000-0000-00000000000c'), 0::bigint, 'and leaves an untaught idea out of the reviews');
select learn.finish_assessment('00000000-0000-0000-0000-00000000000c', '00000000-0000-0000-0000-000000000093', '{"concepts":{"00000000-0000-0000-0000-0000000000e1":"gap"}}');
select is((select count(*) from learn.lesson_progress where user_id = '00000000-0000-0000-0000-00000000000c' and completed_at is not null), 0::bigint, 'a missed test-out does not complete the lesson');
insert into learn.assessments (id, user_id, lesson_id, concepts, test_out) values ('00000000-0000-0000-0000-000000000094', '00000000-0000-0000-0000-00000000000c', '00000000-0000-0000-0000-0000000000c1', array['00000000-0000-0000-0000-0000000000e1']::uuid[], true);
select learn.finish_assessment('00000000-0000-0000-0000-00000000000c', '00000000-0000-0000-0000-000000000094', '{}');
select is((select count(*) from learn.lesson_progress where user_id = '00000000-0000-0000-0000-00000000000c' and completed_at is not null), 0::bigint, 'nor does one without an outcome for each idea');
insert into learn.assessments (id, user_id, lesson_id, concepts, test_out) values ('00000000-0000-0000-0000-000000000095', '00000000-0000-0000-0000-00000000000c', '00000000-0000-0000-0000-0000000000c1', array['00000000-0000-0000-0000-0000000000e1']::uuid[], true);
select learn.finish_assessment('00000000-0000-0000-0000-00000000000c', '00000000-0000-0000-0000-000000000095', '{"concepts":{"00000000-0000-0000-0000-0000000000e1":"secure"}}');
select is((select count(*) from learn.lesson_progress where user_id = '00000000-0000-0000-0000-00000000000c' and completed_at is not null), 1::bigint, 'a passed test-out completes the lesson');

select is((select count(*) from pg_proc p join pg_namespace n on n.oid = p.pronamespace
            where n.nspname = 'learn' and (has_function_privilege('anon', p.oid, 'execute') or has_function_privilege('authenticated', p.oid, 'execute') or not has_function_privilege('service_role', p.oid, 'execute'))), 0::bigint, 'no learn function is executable by clients; all by service_role');
select is((select count(*) from pg_proc p join pg_namespace n on n.oid = p.pronamespace
            where n.nspname = 'learn' and (p.proacl is null or exists (select 1 from aclexplode(p.proacl) a where a.grantee = 0))), 0::bigint, 'no learn function grants PUBLIC execute');

set local role authenticated;
select throws_ok($$select learn.take_ai_call('00000000-0000-0000-0000-00000000000a', 'grade', 1, 1, 0)$$, '42501');
reset role;

insert into learn.lessons (id, pathway_id, slug, position, title, status) values
  ('00000000-0000-0000-0000-0000000000c9', '00000000-0000-0000-0000-0000000000b1', 'pgtap-draft', 99, 'Draft', 'draft');
insert into learn.exercises (id, lesson_id, slug, concept_id, kind, dimension, prompt) values
  ('00000000-0000-0000-0000-0000000000d9', '00000000-0000-0000-0000-0000000000c9', 'pgtap-e9', null, 'check', 'recall', 'q');
select throws_ok($$select learn.save_attempt('00000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-0000000000d9', 'x')$$, 'P0001', 'exercise_not_found', 'save_attempt: draft lesson exercise');

create temp table skips as select learn.save_attempt('00000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-0000000000d1', a) as id, a from unnest(array['I don''t know yet', 'a wrong answer']) a;
select is((select skipped from learn.attempts where id = (select id from skips where a = 'I don''t know yet')), true, 'I don''t know yet is kept as its own result');
select is((select skipped from learn.attempts where id = (select id from skips where a = 'a wrong answer')), false, 'a wrong answer is not');

create temp table u as select '00000000-0000-0000-0000-00000000000a'::uuid as ada, '00000000-0000-0000-0000-00000000000b'::uuid as bob, '00000000-0000-0000-0000-0000000000d6'::uuid as q6, '00000000-0000-0000-0000-0000000000d7'::uuid as q7,
  '00000000-0000-0000-0000-0000000000f1'::uuid as id1, '00000000-0000-0000-0000-0000000000f2'::uuid as id2, '00000000-0000-0000-0000-0000000000f3'::uuid as id3;
insert into learn.exercises (id, lesson_id, slug, concept_id, kind, dimension, prompt) values
  ((select q6 from u), '00000000-0000-0000-0000-0000000000c1', 'pgtap-e6', null, 'check', 'recall', 'q'),
  ((select q7 from u), '00000000-0000-0000-0000-0000000000c1', 'pgtap-e7', null, 'end_check', 'recall', 'q');
create function pg_temp.round_after(p_user uuid, p_exercise uuid, p_answer text, p_answer_id uuid default null) returns int language plpgsql as $f$
declare v_attempt uuid := learn.save_attempt(p_user, p_exercise, p_answer, null, p_answer_id, 10);
begin return (select round from learn.attempts where id = v_attempt); end $f$;
create temp table first_send as select learn.save_attempt(ada, q6, 'x', null, id1, 4200) as id from u;
select is((select round || ' ' || milliseconds from learn.attempts where id = (select id from first_send)), '1 4200', 'an answer keeps its round and time');
select is((select learn.save_attempt(ada, q6, 'x', null, id1, 9000) from u), (select id from first_send), 'the same answer sent twice returns the first one');
select is((select count(*) from learn.attempts, u where user_id = ada and exercise_id = q6), 1::bigint, 'and is saved once');
select is((select milliseconds from learn.attempts where id = (select id from first_send)), 4200, 'with its first time');
select is((select pg_temp.round_after(ada, q6, 'y', id2) from u), 2, 'a second try in the same sitting is round 2');
select is((select pg_temp.round_after(ada, q6, 'z') from u), 3, 'an answer without an id still gets a round');
select learn.save_practice_answer(ada, q6, 1, false, id3, 800) from u;
select is((select round from learn.practice_answers, u where user_id = ada and answer_id = id3), 4, 'practice counts tries made in the lesson');
select learn.save_practice_answer(ada, q6, 0, true, id3, 900) from u;
select is((select count(*) || ' ' || min(milliseconds) from learn.practice_answers, u where user_id = ada and answer_id = id3), '1 800', 'a practice answer sent twice is saved once');
select is((select pg_temp.round_after(ada, q6, 'review', id3) from u), 4, 'a practice answer that is also a review has one round');
update learn.attempts set created_at = now() - interval '13 hours' where user_id = (select ada from u) and exercise_id = (select q6 from u);
update learn.practice_answers set created_at = now() - interval '13 hours' where user_id = (select ada from u) and exercise_id = (select q6 from u);
select is((select pg_temp.round_after(ada, q6, 'later') from u), 1, 'a new sitting starts at round 1');
select is((select pg_temp.round_after(ada, q7, 'other') from u), 1, 'another question has its own rounds');
insert into learn.enrollments (user_id, pathway_id) values ((select bob from u), '00000000-0000-0000-0000-0000000000b1');
select isnt((select learn.save_attempt(bob, q6, 'x', null, id1, 1) from u), (select id from first_send), 'another learner cannot reach an answer by its id');
select is((select round from learn.attempts, u where user_id = bob and answer_id = id1), 1, 'and counts their own rounds');
insert into learn.assessments (id, user_id, lesson_id, concepts) values
  ('00000000-0000-0000-0000-000000000096', (select ada from u), '00000000-0000-0000-0000-0000000000c1', array['00000000-0000-0000-0000-0000000000e1']::uuid[]);
create temp table in_checkpoint as select learn.save_attempt(ada, q7, 'x', '00000000-0000-0000-0000-000000000096', '00000000-0000-0000-0000-0000000000f4', 5) as id from u;
select learn.finish_assessment((select ada from u), '00000000-0000-0000-0000-000000000096', '{"concepts":{}}');
select is((select learn.save_attempt(ada, q7, 'x', '00000000-0000-0000-0000-000000000096', '00000000-0000-0000-0000-0000000000f4', 5) from u), (select id from in_checkpoint), 'an answer sent again after the checkpoint closed returns the saved one');
select throws_ok($$select learn.save_attempt(ada, q7, 'x', '00000000-0000-0000-0000-000000000096', '00000000-0000-0000-0000-0000000000f5', 5) from u$$, 'P0001', 'assessment_closed', 'a new answer after it closed is still refused');
select throws_ok($$select learn.save_attempt(ada, q7, 'x', null, id1, 5) from u$$, 'P0001', 'already_answered', 'one id cannot cover two questions');
select throws_ok($$select learn.save_attempt(ada, q7, 'x', null, null, -1) from u$$, '23514', null, 'a time is never negative');
select throws_ok($$select learn.save_practice_answer(null, q6, 1, false, null, null) from u$$, 'P0001', 'null_argument', 'save_practice_answer: null p_user');
insert into learn.exercises (id, lesson_id, slug, concept_id, kind, dimension, prompt) values
  ('00000000-0000-0000-0000-0000000000d8', '00000000-0000-0000-0000-0000000000c1', 'pgtap-e8', null, 'check', 'recall', 'q'),
  ('00000000-0000-0000-0000-0000000000da', '00000000-0000-0000-0000-0000000000c1', 'pgtap-e10', null, 'end_check', 'recall', 'q');
select is((select pg_temp.round_after(ada, '00000000-0000-0000-0000-0000000000d8', 'one') from u), 1, 'without ids, the first try is round 1');
select is((select pg_temp.round_after(ada, '00000000-0000-0000-0000-0000000000d8', 'two') from u), 2, 'the second is round 2');
select is((select pg_temp.round_after(ada, '00000000-0000-0000-0000-0000000000d8', 'three') from u), 3, 'and the third is round 3');
select learn.save_practice_answer(ada, '00000000-0000-0000-0000-0000000000da', 0, false, '00000000-0000-0000-0000-0000000000fa', 5) from u;
select learn.save_practice_answer(ada, '00000000-0000-0000-0000-0000000000da', 1, false, '00000000-0000-0000-0000-0000000000fb', 5) from u;
select is((select pg_temp.round_after(ada, '00000000-0000-0000-0000-0000000000da', 'review', '00000000-0000-0000-0000-0000000000fa') from u), 1, 'the review of a practice answer keeps its round, even after a later answer');
select is((select pg_temp.round_after(ada, '00000000-0000-0000-0000-0000000000da', 'review', '00000000-0000-0000-0000-0000000000fb') from u), 2, 'and so does the later one');
select is((select count(*) from pg_proc p join pg_namespace n on n.oid = p.pronamespace where n.nspname = 'learn' and p.proname = 'save_attempt'), 1::bigint, 'one save_attempt, so the app before this change still finds it');

select lives_ok($$update learn.exercises set format = 'link' where slug = 'pgtap-e1'$$, 'a question can be a link question');
select throws_ok($$update learn.exercises set format = 'dance' where slug = 'pgtap-e1'$$, '23514', null, 'a format that the app does not know is refused');
set local role service_role;
select ok('link' = any (learn.exercise_formats()), 'the publisher can ask which formats this database takes');
set local role authenticated;
select throws_ok($$select learn.exercise_formats()$$, '42501', null, 'a learner cannot');
reset role;

select * from finish();
rollback;
