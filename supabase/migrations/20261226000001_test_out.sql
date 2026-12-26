alter table learn.assessments add column test_out boolean not null default false check (not test_out or lesson_id is not null);

create or replace function learn.finish_assessment(p_user uuid, p_assessment uuid, p_outcome jsonb) returns void
language plpgsql security definer set search_path = '' as $$
declare v_lesson uuid; v_test_out boolean; v_concepts uuid[];
begin
  if num_nulls(p_user, p_assessment, p_outcome) > 0 then raise exception 'null_argument' using errcode = 'P0001'; end if;
  update learn.assessments set finished_at = now(), outcome = p_outcome
   where id = p_assessment and user_id = p_user and finished_at is null returning lesson_id, test_out, concepts into v_lesson, v_test_out, v_concepts;
  if not found or v_lesson is null then return; end if;
  if v_test_out and exists (select 1 from unnest(v_concepts) c where p_outcome -> 'concepts' ->> c::text is distinct from 'secure') then return; end if;
  insert into learn.lesson_progress (user_id, lesson_id, completed_at) values (p_user, v_lesson, now())
    on conflict (user_id, lesson_id) do update
    set completed_at = coalesce(learn.lesson_progress.completed_at, excluded.completed_at);
end $$;

create or replace function learn.record_result(p_attempt uuid, p_grade jsonb, p_score numeric, p_mastery numeric,
  p_card jsonb, p_due timestamptz, p_expected_evidence int, p_model text) returns text
language plpgsql security definer set search_path = '' as $$
declare v_user uuid; v_status text; v_concept uuid; v_evidence int; v_test_out boolean;
begin
  if num_nulls(p_attempt, p_grade, p_score, p_expected_evidence, p_model) > 0 then raise exception 'null_argument' using errcode = 'P0001'; end if;
  select a.user_id, a.status, e.concept_id, coalesce(s.test_out, false) into v_user, v_status, v_concept, v_test_out
    from learn.attempts a join learn.exercises e on e.id = a.exercise_id left join learn.assessments s on s.id = a.assessment_id
   where a.id = p_attempt for update of a;
  if v_user is null then raise exception 'attempt_not_found' using errcode = 'P0001'; end if;
  if v_status = 'graded' then return 'already_graded'; end if;

  if v_concept is not null and not (v_test_out and num_nulls(p_mastery, p_card, p_due) = 3) then
    if num_nulls(p_mastery, p_card, p_due) > 0 then raise exception 'null_argument' using errcode = 'P0001'; end if;
    insert into learn.concept_state (user_id, concept_id) values (v_user, v_concept)
      on conflict do nothing;
    select evidence_count into v_evidence from learn.concept_state
     where user_id = v_user and concept_id = v_concept for update;
    if v_evidence is distinct from p_expected_evidence then return 'stale'; end if;
    update learn.concept_state
       set mastery = p_mastery, evidence_count = evidence_count + 1, due = p_due, card = p_card, updated_at = now()
     where user_id = v_user and concept_id = v_concept;
  elsif p_expected_evidence is distinct from 0 then
    return 'stale';
  end if;

  update learn.attempts
     set status = 'graded', score = p_score, grade = p_grade, model = p_model, graded_at = now()
   where id = p_attempt;
  return 'ok';
end $$;
