create or replace function learn.next_round(p_user uuid, p_exercise uuid, p_answer_id uuid) returns int
language plpgsql security definer set search_path = '' as $$
declare
  c_sitting constant interval := '12 hours';
  v_same_answer int;
  v_earlier int;
begin
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p_user::text || p_exercise::text, 0));
  select p.round into v_same_answer from learn.practice_answers p
   where p.user_id = p_user and p.exercise_id = p_exercise and p.answer_id = p_answer_id;
  if v_same_answer is not null then return v_same_answer; end if;
  select count(*) into v_earlier from (
    select coalesce(a.answer_id, a.id) as answer from learn.attempts a
     where a.user_id = p_user and a.exercise_id = p_exercise and a.created_at > now() - c_sitting
    union
    select coalesce(p.answer_id, p.id) from learn.practice_answers p
     where p.user_id = p_user and p.exercise_id = p_exercise and p.created_at > now() - c_sitting
  ) earlier where p_answer_id is null or earlier.answer <> p_answer_id;
  return v_earlier + 1;
end $$;

update learn.attempts set round = null where round is not null and answer_id is null;
update learn.practice_answers set round = null where round is not null and answer_id is null;
