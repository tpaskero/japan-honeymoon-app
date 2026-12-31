-- New route agreed in the project chat on Dec 30, 2026 (Trenton), plus the flight home booked Dec 31, 2026.
-- Trip is Dec 12–27, 2027: Asakusa 3 → Shibu 1 → Kanazawa stop → Osaka 2 → Kyoto 4 → Hakone 1 → Shibuya 4. USJ cut.
-- Days and stops are found by their original slugs. Text is only rewritten where it still matches what we wrote.

-- 1. Flight home.
update public.bookings set
  title = 'Return flight: JAL JL2 Haneda → San Francisco, Mon Dec 27',
  status = 'booked', opens_label = 'Booked Dec 31, 2026', pay = 'points', program = 'JAL Mileage Bank',
  confirmation = 'Booked on Lindsey''s JAL account',
  notes = 'Departs Haneda 17:55, lands San Francisco 10:25 the same day (9 h 30). Business, JAL Sky Suite. Award ticket. San Francisco → Denver not booked yet.',
  updated_at = now()
where slug = 'b-ana-ret';

-- 2. USJ is cut: its day goes (its stops with it), its booking is cancelled, the park quest goes.
update public.bookings set status = 'cancelled', notes = 'Cut from the plan (Dec 30, 2026).' where slug = 'b-usj';
delete from public.quests where slug = 'q-usj';
delete from public.days where slug = 'dec-20';

-- 3. New dates. Park every day first because days.date is unique.
update public.days set date = date + 1000;
update public.days d set date = v.date::date, title = coalesce(v.title, d.title), base = coalesce(v.base, d.base),
  sleep = coalesce(v.sleep, d.sleep), city = coalesce(v.city, d.city)
from (values
  ('dec-10', '2027-12-12', null, null, null, null),
  ('dec-11', '2027-12-13', null, null, null, null),
  ('dec-12', '2027-12-14', null, null, null, null),
  ('dec-13', '2027-12-15', null, null, null, null),
  ('dec-14', '2027-12-16', 'Kanazawa stop, on to Osaka', 'Kanazawa → Osaka', 'Osaka', null),
  ('dec-18', '2027-12-17', 'Nara On-matsuri & Dotonbori', 'Osaka', 'Osaka', null),
  ('dec-19', '2027-12-18', 'Castle, thrifting, on to Kyoto', 'Osaka → Kyoto', 'Kyoto', null),
  ('dec-15', '2027-12-19', null, null, null, null),
  ('dec-16', '2027-12-20', null, null, null, null),
  ('dec-17', '2027-12-21', 'To-ji market & the Philosopher''s Path', 'Kyoto', 'Kyoto', null),
  ('dec-21', '2027-12-22', 'To Hakone', 'Kyoto → Hakone', null, null),
  ('dec-22', '2027-12-23', 'Hakone morning, Shibuya Sky', null, null, null),
  ('dec-23', '2027-12-24', 'Sumo, Tsukiji, Ginza, Christmas Eve', null, null, null),
  ('dec-25', '2027-12-25', null, null, null, null),
  ('dec-24', '2027-12-26', 'Harry Potter & an easy night', null, null, null),
  ('dec-26', '2027-12-27', null, null, null, null)
) as v(slug, date, title, base, sleep, city)
where d.slug = v.slug;

update public.days set notes = 'Back from Nara by mid-afternoon; the food tour is tonight.' where slug = 'dec-18' and notes like 'Osaka is an eating city%';
update public.days set notes = 'Evening train to Kyoto after dinner (~30 min).' where slug = 'dec-19' and notes like 'Mansen is closed Mondays%';
update public.days set notes = null where slug = 'dec-17' and notes like 'Wiped from Nara?%';
update public.days set notes = 'Shibuya Sky is open-air at the top; go about 30 minutes before sunset (~16:30).' where slug = 'dec-22' and notes like 'Hikiniku to Come Shibuya is closed%';
update public.days set notes = null where slug = 'dec-23' and notes like 'Backup dinner if Kondo%';
update public.days set notes = 'Meant to be an easy night. Tempura Kondo, Bar High Five and Golden Gai moved here from Dec 24; drop them if you''d rather rest.' where slug = 'dec-24' and notes is null;
update public.days set notes = 'JL2 leaves Haneda at 17:55. Knives and liquids go in checked bags.' where slug = 'dec-26' and notes like 'Knives and liquids%';

