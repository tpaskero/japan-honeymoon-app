-- Tick off stops as you go.
alter table public.stops add column if not exists done_at timestamptz;
