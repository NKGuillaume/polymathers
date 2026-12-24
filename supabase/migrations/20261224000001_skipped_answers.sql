-- "I don't know yet" is graded 0, like a wrong answer. This column keeps the two apart, for old answers too.
-- The text is SKIP in lib/assess/rule.ts: change both together.
alter table learn.attempts add column skipped boolean not null generated always as (answer = 'I don''t know yet') stored;
