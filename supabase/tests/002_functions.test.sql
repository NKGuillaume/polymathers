begin;
create extension if not exists pgtap;
select plan(69);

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
-- plant a legacy invalid zone past the profiles trigger, for the UTC-fallback tests
alter table learn.profiles disable trigger user;
insert into learn.profiles (user_id, username, verified_human, timezone) values
  ('00000000-0000-0000-0000-00000000000d', 'pgtap_dee', true, 'Not/AZone');
alter table learn.profiles enable trigger user;
-- pgtap- slugs and pgtap_ usernames: e2e and published content live in the same local DB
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

-- today's global spend starts empty, whatever the local DB has seen (rolled back at the end)
delete from learn.ai_spend where day = (now() at time zone 'UTC')::date;

select throws_ok($$select learn.save_attempt('00000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-0000000000d1', repeat('x', 4001))$$, 'P0001', 'answer_too_long');
select throws_ok($$select learn.save_attempt('00000000-0000-0000-0000-00000000000b', '00000000-0000-0000-0000-0000000000d1', 'x')$$, 'P0001', 'not_enrolled');
-- a recall session: answers belong to it once each, and finishing it completes the lesson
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

select is(learn.take_ai_call('00000000-0000-0000-0000-00000000000b', 'tutor', 5, 1000, 0), 'unverified');
select is(learn.take_ai_call('00000000-0000-0000-0000-00000000000a', 'tutor', 1, 1000, 0), 'ok');
select is(learn.take_ai_call('00000000-0000-0000-0000-00000000000a', 'tutor', 1, 1000, 0), 'user_limit');
select is(learn.take_ai_call('00000000-0000-0000-0000-00000000000c', 'grade', 5, 1000, 0), 'ok');
select is((select day from learn.ai_usage where user_id = '00000000-0000-0000-0000-00000000000c'), (now() at time zone 'Pacific/Kiritimati')::date, 'profile tz day');
select learn.add_ai_spend('00000000-0000-0000-0000-00000000000a', 10, 500, 0);
select is(learn.take_ai_call('00000000-0000-0000-0000-00000000000a', 'grade', 5, 500, 0), 'global_cap');

-- reservations: a call reserves its worst case under the lock; spend reconciles and releases it
delete from learn.ai_spend;
select is(learn.take_ai_call('00000000-0000-0000-0000-00000000000c', 'grade', 50, 1000, 400), 'ok', 'reserve 400 of 1000');
select is((select reserved from learn.ai_spend), 400::numeric, 'reservation recorded');
select is(learn.take_ai_call('00000000-0000-0000-0000-00000000000c', 'grade', 50, 1000, 400), 'ok', 'reserve 800 of 1000');
select is(learn.take_ai_call('00000000-0000-0000-0000-00000000000c', 'grade', 50, 1000, 400), 'global_cap', 'a third worst case would pass the cap');
select is((select reserved from learn.ai_spend), 800::numeric, 'refused call reserves nothing');
select is(learn.take_ai_call('00000000-0000-0000-0000-00000000000a', 'tutor', 1, 1000, 100), 'user_limit', 'user_limit refusal');
select is((select reserved from learn.ai_spend), 800::numeric, 'user_limit refusal reserves nothing');
select learn.add_ai_spend('00000000-0000-0000-0000-00000000000c', 10, 30, 400);
select is((select (cents, reserved)::text from learn.ai_spend), '(30,400)', 'spend adds the actual cost and releases the reservation');
select is(learn.take_ai_call('00000000-0000-0000-0000-00000000000c', 'grade', 50, 1000, 400), 'ok', 'released room is usable again');
select learn.add_ai_spend('00000000-0000-0000-0000-00000000000c', 0, 0, 5000);
select is((select reserved from learn.ai_spend), 0::numeric, 'release never goes below zero');
select throws_ok($$select learn.take_ai_call('00000000-0000-0000-0000-00000000000c', 'grade', 50, 1000, -1)$$, 'P0001', 'negative_spend', 'take_ai_call: negative reservation rejected');
select throws_ok($$select learn.add_ai_spend('00000000-0000-0000-0000-00000000000c', 0, 0, -1)$$, 'P0001', 'negative_spend', 'add_ai_spend: negative release rejected');

