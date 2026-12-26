-- Keep Christmas on the real days after the 2-day shift (Trenton chose this 2026-12-20).
-- Before: Dec 24 Hakone→Shibuya, 25 Sumo/Tsukiji/Ginza, 26 Harry Potter + Christmas Eve, 27 Thrift + teamLab.
-- After:  Dec 24 Hakone→Shibuya + Christmas Eve dinner, 25 Thrift + teamLab + Yoroniku, 26 Harry Potter, 27 Sumo/Tsukiji/Ginza.
-- Days are found by their original slugs; days.date is unique, so park them first.
update public.days set date = date + 1000 where slug in ('dec-23', 'dec-24', 'dec-25');
update public.days set date = '2027-12-25' where slug = 'dec-25';
update public.days set date = '2027-12-26' where slug = 'dec-24';
update public.days set date = '2027-12-27' where slug = 'dec-23';

-- Swap the evenings: Christmas Eve dinner + lights go to Dec 24; the Harajuku dinner + Shibuya night go to the Harry Potter day.
update public.stops set day_id = (select id from public.days where slug = 'dec-22'), position = position + 1
where slug in ('dec-24-4', 'dec-24-5') and exists (select 1 from public.days where slug = 'dec-22');
update public.stops set day_id = (select id from public.days where slug = 'dec-24'), position = position - 1
where slug in ('dec-22-5', 'dec-22-6') and exists (select 1 from public.days where slug = 'dec-24');

update public.days set title = 'Hakone morning, Shibuya, Christmas Eve' where slug = 'dec-22' and title = 'Hakone morning, Shibuya';
update public.days set title = 'Harry Potter & Ikebukuro' where slug = 'dec-24' and title = 'Harry Potter & Christmas Eve';
update public.days set notes = null
where slug = 'dec-24' and notes like 'Keep the afternoon light. Christmas Eve%';

update public.bookings set notes = 'Sushi Arai Dec 14, Kikunoi Dec 17, Mansen Dec 21 (phone), Genpin Dec 22, Hikiniku to Come + Yoroniku Dec 25, Tempura Kondo Dec 27, Ginza Happo Dec 14 (TableCheck).'
where slug = 'b-rest-early' and notes like 'Sushi Arai Dec 14,%Tempura Kondo Dec 25, Hikiniku to Come + Yoroniku Dec 27%';
