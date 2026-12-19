create schema if not exists learn;
create extension if not exists vector with schema extensions;

-- content
create table learn.subjects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null
);
create table learn.sources (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  authors text[],
  publisher text,
  license text not null check (license in ('public-domain','cc-by','cc-by-sa','cc-by-nc','cc-by-nc-sa')),
  url text,
  attribution text,
  ai_allowed boolean not null
);
create table learn.source_chunks (
  id uuid primary key default gen_random_uuid(),
  source_id uuid not null references learn.sources on delete cascade,
  locator text not null,
  ordinal int not null,
  text text not null,
  embedding extensions.vector(1536),
  unique (source_id, locator, ordinal)
);
create table learn.concepts (
  id uuid primary key default gen_random_uuid(),
  subject_id uuid not null references learn.subjects,
  slug text not null unique,
  name text not null,
  definition text
);
create table learn.concept_prereqs (
  concept_id uuid not null references learn.concepts on delete cascade,
  prereq_id uuid not null references learn.concepts on delete cascade,
  primary key (concept_id, prereq_id)
);
create table learn.pathways (
  id uuid primary key default gen_random_uuid(),
  subject_id uuid not null references learn.subjects,
  slug text not null unique,
  kind text not null default 'curated',
  title text not null,
  objectives text[],
  source_id uuid references learn.sources,
  owner_id uuid references auth.users on delete cascade
);
create table learn.lessons (
  id uuid primary key default gen_random_uuid(),
  pathway_id uuid not null references learn.pathways on delete cascade,
  slug text not null unique,
  position int not null,
  title text not null,
  objectives text[],
  sections jsonb,
  status text not null default 'draft' check (status in ('draft','published'))
);
create table learn.lesson_concepts (
  lesson_id uuid not null references learn.lessons on delete cascade,
  concept_id uuid not null references learn.concepts on delete cascade,
  primary key (lesson_id, concept_id)
);
create table learn.exercises (
  id uuid primary key default gen_random_uuid(),
  lesson_id uuid not null references learn.lessons on delete cascade,
  slug text not null unique,
  concept_id uuid references learn.concepts,
  kind text not null check (kind in ('check','exercise','end_check')),
  dimension text not null check (dimension in ('recall','comprehension','application','analysis','synthesis')),
  prompt text not null,
  rubric jsonb,
  reference_answer text,
  difficulty int
);

-- learner
create table learn.profiles (
  user_id uuid primary key references auth.users on delete cascade,
  username text,
  timezone text not null default 'UTC',
  timezone_changed_at timestamptz not null default '-infinity', -- owned by the learn.check_profile_timezone trigger
  verified_human boolean not null default false,
  created_at timestamptz not null default now()
);
create unique index profiles_username_lower on learn.profiles (lower(username));
create table learn.enrollments (
  user_id uuid not null references auth.users on delete cascade,
  pathway_id uuid not null references learn.pathways on delete cascade,
  started_at timestamptz not null default now(),
  primary key (user_id, pathway_id)
);
create table learn.lesson_progress (
  user_id uuid not null references auth.users on delete cascade,
  lesson_id uuid not null references learn.lessons on delete cascade,
  section_reached text,
  completed_at timestamptz,
  primary key (user_id, lesson_id)
);
create table learn.attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  exercise_id uuid not null references learn.exercises on delete cascade,
  answer text not null check (char_length(answer) <= 4000),
  status text not null default 'pending' check (status in ('pending','graded')),
  score numeric,
  grade jsonb,
  model text,
  created_at timestamptz not null default now(),
  graded_at timestamptz
);
create table learn.concept_state (
  user_id uuid not null references auth.users on delete cascade,
  concept_id uuid not null references learn.concepts on delete cascade,
  mastery numeric not null default 0,
  evidence_count int not null default 0,
  due timestamptz,
  card jsonb,
  updated_at timestamptz not null default now(),
  primary key (user_id, concept_id)
);
create table learn.tutor_threads (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  lesson_id uuid not null references learn.lessons on delete cascade,
  mode text,
  created_at timestamptz not null default now()
);
create table learn.tutor_messages (
  id uuid primary key default gen_random_uuid(),
  thread_id uuid not null references learn.tutor_threads on delete cascade,
  role text not null,
  content text not null,
  citations uuid[],
  created_at timestamptz not null default now()
);
create table learn.ai_usage (
  user_id uuid not null references auth.users on delete cascade,
  day date not null,
  tutor_calls int not null default 0,
  grade_calls int not null default 0,
  tokens int not null default 0,
  cents numeric not null default 0,
  primary key (user_id, day)
);
create table learn.ai_spend (
  day date primary key,
  cents numeric not null default 0,
  reserved numeric not null default 0 check (reserved >= 0) -- worst cases of calls in flight, released by add_ai_spend
);

