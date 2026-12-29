alter table learn.attempts
  add column round int check (round >= 1),
  add column milliseconds int check (milliseconds >= 0),
  add column answer_id uuid;
create unique index attempts_user_answer on learn.attempts (user_id, answer_id) where answer_id is not null;

alter table learn.practice_answers
  add column round int check (round >= 1),
  add column milliseconds int check (milliseconds >= 0),
  add column answer_id uuid;
create unique index practice_answers_user_answer on learn.practice_answers (user_id, answer_id) where answer_id is not null;

create function learn.next_round(p_user uuid, p_exercise uuid, p_answer_id uuid) returns int
language plpgsql security definer set search_path = '' as $$
declare
  c_sitting constant interval := '12 hours';
  v_earlier int;
begin
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p_user::text || p_exercise::text, 0));
  select count(*) into v_earlier from (
    select coalesce(a.answer_id, a.id) from learn.attempts a
     where a.user_id = p_user and a.exercise_id = p_exercise and a.created_at > now() - c_sitting and a.answer_id is distinct from p_answer_id
    union
    select coalesce(p.answer_id, p.id) from learn.practice_answers p
     where p.user_id = p_user and p.exercise_id = p_exercise and p.created_at > now() - c_sitting and p.answer_id is distinct from p_answer_id
  ) earlier;
  return v_earlier + 1;
end $$;

drop function learn.save_attempt(uuid, uuid, text, uuid);
create function learn.save_attempt(p_user uuid, p_exercise uuid, p_answer text, p_assessment uuid default null,
  p_answer_id uuid default null, p_milliseconds int default null) returns uuid
language plpgsql security definer set search_path = '' as $$
declare v_id uuid; v_round int;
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
  v_round := learn.next_round(p_user, p_exercise, p_answer_id);
  select id into v_id from learn.attempts
   where user_id = p_user and exercise_id = p_exercise and assessment_id is not distinct from p_assessment and answer_id = p_answer_id;
  if found then return v_id; end if;
  if p_assessment is not null then
    perform 1 from learn.assessments where id = p_assessment and user_id = p_user and finished_at is null for update;
    if not found then raise exception 'assessment_closed' using errcode = 'P0001'; end if;
  end if;
  begin
    insert into learn.attempts (user_id, exercise_id, answer, assessment_id, answer_id, milliseconds, round)
      values (p_user, p_exercise, p_answer, p_assessment, p_answer_id, p_milliseconds, v_round) returning id into v_id;
  exception when unique_violation then
    raise exception 'already_answered' using errcode = 'P0001';
  end;
  return v_id;
end $$;

create function learn.save_practice_answer(p_user uuid, p_exercise uuid, p_score numeric, p_helped boolean, p_answer_id uuid, p_milliseconds int) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if num_nulls(p_user, p_exercise, p_score, p_helped) > 0 then raise exception 'null_argument' using errcode = 'P0001'; end if;
  insert into learn.practice_answers (user_id, exercise_id, score, helped, answer_id, milliseconds, round)
    values (p_user, p_exercise, p_score, p_helped, p_answer_id, p_milliseconds, learn.next_round(p_user, p_exercise, p_answer_id))
    on conflict (user_id, answer_id) where answer_id is not null do nothing;
end $$;

revoke execute on function
  learn.next_round(uuid, uuid, uuid),
  learn.save_attempt(uuid, uuid, text, uuid, uuid, int),
  learn.save_practice_answer(uuid, uuid, numeric, boolean, uuid, int)
  from public, anon, authenticated;
grant execute on function
  learn.next_round(uuid, uuid, uuid),
  learn.save_attempt(uuid, uuid, text, uuid, uuid, int),
  learn.save_practice_answer(uuid, uuid, numeric, boolean, uuid, int)
  to service_role;
