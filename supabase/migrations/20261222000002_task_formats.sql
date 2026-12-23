-- Hands-on questions, graded by rule: fill the blanks, find and fix the mistake, put in order, sort into groups.
-- options: {code, text | lines | bins, bank: [{key, text}]}; answer_key: {solution: [...]}, server-only as before.
alter table learn.exercises drop constraint exercises_format_check;
alter table learn.exercises add constraint exercises_format_check
  check (format in ('text', 'choice', 'numeric', 'blanks', 'fix', 'order', 'sort'));
