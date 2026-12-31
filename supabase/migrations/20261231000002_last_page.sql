alter table learn.lesson_progress add column last_page text check (char_length(last_page) <= 200);
