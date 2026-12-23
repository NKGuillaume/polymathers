#!/usr/bin/env bash
# Two-session concurrency races against the LOCAL stack (container supabase_db_polymathers).
# Session A runs its call and sleeps inside its transaction; session B must then queue on a lock behind A.
# Fixtures are committed, prefixed race_, and deleted (children first) on exit. Exits 1 naming each failed race.
set -uo pipefail
U=7ace0000-0000-4000-8000-000000000001
OUT=$(mktemp -d)

db() { # psql in the container; APP names the session in pg_stat_activity
  docker exec -e PGAPPNAME="${APP:-race_ctl}" -i supabase_db_polymathers \
    psql -U postgres -d postgres -v ON_ERROR_STOP=1 -X -q -t -A "$@"
}
wait_for() { # wait_for SECONDS CONDITION: succeeds once a pg_stat_activity row matches CONDITION
  db -c "do \$\$ begin
    for i in 1..$(($1 * 20)) loop
      perform pg_stat_clear_snapshot();
      if exists (select 1 from pg_stat_activity where $2) then return; end if;
      perform pg_sleep(0.05);
    end loop;
    raise exception 'timeout';
  end \$\$" >/dev/null 2>&1
}

del_fixtures() {
  db <<SQL
delete from learn.attempts where user_id = '$U';
delete from learn.assessments where user_id = '$U';
delete from learn.lesson_progress where user_id = '$U';
delete from learn.concept_state where user_id = '$U';
delete from learn.ai_usage where user_id = '$U';
delete from learn.enrollments where user_id = '$U';
delete from learn.profiles where user_id = '$U';
delete from learn.exercises where slug like 'race\_%';
delete from learn.lessons where slug like 'race\_%';
delete from learn.pathways where slug like 'race\_%';
delete from learn.concepts where slug like 'race\_%';
delete from learn.subjects where slug like 'race\_%';
delete from auth.users where id = '$U';
SQL
}
trap 'del_fixtures; rm -rf "$OUT"' EXIT
del_fixtures # leftovers of an aborted run

db >/dev/null <<SQL || { echo "setup failed"; exit 1; }
insert into auth.users (id, instance_id, email) values ('$U', '00000000-0000-0000-0000-000000000000', 'race_user@t.test');
insert into learn.profiles (user_id, username, verified_human) values ('$U', 'race_user', true);
insert into learn.subjects (slug, name) values ('race_s', 'S');
insert into learn.concepts (subject_id, slug, name) select id, 'race_c', 'C' from learn.subjects where slug = 'race_s';
insert into learn.pathways (subject_id, slug, title) select id, 'race_p', 'P' from learn.subjects where slug = 'race_s';
insert into learn.lessons (pathway_id, slug, position, title, status) select id, 'race_l', 1, 'L', 'published' from learn.pathways where slug = 'race_p';
insert into learn.exercises (lesson_id, slug, concept_id, kind, dimension, prompt)
  select l.id, x.slug, case when x.kind = 'check' then c.id end, x.kind, 'recall', 'q'
    from learn.lessons l, learn.concepts c, (values ('race_e1', 'end_check'), ('race_e2', 'end_check'), ('race_e3', 'check')) x(slug, kind)
   where l.slug = 'race_l' and c.slug = 'race_c';
insert into learn.enrollments (user_id, pathway_id) select '$U', id from learn.pathways where slug = 'race_p';
select learn.save_attempt('$U', (select id from learn.exercises where slug = 'race_e3'), 'one');
select learn.save_attempt('$U', (select id from learn.exercises where slug = 'race_e3'), 'two');
SQL

