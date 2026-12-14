-- What kind of stop this is (food, shopping, show...). Null means "guess from the title".
alter table public.stops add column if not exists kind text
  check (kind is null or kind in ('food','drink','sight','shopping','show','experience','hotel','transport'));
