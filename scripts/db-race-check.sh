#!/usr/bin/env bash
# Two-session concurrency races against the LOCAL stack (container supabase_db_polymathers).
# Fixtures are committed, prefixed race_, and deleted (children first) on exit. Exits 1 naming each failed race.
set -uo pipefail
PSQL=(docker exec -i supabase_db_polymathers psql -U postgres -d postgres -v ON_ERROR_STOP=1 -X -q -t -A)
U=7ace0000-0000-4000-8000-000000000001
OUT=$(mktemp -d)

del_fixtures() {
  "${PSQL[@]}" <<SQL
delete from learn.attempts where user_id = '$U';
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

"${PSQL[@]}" >/dev/null <<SQL || { echo "setup failed"; exit 1; }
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

# race NAME SQL_A SQL_B: A runs SQL_A and holds its transaction open; B runs SQL_B meanwhile.
race() {
  "${PSQL[@]}" >"$OUT/$1.a" 2>&1 <<SQL &
begin; set local role service_role;
$2;
select pg_sleep(3);
commit;
SQL
  sleep 1
  "${PSQL[@]}" >"$OUT/$1.b" 2>&1 <<SQL
begin; set local role service_role;
$3;
commit;
SQL
  wait
}

FAILED=()
check() { # check NAME ACTUAL EXPECTED
  if [ "$2" = "$3" ]; then echo "PASS $1"; else echo "FAIL $1 (got $2, want $3)"; FAILED+=("$1"); fi
}

# (a) last two end_checks saved at once: the lesson must complete
race a "select learn.save_attempt('$U', (select id from learn.exercises where slug = 'race_e1'), 'a')" \
       "select learn.save_attempt('$U', (select id from learn.exercises where slug = 'race_e2'), 'b')"
check "a: save_attempt completion race" \
  "$("${PSQL[@]}" -c "select count(completed_at) from learn.lesson_progress where user_id = '$U'")" 1

# (b) record_result on one concept with the same expected evidence: exactly one ok
race b "select learn.record_result((select id from learn.attempts where user_id = '$U' and answer = 'one'), '{}', 1, 0.5, '{}', now(), 0, 'm')" \
       "select learn.record_result((select id from learn.attempts where user_id = '$U' and answer = 'two'), '{}', 1, 0.5, '{}', now(), 0, 'm')"
check "b: record_result stale race" "$(cat "$OUT"/b.a "$OUT"/b.b | grep -cx ok)" 1

# (c) take_ai_call at limit 1: exactly one ok
race c "select learn.take_ai_call('$U', 'tutor', 1, 1000000)" "select learn.take_ai_call('$U', 'tutor', 1, 1000000)"
check "c: take_ai_call limit race" "$(cat "$OUT"/c.a "$OUT"/c.b | grep -cx ok)" 1

if [ ${#FAILED[@]} -gt 0 ]; then
  echo "session output:"; tail -n +1 "$OUT"/*
  echo "FAILED: ${FAILED[*]}"; exit 1
fi
echo "all races passed"
