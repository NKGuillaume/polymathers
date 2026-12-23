create or replace function learn.take_ai_call(p_user uuid, p_kind text, p_user_limit int, p_global_cap_cents int, p_reserve_cents numeric) returns text
language plpgsql security definer set search_path = '' as $$
declare v_verified boolean; v_tz text; v_day date; v_utc date; v_col text; v_n int; v_committed numeric;
begin
  if num_nulls(p_user, p_kind, p_user_limit, p_global_cap_cents, p_reserve_cents) > 0 then raise exception 'null_argument' using errcode = 'P0001'; end if;
  if p_kind <> 'grade' then raise exception 'bad_kind' using errcode = 'P0001'; end if;
  if p_reserve_cents < 0 then raise exception 'negative_spend' using errcode = 'P0001'; end if;
  select verified_human, timezone into v_verified, v_tz from learn.profiles where user_id = p_user;
  if v_verified is not true then return 'unverified'; end if;
  v_utc := (now() at time zone 'UTC')::date;
  insert into learn.ai_spend (day) values (v_utc) on conflict do nothing;
  select cents + reserved into v_committed from learn.ai_spend where day = v_utc for update;
  if v_committed >= p_global_cap_cents or v_committed + p_reserve_cents > p_global_cap_cents then
    return 'global_cap';
  end if;
  begin
    v_day := (now() at time zone v_tz)::date;
  exception when invalid_parameter_value then
    v_day := (now() at time zone 'UTC')::date;
  end;
  v_col := p_kind || '_calls';
  insert into learn.ai_usage (user_id, day) values (p_user, v_day) on conflict do nothing;
  execute format('update learn.ai_usage set %1$I = %1$I + 1 where user_id = $1 and day = $2 and %1$I < $3', v_col)
    using p_user, v_day, p_user_limit;
  get diagnostics v_n = row_count;
  if v_n = 0 then return 'user_limit'; end if;
  update learn.ai_spend set reserved = reserved + p_reserve_cents where day = v_utc;
  return 'ok';
end $$;

drop function learn.match_chunks(extensions.vector, uuid, int);
drop table learn.tutor_messages;
drop table learn.tutor_threads;
drop table learn.source_chunks;
alter table learn.ai_usage drop column tutor_calls;
