-- Saved places for the Explore tab: our score, favourites, and the hours/ratings noted when scouting.
alter table public.places
  add column if not exists area text,
  add column if not exists score numeric(3,1),
  add column if not exists star boolean not null default false,
  add column if not exists ratings text,
  add column if not exists hours text,
  add column if not exists tip text,
  add column if not exists map_query text,
  add column if not exists source text;
create index if not exists places_city on public.places (city);
