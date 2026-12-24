alter table learn.exercises
  add column format text not null default 'text' check (format in ('text', 'choice', 'numeric')),
  add column stage text check (stage in ('recall', 'apply', 'connect')),
  add column options jsonb,
  add column unit text,
  add column answer_key jsonb;
grant select (format, stage, options, unit) on learn.exercises to authenticated;

create table learn.assessments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  lesson_id uuid references learn.lessons on delete cascade,
  concepts uuid[] not null check (cardinality(concepts) > 0),
  prior jsonb not null default '{}',
  started_at timestamptz not null default now(),
  finished_at timestamptz,
  outcome jsonb
);
create unique index assessments_open on learn.assessments (user_id, lesson_id) nulls not distinct where finished_at is null;
create index assessments_lesson_id on learn.assessments (lesson_id);
create index assessments_user_finished on learn.assessments (user_id, finished_at desc);
alter table learn.assessments enable row level security;
create policy own_read on learn.assessments for select to authenticated using (user_id = (select auth.uid()));
grant all on learn.assessments to service_role;
revoke all on learn.assessments from anon, authenticated;
grant select on learn.assessments to authenticated;

alter table learn.attempts add column assessment_id uuid references learn.assessments on delete set null;
create unique index attempts_assessment_exercise on learn.attempts (assessment_id, exercise_id) where assessment_id is not null;

drop function learn.save_attempt(uuid, uuid, text);
create function learn.save_attempt(p_user uuid, p_exercise uuid, p_answer text, p_assessment uuid default null) returns uuid
language plpgsql security definer set search_path = '' as $$
declare v_id uuid;
begin
  if num_nulls(p_user, p_exercise, p_answer) > 0 then raise exception 'null_argument' using errcode = 'P0001'; end if;
  if char_length(p_answer) > 4000 then raise exception 'answer_too_long' using errcode = 'P0001'; end if;
  if not exists (select 1 from learn.exercises e join learn.lessons l on l.id = e.lesson_id
                  where e.id = p_exercise and l.status = 'published') then
    raise exception 'exercise_not_found' using errcode = 'P0001';
  end if;
  if not exists (select 1 from learn.exercises e join learn.lessons l on l.id = e.lesson_id
                   join learn.enrollments en on en.pathway_id = l.pathway_id and en.user_id = p_user
                  where e.id = p_exercise) then
    raise exception 'not_enrolled' using errcode = 'P0001';
  end if;
  if p_assessment is not null then
    perform 1 from learn.assessments where id = p_assessment and user_id = p_user and finished_at is null for update;
    if not found then raise exception 'assessment_closed' using errcode = 'P0001'; end if;
  end if;
  begin
    insert into learn.attempts (user_id, exercise_id, answer, assessment_id)
      values (p_user, p_exercise, p_answer, p_assessment) returning id into v_id;
  exception when unique_violation then
    raise exception 'already_answered' using errcode = 'P0001';
  end;
  return v_id;
end $$;

create function learn.finish_assessment(p_user uuid, p_assessment uuid, p_outcome jsonb) returns void
language plpgsql security definer set search_path = '' as $$
declare v_lesson uuid;
begin
  if num_nulls(p_user, p_assessment, p_outcome) > 0 then raise exception 'null_argument' using errcode = 'P0001'; end if;
  update learn.assessments set finished_at = now(), outcome = p_outcome
   where id = p_assessment and user_id = p_user and finished_at is null returning lesson_id into v_lesson;
  if not found or v_lesson is null then return; end if;
  insert into learn.lesson_progress (user_id, lesson_id, completed_at) values (p_user, v_lesson, now())
    on conflict (user_id, lesson_id) do update
    set completed_at = coalesce(learn.lesson_progress.completed_at, excluded.completed_at);
end $$;

revoke execute on function learn.save_attempt(uuid, uuid, text, uuid), learn.finish_assessment(uuid, uuid, jsonb) from public, anon, authenticated;
grant execute on function learn.save_attempt(uuid, uuid, text, uuid), learn.finish_assessment(uuid, uuid, jsonb) to service_role;
