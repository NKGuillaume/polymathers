alter table learn.exercises drop constraint exercises_stage_check;
alter table learn.exercises add constraint exercises_stage_check
  check (stage in ('recall', 'apply', 'distinguish', 'transfer', 'connect'));
alter table learn.exercises add column setting text check (setting in ('design', 'review', 'incident'));
grant select (setting) on learn.exercises to authenticated;
alter table learn.attempts add column helped boolean not null default false;