-- invalid timezone falls back to UTC
select is(learn.take_ai_call('00000000-0000-0000-0000-00000000000d', 'tutor', 5, 100000, 0), 'ok', 'bad tz: take_ai_call ok');
select learn.add_ai_spend('00000000-0000-0000-0000-00000000000d', 7, 3, 0);
select is((select day from learn.ai_usage where user_id = '00000000-0000-0000-0000-00000000000d'), (now() at time zone 'UTC')::date, 'bad tz: usage on UTC day');
select is((select tokens from learn.ai_usage where user_id = '00000000-0000-0000-0000-00000000000d'), 7, 'bad tz: add_ai_spend recorded usage');
select is((select cents from learn.ai_spend where day = (now() at time zone 'UTC')::date), 33::numeric, 'bad tz: spend counted globally');

-- profiles timezone trigger: IANA zones only; it owns timezone_changed_at; one change per 24h, the first is free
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
-- backdate past the trigger to reach the end of the 24h window
alter table learn.profiles disable trigger user;
update learn.profiles set timezone_changed_at = now() - interval '25 hours' where user_id = '00000000-0000-0000-0000-00000000000e';
alter table learn.profiles enable trigger user;
select lives_ok($$update learn.profiles set timezone = 'Asia/Tokyo' where user_id = '00000000-0000-0000-0000-00000000000e'$$, 'change accepted 25h after the last');
insert into learn.profiles (user_id, timezone, timezone_changed_at) values ('00000000-0000-0000-0000-00000000000f', 'UTC', now() - interval '48 hours');
select is((select timezone_changed_at from learn.profiles where user_id = '00000000-0000-0000-0000-00000000000f'), '-infinity'::timestamptz, 'insert stores the stamp as -infinity');

-- spend for a deleted or unknown user still counts globally
create temp table spend_before as select coalesce((select cents from learn.ai_spend where day = (now() at time zone 'UTC')::date), 0) as c;
select lives_ok($$select learn.add_ai_spend('00000000-0000-0000-0000-0000000000ff', 1, 7, 0)$$, 'spend for unknown user does not raise');
select is((select cents from learn.ai_spend where day = (now() at time zone 'UTC')::date) - (select c from spend_before), 7::numeric, 'spend for unknown user raises ai_spend');
select throws_ok($$select learn.add_ai_spend('00000000-0000-0000-0000-00000000000a', 1, -5, 0)$$, 'P0001', 'negative_spend', 'add_ai_spend: negative cents rejected');

select is(learn.email_for_username('PGTAP_ADA'), 'a@t.test');

insert into learn.subjects (id, slug, name) values ('00000000-0000-0000-0000-0000000000a2', 'pgtap-s2', 'S2');
insert into learn.sources (id, slug, title, license, ai_allowed) values
  ('00000000-0000-0000-0000-0000000000f1', 'pgtap-ok', 'T', 'cc-by', true),
  ('00000000-0000-0000-0000-0000000000f2', 'pgtap-no', 'T', 'cc-by', false),
  ('00000000-0000-0000-0000-0000000000f3', 'pgtap-other', 'T', 'cc-by', true);
update learn.pathways set source_id = '00000000-0000-0000-0000-0000000000f1' where id = '00000000-0000-0000-0000-0000000000b1';
insert into learn.pathways (subject_id, slug, title, source_id) values
  ('00000000-0000-0000-0000-0000000000a1', 'pgtap-p-no', 'P', '00000000-0000-0000-0000-0000000000f2'),
  ('00000000-0000-0000-0000-0000000000a2', 'pgtap-p-other', 'P', '00000000-0000-0000-0000-0000000000f3');
