-- Server-only functions: called with the service role. Never callable by clients.
-- Every learn function MUST revoke execute from public, anon, authenticated and grant it to service_role
-- explicitly (a per-schema default-privileges revoke cannot remove the global PUBLIC default).
-- supabase/tests/002_functions.test.sql enforces this with a catalog-wide check.
-- Every learn function raises 'null_argument' when a required argument is NULL (fail closed).

create function learn.save_attempt(p_user uuid, p_exercise uuid, p_answer text) returns uuid
language plpgsql security definer set search_path = '' as $$
declare v_lesson uuid; v_id uuid;
begin
  if num_nulls(p_user, p_exercise, p_answer) > 0 then raise exception 'null_argument' using errcode = 'P0001'; end if;
  if char_length(p_answer) > 4000 then
    raise exception 'answer_too_long' using errcode = 'P0001';
  end if;
  if not exists (select 1 from learn.exercises e join learn.lessons l on l.id = e.lesson_id
                  where e.id = p_exercise and l.status = 'published') then
    raise exception 'exercise_not_found' using errcode = 'P0001'; -- unknown exercise, or its lesson is still a draft
  end if;
  select e.lesson_id into v_lesson
    from learn.exercises e
    join learn.lessons l on l.id = e.lesson_id
    join learn.enrollments en on en.pathway_id = l.pathway_id and en.user_id = p_user
   where e.id = p_exercise
     for update of en; -- saves for one user+pathway queue here, so the completion check below sees committed attempts
  if v_lesson is null then
    raise exception 'not_enrolled' using errcode = 'P0001';
  end if;

  insert into learn.attempts (user_id, exercise_id, answer) values (p_user, p_exercise, p_answer)
    returning id into v_id;

  -- complete when the lesson has end_checks and each has an attempt (shortcut: a lesson with none never auto-completes)
  if exists (select 1 from learn.exercises where lesson_id = v_lesson and kind = 'end_check')
     and not exists (
       select 1 from learn.exercises e
        where e.lesson_id = v_lesson and e.kind = 'end_check'
          and not exists (select 1 from learn.attempts a where a.user_id = p_user and a.exercise_id = e.id)
     ) then
    insert into learn.lesson_progress (user_id, lesson_id, completed_at) values (p_user, v_lesson, now())
      on conflict (user_id, lesson_id) do update
      set completed_at = coalesce(learn.lesson_progress.completed_at, excluded.completed_at);
  end if;
  return v_id;
end $$;

create function learn.record_result(p_attempt uuid, p_grade jsonb, p_score numeric, p_mastery numeric,
  p_card jsonb, p_due timestamptz, p_expected_evidence int, p_model text) returns text
language plpgsql security definer set search_path = '' as $$
declare v_user uuid; v_status text; v_concept uuid; v_evidence int;
begin
  -- p_mastery, p_card, p_due are optional only for a concept-less exercise (no concept state to write)
  if num_nulls(p_attempt, p_grade, p_score, p_expected_evidence, p_model) > 0 then raise exception 'null_argument' using errcode = 'P0001'; end if;
  -- row lock serialises concurrent grading of the same attempt
  select a.user_id, a.status, e.concept_id into v_user, v_status, v_concept
    from learn.attempts a join learn.exercises e on e.id = a.exercise_id
   where a.id = p_attempt for update of a;
  if v_user is null then raise exception 'attempt_not_found' using errcode = 'P0001'; end if;
  if v_status = 'graded' then return 'already_graded'; end if;

  if v_concept is not null then
    if num_nulls(p_mastery, p_card, p_due) > 0 then raise exception 'null_argument' using errcode = 'P0001'; end if;
    insert into learn.concept_state (user_id, concept_id) values (v_user, v_concept)
      on conflict do nothing;
    -- row lock serialises concurrent grading of different attempts on one concept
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

create function learn.take_ai_call(p_user uuid, p_kind text, p_user_limit int, p_global_cap_cents int, p_reserve_cents numeric) returns text
language plpgsql security definer set search_path = '' as $$
declare v_verified boolean; v_tz text; v_day date; v_utc date; v_col text; v_n int; v_committed numeric;
begin
  if num_nulls(p_user, p_kind, p_user_limit, p_global_cap_cents, p_reserve_cents) > 0 then raise exception 'null_argument' using errcode = 'P0001'; end if;
  if p_kind not in ('tutor', 'grade') then raise exception 'bad_kind' using errcode = 'P0001'; end if;
  if p_reserve_cents < 0 then raise exception 'negative_spend' using errcode = 'P0001'; end if;
  select verified_human, timezone into v_verified, v_tz from learn.profiles where user_id = p_user;
  if v_verified is not true then return 'unverified'; end if;
  -- spend lands only after a call ends, so in-flight calls hold their worst case here; the row lock makes concurrent gates queue
  v_utc := (now() at time zone 'UTC')::date;
  insert into learn.ai_spend (day) values (v_utc) on conflict do nothing;
  select cents + reserved into v_committed from learn.ai_spend where day = v_utc for update;
  if v_committed >= p_global_cap_cents or v_committed + p_reserve_cents > p_global_cap_cents then
    return 'global_cap';
  end if;
  begin
    v_day := (now() at time zone v_tz)::date;
  exception when invalid_parameter_value then
    v_day := (now() at time zone 'UTC')::date; -- second line of defence behind the profiles timezone trigger
  end;
  v_col := p_kind || '_calls';
  insert into learn.ai_usage (user_id, day) values (p_user, v_day) on conflict do nothing;
  -- atomic check+increment: the row lock makes concurrent calls queue
  execute format('update learn.ai_usage set %1$I = %1$I + 1 where user_id = $1 and day = $2 and %1$I < $3', v_col)
    using p_user, v_day, p_user_limit;
  get diagnostics v_n = row_count;
  if v_n = 0 then return 'user_limit'; end if;
  update learn.ai_spend set reserved = reserved + p_reserve_cents where day = v_utc;
  return 'ok';
