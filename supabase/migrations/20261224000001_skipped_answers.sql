alter table learn.attempts add column skipped boolean not null generated always as (answer = 'I don''t know yet') stored;