-- query vector is e1; 'mid' sits between e1 and e2; inserted before 'near' so order differs from insertion order
insert into learn.source_chunks (source_id, locator, ordinal, text, embedding) values
  ('00000000-0000-0000-0000-0000000000f1', 'b', 1, 'far', (select ('[0,1' || repeat(',0', 1534) || ']')::extensions.vector)),
  ('00000000-0000-0000-0000-0000000000f1', 'c', 2, 'mid', (select ('[1,1' || repeat(',0', 1534) || ']')::extensions.vector)),
  ('00000000-0000-0000-0000-0000000000f1', 'a', 3, 'near', (select ('[1' || repeat(',0', 1535) || ']')::extensions.vector)),
  ('00000000-0000-0000-0000-0000000000f1', 'n', 4, 'nullemb', null),
  ('00000000-0000-0000-0000-0000000000f2', 'x', 1, 'blocked', (select ('[1' || repeat(',0', 1535) || ']')::extensions.vector)),
  ('00000000-0000-0000-0000-0000000000f3', 'y', 1, 'othersubject', (select ('[1' || repeat(',0', 1535) || ']')::extensions.vector));
select is(array(select text from learn.match_chunks((select ('[1' || repeat(',0', 1535) || ']')::extensions.vector), '00000000-0000-0000-0000-0000000000a1', 10)), array['near','mid','far'], 'match_chunks: only allowed in-subject non-null, nearest first');
select is((select similarity from learn.match_chunks((select ('[1' || repeat(',0', 1535) || ']')::extensions.vector), '00000000-0000-0000-0000-0000000000a1', 1)), 1::float, 'similarity = 1 - distance, k limits');
-- crowding: 200 nearer chunks that are not ai_allowed must not push the allowed ones out of the HNSW scan
insert into learn.subjects (id, slug, name) values ('00000000-0000-0000-0000-0000000000a3', 'pgtap-s3', 'S3');
insert into learn.sources (id, slug, title, license, ai_allowed) values
  ('00000000-0000-0000-0000-0000000000f4', 'pgtap-ok3', 'T', 'cc-by', true),
  ('00000000-0000-0000-0000-0000000000f5', 'pgtap-no3', 'T', 'cc-by', false);
insert into learn.pathways (subject_id, slug, title, source_id) values
  ('00000000-0000-0000-0000-0000000000a3', 'pgtap-p3-ok', 'P', '00000000-0000-0000-0000-0000000000f4'),
  ('00000000-0000-0000-0000-0000000000a3', 'pgtap-p3-no', 'P', '00000000-0000-0000-0000-0000000000f5');
insert into learn.source_chunks (source_id, locator, ordinal, text, embedding)
  select '00000000-0000-0000-0000-0000000000f5', 'x', i, 'blocked', ('[1,' || (i * 0.0001) || repeat(',0', 1534) || ']')::extensions.vector from generate_series(1, 200) i;
insert into learn.source_chunks (source_id, locator, ordinal, text, embedding)
  select '00000000-0000-0000-0000-0000000000f4', 'y', i, 'allowed' || i, ('[1,' || (0.5 + i * 0.1) || repeat(',0', 1534) || ']')::extensions.vector from generate_series(1, 6) i;
set local enable_seqscan = off; -- force the HNSW path: at this size the planner would otherwise scan the table
select is(array(select text from learn.match_chunks((select ('[1' || repeat(',0', 1535) || ']')::extensions.vector), '00000000-0000-0000-0000-0000000000a3', 5)), array['allowed1','allowed2','allowed3','allowed4','allowed5'], 'match_chunks: crowded allowed chunks still returned, nearest first');
set local enable_seqscan = on;