# race NAME SQL_A SQL_B: sets PROBS to the timing problems seen (empty when B really queued behind A)
race() {
  PROBS=()
  APP=race_a db >"$OUT/$1.a" 2>&1 <<SQL &
begin; set local role service_role;
$2;
select pg_sleep(5);
commit;
SQL
  wait_for 10 "application_name = 'race_a' and wait_event = 'PgSleep'" || PROBS+=("session A never reached its sleep")
  APP=race_b db >"$OUT/$1.b" 2>&1 <<SQL &
begin; set local role service_role;
$3;
commit;
SQL
  wait_for 4 "application_name = 'race_b' and wait_event_type = 'Lock'" || PROBS+=("session B never waited on a lock")
  wait
  if grep -qi error "$OUT/$1.a" "$OUT/$1.b"; then PROBS+=("error in session output"); fi
}
outcome() { cat "$OUT/$1.a" "$OUT/$1.b" | grep -v '^$' | sort | paste -sd' ' -; }

FAILED=()
verdict() { # verdict NAME [PROBLEM...]: PASS when no problem is given
  local name=$1 IFS=';'; shift
  if [ $# -eq 0 ]; then echo "PASS $name"; else echo "FAIL $name: $*"; FAILED+=("$name"); fi
}

# (a) a recall finished in two tabs at once: the lesson completes once, with the first tab's outcome
db -c "insert into learn.assessments (user_id, lesson_id, concepts) select '$U', l.id, array[c.id] from learn.lessons l, learn.concepts c where l.slug = 'race_l' and c.slug = 'race_c'"
race a "select learn.finish_assessment('$U', (select id from learn.assessments where user_id = '$U'), '{\"by\":\"a\"}')" \
       "select learn.finish_assessment('$U', (select id from learn.assessments where user_id = '$U'), '{\"by\":\"b\"}')"
done_n=$(db -c "select count(completed_at) from learn.lesson_progress where user_id = '$U'")
[ "$done_n" = 1 ] || PROBS+=("completed_at set on $done_n rows, want 1")
by=$(db -c "select outcome->>'by' from learn.assessments where user_id = '$U'"); [ "$by" = a ] || PROBS+=("outcome by '$by', want 'a'")
verdict "a: finish_assessment race" "${PROBS[@]}"

# (b) record_result on one concept with the same expected evidence: one ok, one stale
race b "select learn.record_result((select id from learn.attempts where user_id = '$U' and answer = 'one'), '{}', 1, 0.5, '{}', now(), 0, 'm')" \
       "select learn.record_result((select id from learn.attempts where user_id = '$U' and answer = 'two'), '{}', 1, 0.5, '{}', now(), 0, 'm')"
got=$(outcome b); [ "$got" = "ok stale" ] || PROBS+=("outcome '$got', want 'ok stale'")
verdict "b: record_result stale race" "${PROBS[@]}"

# (c) take_ai_call at limit 1: one ok, one user_limit
race c "select learn.take_ai_call('$U', 'grade', 1, 1000000, 0)" "select learn.take_ai_call('$U', 'grade', 1, 1000000, 0)"
got=$(outcome c); [ "$got" = "ok user_limit" ] || PROBS+=("outcome '$got', want 'ok user_limit'")
verdict "c: take_ai_call limit race" "${PROBS[@]}"

# (d) global cap with room for one 10-cent worst case: one ok, one global_cap (the second must see the first's reservation)
CAP=$(db -c "insert into learn.ai_spend (day) values ((now() at time zone 'UTC')::date) on conflict do nothing;
  select ceil(cents + reserved)::int + 15 from learn.ai_spend where day = (now() at time zone 'UTC')::date")
race d "select learn.take_ai_call('$U', 'grade', 1000, $CAP, 10)" "select learn.take_ai_call('$U', 'grade', 1000, $CAP, 10)"
got=$(outcome d); [ "$got" = "global_cap ok" ] || PROBS+=("outcome '$got', want 'global_cap ok'")
db -c "select learn.add_ai_spend('$U', 0, 0, 10)" >/dev/null # release the one reservation taken
verdict "d: take_ai_call global cap race" "${PROBS[@]}"

if [ ${#FAILED[@]} -gt 0 ]; then
  echo "session output:"; tail -n +1 "$OUT"/*
  echo "FAILED: ${FAILED[*]}"; exit 1
fi
echo "all races passed"
