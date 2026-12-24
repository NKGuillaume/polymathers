begin;
create extension if not exists pgtap;
select plan(30);

insert into auth.users (id, instance_id, email) values
  ('00000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-000000000000', 'a@t.test'),
  ('00000000-0000-0000-0000-00000000000b', '00000000-0000-0000-0000-000000000000', 'b@t.test');
insert into learn.profiles (user_id, username) values
  ('00000000-0000-0000-0000-00000000000a', 'pgtap_ada'),
  ('00000000-0000-0000-0000-00000000000b', 'pgtap_bob');
insert into learn.subjects (id, slug, name) values ('00000000-0000-0000-0000-0000000000a1', 'pgtap-s', 'S');
insert into learn.pathways (id, subject_id, slug, title) values ('00000000-0000-0000-0000-0000000000b1', '00000000-0000-0000-0000-0000000000a1', 'pgtap-p', 'P');
insert into learn.pathways (id, subject_id, slug, kind, title, owner_id) values
  ('00000000-0000-0000-0000-0000000000b2', '00000000-0000-0000-0000-0000000000a1', 'pgtap-ada-own', 'user', 'Ada: private', '00000000-0000-0000-0000-00000000000a');
insert into learn.lessons (id, pathway_id, slug, position, title, status) values
  ('00000000-0000-0000-0000-0000000000c1', '00000000-0000-0000-0000-0000000000b1', 'pgtap-pub', 1, 'Pub', 'published'),
  ('00000000-0000-0000-0000-0000000000c2', '00000000-0000-0000-0000-0000000000b1', 'pgtap-drf', 2, 'Drf', 'draft');
insert into learn.exercises (id, lesson_id, slug, kind, dimension, prompt) values
  ('00000000-0000-0000-0000-0000000000d1', '00000000-0000-0000-0000-0000000000c1', 'pgtap-e1', 'check', 'recall', 'q'),
  ('00000000-0000-0000-0000-0000000000d2', '00000000-0000-0000-0000-0000000000c2', 'pgtap-e2', 'check', 'recall', 'q');
insert into learn.lesson_progress (user_id, lesson_id) values
  ('00000000-0000-0000-0000-00000000000b', '00000000-0000-0000-0000-0000000000c1');
insert into learn.concepts (id, subject_id, slug, name) values
  ('00000000-0000-0000-0000-0000000000e1', '00000000-0000-0000-0000-0000000000a1', 'pgtap-c1', 'C1'),
  ('00000000-0000-0000-0000-0000000000e2', '00000000-0000-0000-0000-0000000000a1', 'pgtap-c2', 'C2');
insert into learn.concept_links (concept_id, related_id) values ('00000000-0000-0000-0000-0000000000e1', '00000000-0000-0000-0000-0000000000e2');
insert into learn.assessments (user_id, lesson_id, concepts) values
  ('00000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-0000000000c1', array[gen_random_uuid()]),
  ('00000000-0000-0000-0000-00000000000b', '00000000-0000-0000-0000-0000000000c1', array[gen_random_uuid()]);
insert into learn.practice_answers (user_id, exercise_id, score, helped) values
  ('00000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-0000000000d1', 0, false),
  ('00000000-0000-0000-0000-00000000000b', '00000000-0000-0000-0000-0000000000d1', 1, false);

set local role authenticated;
select set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-0000-00000000000a","role":"authenticated"}', true);

