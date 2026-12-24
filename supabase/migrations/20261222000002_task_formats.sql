alter table learn.exercises drop constraint exercises_format_check;
alter table learn.exercises add constraint exercises_format_check
  check (format in ('text', 'choice', 'numeric', 'blanks', 'fix', 'order', 'sort'));