-- indexes
create index source_chunks_embedding on learn.source_chunks using hnsw (embedding extensions.vector_cosine_ops);
create index concept_state_user_due on learn.concept_state (user_id, due);
create index attempts_user_created on learn.attempts (user_id, created_at desc);
-- one per foreign key not led by a primary key or unique index (the performance advisor's unindexed_foreign_keys)
create index concepts_subject_id on learn.concepts (subject_id);
create index concept_prereqs_prereq_id on learn.concept_prereqs (prereq_id);
create index pathways_subject_id on learn.pathways (subject_id);
create index pathways_source_id on learn.pathways (source_id);
create index pathways_owner_id on learn.pathways (owner_id);
create index lessons_pathway_id on learn.lessons (pathway_id);
create index lesson_concepts_concept_id on learn.lesson_concepts (concept_id);
create index exercises_lesson_id on learn.exercises (lesson_id);
create index exercises_concept_id on learn.exercises (concept_id);
create index enrollments_pathway_id on learn.enrollments (pathway_id);
create index lesson_progress_lesson_id on learn.lesson_progress (lesson_id);
create index attempts_exercise_id on learn.attempts (exercise_id);
create index concept_state_concept_id on learn.concept_state (concept_id);
create index tutor_threads_user_id on learn.tutor_threads (user_id);
create index tutor_threads_lesson_id on learn.tutor_threads (lesson_id);
create index tutor_messages_thread_id on learn.tutor_messages (thread_id);

-- RLS on everywhere
do $$ declare t text; begin
  for t in select tablename from pg_tables where schemaname = 'learn' loop
    execute format('alter table learn.%I enable row level security', t);
  end loop;
end $$;

-- content: readable by signed-in users
create policy read_all on learn.subjects for select to authenticated using (true);
create policy read_all on learn.sources for select to authenticated using (true);
create policy read_all on learn.source_chunks for select to authenticated using (true);
create policy read_all on learn.concepts for select to authenticated using (true);
create policy read_all on learn.concept_prereqs for select to authenticated using (true);
-- personal pathways are private; lessons/chunks under them are deferred to M2 (personal pathways)
create policy read_curated_or_own on learn.pathways for select to authenticated
  using (owner_id is null or owner_id = (select auth.uid()));
create policy read_published on learn.lessons for select to authenticated using (status = 'published');
create policy read_published on learn.lesson_concepts for select to authenticated
  using (exists (select 1 from learn.lessons l where l.id = lesson_id and l.status = 'published'));
create policy read_published on learn.exercises for select to authenticated
  using (exists (select 1 from learn.lessons l where l.id = lesson_id and l.status = 'published'));

-- learner: own rows, read only
create policy own_read on learn.profiles for select to authenticated using (user_id = (select auth.uid()));
create policy own_read on learn.enrollments for select to authenticated using (user_id = (select auth.uid()));
create policy own_read on learn.lesson_progress for select to authenticated using (user_id = (select auth.uid()));
create policy own_read on learn.attempts for select to authenticated using (user_id = (select auth.uid()));
create policy own_read on learn.concept_state for select to authenticated using (user_id = (select auth.uid()));
create policy own_read on learn.tutor_threads for select to authenticated using (user_id = (select auth.uid()));
create policy own_read on learn.tutor_messages for select to authenticated
  using (exists (select 1 from learn.tutor_threads t where t.id = thread_id and t.user_id = (select auth.uid())));
create policy own_read on learn.ai_usage for select to authenticated using (user_id = (select auth.uid()));
-- ai_spend: no client policy (global spend is server-only)

-- grants: default privileges grant nothing to clients; be explicit
grant usage on schema learn to authenticated, service_role;
grant all on all tables in schema learn to service_role;
revoke all on all tables in schema learn from anon, authenticated;
grant select on all tables in schema learn to authenticated;
revoke select on learn.ai_spend from authenticated;
-- answer key stays server-only: column-level select on exercises
revoke select on learn.exercises from authenticated;
grant select (id, lesson_id, slug, concept_id, kind, dimension, prompt, difficulty) on learn.exercises to authenticated;