select is((select count(*) from learn.profiles), 1::bigint, 'only own profile visible');
select is((select count(*) from learn.lessons where slug = 'pgtap-pub'), 1::bigint, 'published lesson visible');
select is((select count(*) from learn.lessons where slug = 'pgtap-drf'), 0::bigint, 'draft lesson hidden');
select is((select count(*) from learn.exercises where slug like 'pgtap-%'), 1::bigint, 'draft exercise hidden');
select throws_ok($$insert into learn.attempts (user_id, exercise_id, answer) values ('00000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-0000000000d1', 'x')$$, '42501');
select throws_ok($$insert into learn.concept_state (user_id, concept_id) values ('00000000-0000-0000-0000-00000000000a', gen_random_uuid())$$, '42501');
select throws_ok($$update learn.profiles set verified_human = true$$, '42501');
select is((select count(*) from learn.lesson_progress), 0::bigint, 'other user progress hidden');
select throws_ok($$select reference_answer from learn.exercises$$, '42501');
select is((select count(*) from (select prompt from learn.exercises where slug like 'pgtap-%') x), 1::bigint, 'prompt readable on published exercise');
select throws_ok($$select answer_key from learn.exercises$$, '42501', null, 'the right answer is server-only');
select lives_ok($$select format, stage, options, unit from learn.exercises$$, 'the question itself is readable');
select is((select count(*) from learn.assessments), 1::bigint, 'only own assessments visible');
select is((select count(*) from learn.practice_answers), 1::bigint, 'only own practice answers visible');
select throws_ok($$insert into learn.practice_answers (user_id, exercise_id, score, helped) values ('00000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-0000000000d1', 1, false)$$, '42501', null, 'client cannot write practice answers');
select throws_ok($$update learn.assessments set finished_at = now()$$, '42501', null, 'client cannot finish an assessment');
select throws_ok($$update learn.profiles set timezone = 'Europe/Paris'$$, '42501', null, 'client cannot update timezone');
select is((select count(*) from learn.concept_links where concept_id = '00000000-0000-0000-0000-0000000000e1'), 1::bigint, 'related concepts readable');
select throws_ok($$delete from learn.concept_links$$, '42501', null, 'client cannot change related concepts');
select is((select count(*) from learn.pathways where owner_id = '00000000-0000-0000-0000-00000000000a'), 1::bigint, 'owner sees own pathway');
select is((select count(*) from learn.pathways where owner_id is null and slug = 'pgtap-p'), 1::bigint, 'curated pathway visible');
select set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-0000-00000000000b","role":"authenticated"}', true);
select is((select count(*) from learn.pathways where owner_id = '00000000-0000-0000-0000-00000000000a'), 0::bigint, 'other user cannot see owned pathway');
select is((select count(*) from learn.pathways where owner_id is null and slug = 'pgtap-p'), 1::bigint, 'curated pathway visible to other user');
reset role;
select throws_ok($$insert into learn.concept_links (concept_id, related_id) values ('00000000-0000-0000-0000-0000000000e2', '00000000-0000-0000-0000-0000000000e1')$$, '23514', null, 'a related pair is stored one way only');
select is((select count(*) from pg_class c join pg_namespace n on n.oid = c.relnamespace
            where n.nspname = 'learn' and c.relkind = 'r'
              and (has_table_privilege('authenticated', c.oid, 'DELETE,TRUNCATE') or has_any_column_privilege('authenticated', c.oid, 'INSERT,UPDATE'))), 0::bigint, 'authenticated has no write privilege on any learn table');
select throws_ok($$insert into learn.sources (slug, title, license, ai_allowed) values ('pgtap-x1','X','cc-by-nd',true)$$, '23514');
select lives_ok($$insert into learn.sources (slug, title, license, ai_allowed) values ('pgtap-x2','X','cc-by-nc-sa',true)$$);
select throws_ok($$update learn.profiles set username = 'PGTAP_ADA' where user_id = '00000000-0000-0000-0000-00000000000b'$$, '23505');
select is((select count(*) from pg_policies where schemaname = 'learn'
            and regexp_replace(qual, 'select auth\.uid\(\)', '', 'gi') ~ 'auth\.uid\(\)'), 0::bigint, 'RLS policies wrap auth.uid() in a select');
select is((select count(*) from pg_constraint c join pg_namespace n on n.oid = c.connamespace
            where n.nspname = 'learn' and c.contype = 'f'
              and not exists (select 1 from pg_index i where i.indrelid = c.conrelid
                               and (i.indkey::int2[])[0:cardinality(c.conkey) - 1] = c.conkey)), 0::bigint, 'every learn foreign key has a covering index');

select * from finish();
rollback;