create temp table t2 as select learn.save_attempt('00000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-0000000000d1', 'ans2') as id;
select throws_ok($$select learn.save_attempt(null, '00000000-0000-0000-0000-0000000000d1', 'x')$$, 'P0001', 'null_argument', 'save_attempt: null p_user');
select throws_ok($$select learn.record_result((select id from t2), '{"ok":1}', 0.5, 0.4, '{}', now(), null, 'm')$$, 'P0001', 'null_argument', 'record_result: null p_expected_evidence');
select throws_ok($$select learn.record_result((select id from t2), '{"ok":1}', 0.5, 0.4, null, now(), 1, 'm')$$, 'P0001', 'null_argument', 'record_result: null p_card on a concept exercise');
create temp table t3 as select learn.save_attempt('00000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-0000000000d3', 'z') as id;
select lives_ok($$select learn.record_result((select id from t3), '{"ok":1}', 1, null, null, null, 0, 'm')$$, 'record_result: concept-less exercise accepts null mastery, card, due');
select is((select status from learn.attempts where id = (select id from t3)), 'graded', 'concept-less attempt graded');
select throws_ok($$select learn.take_ai_call('00000000-0000-0000-0000-00000000000a', 'tutor', 5, null, 0)$$, 'P0001', 'null_argument', 'take_ai_call: null p_global_cap_cents');
select throws_ok($$select learn.add_ai_spend('00000000-0000-0000-0000-00000000000a', 1, null, 0)$$, 'P0001', 'null_argument', 'add_ai_spend: null p_cents');
select throws_ok($$select learn.take_ai_call('00000000-0000-0000-0000-00000000000a', 'tutor', 5, 1000, null)$$, 'P0001', 'null_argument', 'take_ai_call: null p_reserve_cents');
select throws_ok($$select learn.add_ai_spend('00000000-0000-0000-0000-00000000000a', 1, 1, null)$$, 'P0001', 'null_argument', 'add_ai_spend: null p_release_cents');
select throws_ok($$select * from learn.match_chunks((select ('[1' || repeat(',0', 1535) || ']')::extensions.vector), '00000000-0000-0000-0000-0000000000a1', null)$$, 'P0001', 'null_argument', 'match_chunks: null p_k');
select throws_ok($$select learn.email_for_username(null)$$, 'P0001', 'null_argument', 'email_for_username: null p_username');

-- catalog-wide: every learn function is server-only (guards future functions)
select is((select count(*) from pg_proc p join pg_namespace n on n.oid = p.pronamespace
            where n.nspname = 'learn' and (has_function_privilege('anon', p.oid, 'execute') or has_function_privilege('authenticated', p.oid, 'execute') or not has_function_privilege('service_role', p.oid, 'execute'))), 0::bigint, 'no learn function is executable by clients; all by service_role');
select is((select count(*) from pg_proc p join pg_namespace n on n.oid = p.pronamespace
            where n.nspname = 'learn' and (p.proacl is null or exists (select 1 from aclexplode(p.proacl) a where a.grantee = 0))), 0::bigint, 'no learn function grants PUBLIC execute');

-- privileges
set local role authenticated;
select throws_ok($$select learn.take_ai_call('00000000-0000-0000-0000-00000000000a', 'tutor', 1, 1, 0)$$, '42501');
reset role;

-- save_attempt refuses an exercise of a draft lesson, even for an enrolled user
insert into learn.lessons (id, pathway_id, slug, position, title, status) values
  ('00000000-0000-0000-0000-0000000000c9', '00000000-0000-0000-0000-0000000000b1', 'pgtap-draft', 99, 'Draft', 'draft');
insert into learn.exercises (id, lesson_id, slug, concept_id, kind, dimension, prompt) values
  ('00000000-0000-0000-0000-0000000000d9', '00000000-0000-0000-0000-0000000000c9', 'pgtap-e9', null, 'check', 'recall', 'q');
select throws_ok($$select learn.save_attempt('00000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-0000000000d9', 'x')$$, 'P0001', 'exercise_not_found', 'save_attempt: draft lesson exercise');

select * from finish();
rollback;
