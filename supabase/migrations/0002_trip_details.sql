-- Extra fields carried over from the old site.
alter table public.days add column if not exists sleep text;
alter table public.days add column if not exists notes text;
alter table public.stops add column if not exists map_query text;
alter table public.stops add column if not exists label text;
