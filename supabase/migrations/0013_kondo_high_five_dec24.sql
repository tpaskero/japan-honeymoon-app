-- Tempura Kondo and Bar High Five are closed Sundays, so both move from Sun Dec 26 to the Ginza day, Fri Dec 24 (Trenton, Jan 2, 2027). Nothing booked.
update public.stops s set day_id = d.id, position = v.position, start_time = v.start_time
from (values
  ('dec-23-4', 'dec-23', 3, '13:30'),
  ('dec-23-3', 'dec-23', 4, '15:00'),
  ('dec-24-3', 'dec-23', 5, '15:45'),
  ('dec-23-5', 'dec-23', 6, '17:00'),
  ('dec-24-4', 'dec-23', 7, '18:30'),
  ('dec-24-5', 'dec-23', 8, null),
  ('dec-23-6', 'dec-24', 3, '20:00')
) as v(slug, day_slug, position, start_time)
join public.days d on d.slug = v.day_slug
where s.slug = v.slug;

update public.stops set title = 'Tempura Kondo lunch', notes = 'Tempura Kondo, famous for vegetable tempura. Lunch seating; closed Sundays.'
where slug = 'dec-23-4' and title like 'Tempura Kondo%';
update public.stops set title = 'Bar High Five', notes = 'Bar High Five in Ginza. Closed Sundays. Before the Christmas Eve dinner.'
where slug = 'dec-23-5' and notes like 'Bar High Five%';
update public.stops set title = 'Optional: Shinjuku Golden Gai, Bar Benfiddich, batting cages'
where slug = 'dec-23-6' and title like 'Shinjuku:%';

update public.days set notes = 'Easy night. Tempura Kondo and Bar High Five moved to Dec 24 (both closed Sundays); Golden Gai is optional.'
where slug = 'dec-24' and notes like 'Meant to be an easy night%';

update public.bookings set notes = replace(notes, 'Tempura Kondo Dec 26', 'Tempura Kondo Dec 24 lunch')
where slug = 'b-rest-early' and notes like '%Tempura Kondo Dec 26%';

update public.quests q set day_id = d.id from public.days d
where d.slug = 'dec-23' and q.slug in ('q-tempura', 'q-highfive');
