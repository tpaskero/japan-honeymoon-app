-- Honeymoon app: core schema. Every table is readable and writable only by the two members.

create table public.members (
  user_id uuid primary key references auth.users (id) on delete cascade,
  email text not null unique,
  name text not null
);

create or replace function public.is_member() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.members where user_id = auth.uid());
$$;

create or replace function public.touch() returns trigger
language plpgsql as $$
begin
  new.updated_at := now();
  new.updated_by := auth.uid();
  return new;
end $$;

create table public.days (
  id uuid primary key default gen_random_uuid(),
  slug text unique,
  date date not null unique,
  city text not null,
  base text,
  title text not null,
  energy text,
  updated_at timestamptz not null default now(),
  updated_by uuid
);

create table public.places (
  id uuid primary key default gen_random_uuid(),
  slug text unique,
  name text not null,
  category text not null check (category in ('food','drink','sight','shopping','show','experience','hotel','transport')),
  city text,
  neighborhood text,
  lat double precision,
  lng double precision,
  url text,
  hours_checked_on date,
  heights boolean not null default false,
  needs_booking boolean not null default false,
  booking_opens_on date,
  est_cost_jpy integer,
  notes text,
  updated_at timestamptz not null default now(),
  updated_by uuid
);

create table public.stops (
  id uuid primary key default gen_random_uuid(),
  slug text unique,
  day_id uuid not null references public.days (id) on delete cascade,
  place_id uuid references public.places (id) on delete set null,
  title text not null,
  start_time text check (start_time ~ '^\d{2}:\d{2}$'),
  duration_min integer check (duration_min > 0),
  position integer not null default 0,
  notes text,
  user_edited boolean not null default false,
  updated_at timestamptz not null default now(),
  updated_by uuid
);
create index stops_day_position on public.stops (day_id, position);

create table public.bookings (
  id uuid primary key default gen_random_uuid(),
  slug text unique,
  place_id uuid references public.places (id) on delete set null,
  stop_id uuid references public.stops (id) on delete set null,
  title text not null,
  status text not null default 'idea' check (status in ('idea','open','booked','cancelled')),
  opens_on date,
  opens_label text,
  confirmation text,
  pay text check (pay in ('cash','points')),
  program text,
  points integer,
  cost_jpy integer,
  cost_usd numeric(10,2),
  notes text,
  user_edited boolean not null default false,
  updated_at timestamptz not null default now(),
  updated_by uuid
);

create table public.hearts (
  place_id uuid not null references public.places (id) on delete cascade,
  user_id uuid not null references public.members (user_id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (place_id, user_id)
);

create table public.quests (
  id uuid primary key default gen_random_uuid(),
  slug text unique,
  title text not null,
  points integer not null check (points in (1,3,5)),
  day_id uuid references public.days (id) on delete set null,
  done_at timestamptz,
  user_edited boolean not null default false,
  updated_at timestamptz not null default now(),
  updated_by uuid
);

do $$
declare t text;
begin
  foreach t in array array['days','places','stops','bookings','quests'] loop
    execute format('create trigger touch before update on public.%I for each row execute function public.touch()', t);
    execute format('alter table public.%I enable row level security', t);
    execute format('create policy members_all on public.%I for all to authenticated using (public.is_member()) with check (public.is_member())', t);
  end loop;
end $$;

alter table public.members enable row level security;
create policy members_read on public.members for select to authenticated using (public.is_member());

alter table public.hearts enable row level security;
create policy hearts_read on public.hearts for select to authenticated using (public.is_member());
create policy hearts_add on public.hearts for insert to authenticated with check (public.is_member() and user_id = auth.uid());
create policy hearts_remove on public.hearts for delete to authenticated using (public.is_member() and user_id = auth.uid());

-- Live updates between the two phones.
alter publication supabase_realtime add table public.days, public.places, public.stops, public.bookings, public.hearts, public.quests;
