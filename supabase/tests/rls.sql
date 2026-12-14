-- Row-level security checks. Run with scripts/test-db.sh. Any failed check raises an error.
\set ON_ERROR_STOP on
insert into auth.users values ('11111111-1111-1111-1111-111111111111'), ('22222222-2222-2222-2222-222222222222'), ('99999999-9999-9999-9999-999999999999');
insert into public.members values
  ('11111111-1111-1111-1111-111111111111', 'trent@example.com', 'Trent'),
  ('22222222-2222-2222-2222-222222222222', 'lindsey@example.com', 'Lindsey');
insert into public.days (slug, date, city, title) values ('dec-11', '2027-12-11', 'Tokyo', 'Temples, knives, neon');
insert into public.places (slug, name, category) values ('sensoji', 'Senso-ji', 'sight');

set role authenticated;

-- A stranger sees nothing and cannot write.
select set_config('request.jwt.claim.sub', '99999999-9999-9999-9999-999999999999', false);
do $$ begin
  if (select count(*) from public.days) <> 0 then raise exception 'stranger can read days'; end if;
  if (select count(*) from public.members) <> 0 then raise exception 'stranger can read members'; end if;
  begin
    insert into public.days (date, city, title) values ('2027-12-12', 'Tokyo', 'x');
    raise exception 'stranger could insert';
  exception when insufficient_privilege then null;
  end;
end $$;

-- Signed out sees nothing.
select set_config('request.jwt.claim.sub', '', false);
do $$ begin
  if (select count(*) from public.places) <> 0 then raise exception 'signed-out can read places'; end if;
end $$;

-- Trent reads and edits; edits stamp updated_by.
select set_config('request.jwt.claim.sub', '11111111-1111-1111-1111-111111111111', false);
do $$ begin
  if (select count(*) from public.days) <> 1 then raise exception 'member cannot read days'; end if;
  update public.days set title = 'Temples at dawn' where slug = 'dec-11';
  if (select updated_by from public.days where slug = 'dec-11') <> '11111111-1111-1111-1111-111111111111' then raise exception 'updated_by not stamped'; end if;
  insert into public.hearts (place_id, user_id) select id, auth.uid() from public.places where slug = 'sensoji';
  begin
    insert into public.hearts (place_id, user_id) select id, '22222222-2222-2222-2222-222222222222' from public.places where slug = 'sensoji';
    raise exception 'member could heart as the other person';
  exception when insufficient_privilege then null;
  end;
end $$;

-- Two members editing different stops on the same day both survive.
do $$ declare d uuid; begin
  select id into d from public.days where slug = 'dec-11';
  insert into public.stops (slug, day_id, title, start_time, position) values ('a', d, 'Senso-ji', '07:00', 0), ('b', d, 'Kappabashi', '09:30', 1);
  update public.stops set notes = 'bring yen' where slug = 'a';
  perform set_config('request.jwt.claim.sub', '22222222-2222-2222-2222-222222222222', false);
  update public.stops set notes = 'knife shop' where slug = 'b';
  if (select count(*) from public.stops where notes is not null) <> 2 then raise exception 'an edit was lost'; end if;
  begin
    insert into public.stops (slug, day_id, title, start_time) values ('c', d, 'bad', '7am');
    raise exception 'bad time accepted';
  exception when check_violation then null;
  end;
end $$;

reset role;
select 'RLS checks passed' as result;