-- 4. Stops that are no longer needed (transfers that don't happen on the new route).
delete from public.stops where slug in ('dec-18-0', 'dec-18-1', 'dec-21-0');

-- 5. Move and reorder stops. Times only change where the new route needs it.
update public.stops s set day_id = d.id, position = v.position, start_time = coalesce(v.start_time, s.start_time),
  label = case when v.start_time is not null then null else s.label end
from (values
  -- Dec 17 Osaka: Nara and the On-matsuri, back for Dotonbori and the food tour
  ('dec-17-0', 'dec-18', 0, '08:30'),
  ('dec-17-1', 'dec-18', 1, '09:15'),
  ('dec-17-2', 'dec-18', 2, '11:15'),
  ('dec-17-3', 'dec-18', 4, '13:00'),
  ('dec-18-2', 'dec-18', 5, '15:00'),
  ('dec-18-3', 'dec-18', 6, '16:00'),
  ('dec-18-4', 'dec-18', 7, null),
  ('dec-18-5', 'dec-18', 8, null),
  -- Dec 21 Kyoto: To-ji market in the morning, the Path in the afternoon
  ('dec-21-1', 'dec-17', 0, '08:00'),
  ('dec-17-4', 'dec-17', 1, null),
  ('dec-17-5', 'dec-17', 2, null),
  ('dec-17-6', 'dec-17', 3, null),
  -- Dec 22 to Hakone, straight from Kyoto
  ('dec-21-2', 'dec-21', 0, '10:00'),
  ('dec-21-3', 'dec-21', 1, null),
  ('dec-21-4', 'dec-21', 2, null),
  ('dec-21-5', 'dec-21', 3, null),
  -- Dec 23: Hakone morning, Shibuya Sky at sunset, Harajuku dinner and Shibuya night back here
  ('dec-22-4', 'dec-22', 4, '14:30'),
  ('dec-22-5', 'dec-22', 6, null),
  ('dec-22-6', 'dec-22', 7, null),
  -- Dec 24: sumo, Tsukiji, Ginza, then Christmas Eve
  ('dec-24-3', 'dec-23', 4, '16:30'),
  ('dec-24-4', 'dec-23', 5, null),
  ('dec-24-5', 'dec-23', 6, null),
  -- Dec 26: Harry Potter, then Kondo and the bars if you still want them
  ('dec-23-4', 'dec-24', 3, null),
  ('dec-23-5', 'dec-24', 4, null),
  ('dec-23-6', 'dec-24', 5, null)
) as v(slug, day_slug, position, start_time)
join public.days d on d.slug = v.day_slug
where s.slug = v.slug;


-- 6. New stops.
insert into public.stops (slug, day_id, title, start_time, label, position, notes, map_query, kind)
select v.slug, d.id, v.title, v.start_time, v.label, v.position, v.notes, v.map_query, v.kind
from (values
  ('dec-12-ronin', 'dec-12', 'Optional: Ako Gishi-sai, the 47 ronin festival at Sengaku-ji', null, 'Option', 8,
   'Dec 14 is the anniversary of the 47 ronin; Sengaku-ji holds its festival all day, with a costumed procession. 15 min by subway from Ginza.', 'Sengaku-ji', 'sight'),
  ('dec-18-onmatsuri', 'dec-18', 'Kasuga Wakamiya On-matsuri procession', '12:00', null, 3,
   'The costumed Oneri-gyoretsu procession leaves Nara Prefectural Office around noon and walks to Kasuga Taisha. Stand along Sanjo-dori.', 'Kasuga Taisha', 'show'),
  ('dec-22-shibuyasky', 'dec-22', 'Shibuya Sky at sunset', '16:00', null, 5,
   'Open-air rooftop of Shibuya Scramble Square. Book a sunset slot online; sunset is about 16:30.', 'Shibuya Sky', 'sight')
) as v(slug, day_slug, title, start_time, label, position, notes, map_query, kind)
join public.days d on d.slug = v.day_slug
on conflict (slug) do nothing;

-- 7. Stop text that names old cities, days or bag plans.
update public.stops set notes = 'Hotel break. Ship big bags to the Osaka hotel (they arrive Dec 16) and pack overnight bags.', title = 'Hotel break. Ship big bags to the Osaka hotel'
where slug = 'dec-12-4' and notes = 'Hotel break. Ship big bags to Kyoto and pack overnight bags.';
update public.stops set notes = replace(notes, 'confirm Sunday lunch when booking', 'confirm lunch when booking')
where slug = 'dec-12-2' and notes like '%confirm Sunday lunch when booking%';
update public.stops set notes = 'Optional second monkey try only if Dec 15 was quiet; otherwise sleep in and enjoy breakfast.', title = 'Optional second monkey try only if Dec 15 was quiet'
where slug = 'dec-14-0' and notes like 'Optional second monkey try only if Dec 13%';
update public.stops set notes = 'Train to Osaka via Tsuruga (~2 hrs 15; Thunderbird from Tsuruga). Bags are waiting at the hotel.', title = 'Train to Osaka via Tsuruga', map_query = 'Osaka Station'
where slug = 'dec-14-6' and notes like 'Train to Kyoto via Tsuruga%';
update public.stops set notes = 'Kintetsu from Osaka-Namba to Nara (~40 min).', title = 'Kintetsu from Osaka-Namba to Nara', map_query = 'Osaka Namba Station'
where slug = 'dec-17-0' and notes = 'Kintetsu to Nara (~45 min).';
update public.stops set notes = 'Kiyamachi bars or Beatle momo. Ship big bags to the Shibuya hotel tonight; pack an overnight bag for Hakone.'
where slug = 'dec-17-6' and notes like 'Kiyamachi bars or Beatle momo.%';
update public.stops set notes = 'JR Special Rapid from Osaka to Kyoto (~30 min) after dinner; check in. Bags forwarded from Asakusa came to Osaka, so carry them or send them on to Kyoto that morning.', title = 'Evening train to Kyoto', map_query = 'Kyoto Station', kind = 'transport'
where slug = 'dec-19-6' and notes like 'Space Station retro game bar%';
update public.stops set notes = 'Hikari from Kyoto to Odawara (Nozomi skips it). Seat E for the Fuji side.'
where slug = 'dec-21-2' and notes like 'Hikari to Odawara%';
update public.stops set notes = 'Leave the hotel by about 14:15 for JL2 at 17:55 from Haneda (~45 min). Tax-free refund counter before security; spend leftover coins.', start_time = '14:15', label = null
where slug = 'dec-26-1' and notes like 'Leave 3.5 hrs before departure%';

-- 8. Booking names, notes and windows that follow the new stay dates.
update public.bookings b set title = v.title from (values
  ('b-gate', 'Asakusa hotel, Dec 12–15'),
  ('b-kyoto', 'Kyoto hotel, Dec 18–22'),
  ('b-wosaka', 'W Osaka, Dec 16–18'),
  ('b-hakone', 'Hakone ryokan, Dec 22'),
  ('b-shibuya', 'Tokyo-Shibuya hotel, Dec 23–27'),
  ('b-photo', 'Kyoto couples photographer, Dec 19'),
  ('b-kabuki', 'Kaomise kabuki, Dec 20'),
  ('b-tours', 'Food tours: Tokyo Dec 13, Osaka Dec 17, Kyoto Dec 19'),
  ('b-lastmin', 'Seiko Udoku Dec 20, Kichi Kichi Dec 21')
) as v(slug, title) where b.slug = v.slug and b.status <> 'booked';
update public.bookings set notes = 'Sushi Arai Dec 14, Ginza Happo Dec 14 (TableCheck), Mansen Dec 18 (phone), Kikunoi Dec 19, Hikiniku to Come + Yoroniku Dec 25, Tempura Kondo Dec 26. Genpin fugu has no night now that USJ is cut.'
where slug = 'b-rest-early';
update public.bookings set notes = 'Hokuriku legs on the JR East app, Tokaido on SmartEX. Seat E on Dec 22 (Kyoto → Odawara).' where slug = 'b-trains';
update public.bookings set opens_on = '2027-01-02', opens_label = '~Sat Jan 2, 2027' where slug = 'b-kyoto' and status <> 'booked';
update public.bookings set opens_on = '2026-12-31', opens_label = 'Thu Dec 31, 2026' where slug = 'b-wosaka' and status <> 'booked';
update public.bookings set opens_on = '2026-12-22', opens_label = 'Open now' where slug = 'b-hakone' and status <> 'booked';
update public.bookings set opens_on = '2026-12-23', opens_label = 'Open now' where slug = 'b-shibuya' and status <> 'booked';

-- 9. Quests follow their stops.
update public.quests q set day_id = d.id from (values
  ('q-todaiji', 'dec-18'), ('q-deer', 'dec-18'), ('q-mochi', 'dec-18'), ('q-kakinoha', 'dec-18'),
  ('q-toji', 'dec-17'),
  ('q-shortcake', 'dec-23'),
  ('q-tempura', 'dec-24'), ('q-highfive', 'dec-24'), ('q-goldengai', 'dec-24'), ('q-benfiddich', 'dec-24'), ('q-batting', 'dec-24')
) as v(slug, day_slug) join public.days d on d.slug = v.day_slug
where q.slug = v.slug;

-- 10. Small fixes the new dates need.
update public.days set notes = 'Tsukiji is on Dec 24.' where slug = 'dec-12' and notes like 'Tsukiji moved to Dec 23%';
update public.days set notes = replace(notes, 'Dec 14 morning is the backup try', 'Dec 16 morning is the backup try') where slug = 'dec-13' and notes like '%Dec 14 morning is the backup try%';
update public.stops set start_time = '07:30', label = null where slug = 'dec-10-1' and start_time = '17:00';
update public.stops set start_time = null, label = 'Option' where slug = 'dec-18-2' and notes like 'La Cime%';
update public.stops set title = 'Leave the hotel by about 14:15 for JL2' where slug = 'dec-26-1' and notes like 'Leave the hotel by about 14:15%';
