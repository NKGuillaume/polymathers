alter table learn.lesson_progress add column last_place jsonb check (octet_length(last_place::text) <= 4000);