end $$;

-- p_release_cents is the reservation take_ai_call made for this call (0 for spend that took no slot)
-- shortcut: a call that crosses UTC midnight releases from the new day (clamped at 0); pass the reservation day if that ever matters
create function learn.add_ai_spend(p_user uuid, p_tokens int, p_cents numeric, p_release_cents numeric) returns void
language plpgsql security definer set search_path = '' as $$
declare v_tz text; v_day date;
begin
  if num_nulls(p_user, p_tokens, p_cents, p_release_cents) > 0 then raise exception 'null_argument' using errcode = 'P0001'; end if;
  if p_cents < 0 or p_tokens < 0 or p_release_cents < 0 then raise exception 'negative_spend' using errcode = 'P0001'; end if;
  -- global spend first: it must count even when the user was deleted mid-call
  insert into learn.ai_spend (day, cents) values ((now() at time zone 'UTC')::date, p_cents)
    on conflict (day) do update
    set cents = learn.ai_spend.cents + excluded.cents, reserved = greatest(learn.ai_spend.reserved - p_release_cents, 0);
  select timezone into v_tz from learn.profiles where user_id = p_user;
  begin
    v_day := (now() at time zone coalesce(v_tz, 'UTC'))::date;
  exception when invalid_parameter_value then
    v_day := (now() at time zone 'UTC')::date; -- second line of defence behind the profiles timezone trigger
  end;
  begin
    insert into learn.ai_usage (user_id, day, tokens, cents)
      values (p_user, v_day, p_tokens, p_cents)
      on conflict (user_id, day) do update
      set tokens = learn.ai_usage.tokens + excluded.tokens, cents = learn.ai_usage.cents + excluded.cents;
  exception when foreign_key_violation then
    null; -- user deleted mid-call: no per-user row to keep
  end;
end $$;

-- load pgvector in this session so its GUC is registered: hosted Postgres refuses to SET an unloaded placeholder
select '[1]'::extensions.vector;
create function learn.match_chunks(p_embedding extensions.vector(1536), p_subject uuid, p_k int)
returns table(id uuid, source_id uuid, locator text, text text, similarity float)
language plpgsql stable security definer set search_path = ''
-- HNSW filters after its scan: without iterative scan, nearer disallowed chunks crowd allowed ones out of ef_search
set hnsw.iterative_scan = strict_order as $$
begin
  if num_nulls(p_embedding, p_subject, p_k) > 0 then raise exception 'null_argument' using errcode = 'P0001'; end if;
  return query
  select c.id, c.source_id, c.locator, c.text,
         (1 - (c.embedding operator(extensions.<=>) p_embedding))::float
    from learn.source_chunks c
    join learn.sources s on s.id = c.source_id and s.ai_allowed
   where c.embedding is not null
     and exists (select 1 from learn.pathways p where p.source_id = c.source_id and p.subject_id = p_subject)
   order by c.embedding operator(extensions.<=>) p_embedding
   limit p_k;
end $$;

create function learn.email_for_username(p_username text) returns text
language plpgsql stable security definer set search_path = '' as $$
begin
  if p_username is null then raise exception 'null_argument' using errcode = 'P0001'; end if;
  return (select u.email::text from learn.profiles p join auth.users u on u.id = p.user_id
           where lower(p.username) = lower(p_username));
end $$;

-- profiles.timezone sets the per-user AI day: only real IANA zones, at most one change per 24h.
-- The trigger owns timezone_changed_at: -infinity on insert (the first real change is free), now() on a change, else pinned.
create function learn.check_profile_timezone() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if not exists (select 1 from pg_catalog.pg_timezone_names
                  where name = new.timezone and name !~ '^(posix|right)/') then
    raise exception 'invalid_timezone' using errcode = 'P0001';
  end if;
  if tg_op = 'INSERT' then
    new.timezone_changed_at := '-infinity';
  elsif new.timezone is distinct from old.timezone then
    if old.timezone_changed_at > now() - interval '24 hours' then
      raise exception 'timezone_change_too_soon' using errcode = 'P0001';
    end if;
    new.timezone_changed_at := now();
  else
    new.timezone_changed_at := old.timezone_changed_at;
  end if;
  return new;
end $$;
create trigger profiles_timezone before insert or update of timezone, timezone_changed_at on learn.profiles
  for each row execute function learn.check_profile_timezone();

revoke execute on function
  learn.save_attempt(uuid, uuid, text),
  learn.record_result(uuid, jsonb, numeric, numeric, jsonb, timestamptz, int, text),
  learn.take_ai_call(uuid, text, int, int, numeric),
  learn.add_ai_spend(uuid, int, numeric, numeric),
  learn.match_chunks(extensions.vector, uuid, int),
  learn.email_for_username(text),
  learn.check_profile_timezone()
  from public, anon, authenticated;
grant execute on function
  learn.save_attempt(uuid, uuid, text),
  learn.record_result(uuid, jsonb, numeric, numeric, jsonb, timestamptz, int, text),
  learn.take_ai_call(uuid, text, int, int, numeric),
  learn.add_ai_spend(uuid, int, numeric, numeric),
  learn.match_chunks(extensions.vector, uuid, int),
  learn.email_for_username(text),
  learn.check_profile_timezone()
  to service_role;
