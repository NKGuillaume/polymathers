create function learn.exercise_formats() returns text[] language sql immutable set search_path = ''
  as $$ select array['text', 'choice', 'numeric', 'blanks', 'fix', 'order', 'sort', 'steps', 'link'] $$;
revoke execute on function learn.exercise_formats() from public, anon, authenticated;
grant execute on function learn.exercise_formats() to service_role;

alter table learn.exercises drop constraint exercises_format_check;
alter table learn.exercises add constraint exercises_format_check check (format = any (learn.exercise_formats()));
