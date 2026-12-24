create table learn.concept_links (
  concept_id uuid not null references learn.concepts on delete cascade,
  related_id uuid not null references learn.concepts on delete cascade,
  primary key (concept_id, related_id),
  check (concept_id < related_id)
);
create index concept_links_related_id on learn.concept_links (related_id);
alter table learn.concept_links enable row level security;
create policy read_all on learn.concept_links for select to authenticated using (true);
grant all on learn.concept_links to service_role;
revoke all on learn.concept_links from anon, authenticated;
grant select on learn.concept_links to authenticated;
