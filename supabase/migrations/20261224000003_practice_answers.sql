alter table learn.lesson_progress add column opened_at timestamptz;
create table learn.practice_answers (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  exercise_id uuid not null references learn.exercises on delete cascade,
  score numeric not null check (score between 0 and 1),
  helped boolean not null,
  created_at timestamptz not null default now()
);
create index practice_answers_user_created on learn.practice_answers (user_id, created_at);
create index practice_answers_exercise_id on learn.practice_answers (exercise_id);
alter table learn.practice_answers enable row level security;
create policy own_read on learn.practice_answers for select to authenticated using (user_id = (select auth.uid()));
revoke all on learn.practice_answers from public, anon, authenticated;
grant all on learn.practice_answers to service_role;
grant select on learn.practice_answers to authenticated;
