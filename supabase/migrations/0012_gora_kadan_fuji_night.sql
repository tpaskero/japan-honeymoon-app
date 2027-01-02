-- Dec 22 night moves from a Hakone ryokan to Gora Kadan Fuji (Subashiri, at the foot of Fuji), so the Fuji view comes from the room and the Fuji day trip is no longer needed (Trenton, Dec 31, 2026). Not booked yet.
update public.days set title = 'To Gora Kadan Fuji', base = 'Kyoto → Mt. Fuji (Subashiri)', city = 'Hakone',
  sleep = 'Gora Kadan Fuji', notes = 'Solstice night: ask the ryokan about a yuzu bath. The Gotemba Station shuttle must be booked ahead.'
where slug = 'dec-21';

update public.stops set title = 'Shinkansen to Mishima, then taxi to Gora Kadan Fuji',
  notes = 'Shinkansen Kyoto → Mishima, then about 40 min by taxi. Or go to Gotemba Station and take the ryokan''s free shuttle (about 20 min, book ahead). Seat E on the Shinkansen for the Fuji side.'
where slug = 'dec-21-2';
delete from public.stops where slug = 'dec-21-3';
update public.stops set title = 'Ryokan check-in; Fuji from your own open-air bath before sundown',
  notes = 'Gora Kadan Fuji: every room is a suite with its own hot-spring bath.'
where slug = 'dec-21-4';

update public.days set title = 'Fuji morning, Shibuya Sky', base = 'Mt. Fuji → Shibuya' where slug = 'dec-22';
update public.stops set title = 'Fuji at sunrise from the room, then ryokan breakfast',
  notes = 'Winter mornings are usually the clearest. Cloud can still hide it.'
where slug = 'dec-22-0';
update public.stops set title = 'Optional: hotel car closer to Fuji',
  notes = 'Reviews mention the ryokan''s car for short trips toward Fuji. Ask what it covers and the cost; the Fuji 5th Station roads are usually closed in winter.'
where slug = 'dec-22-1';
update public.stops set title = 'Shuttle to Gotemba, then highway bus to Shinjuku (~1 hr 40 min)',
  notes = 'Gotemba Station → Shinjuku Expressway Bus Terminal. Odakyu via Shin-Matsuda is the train option.'
where slug = 'dec-22-2';

update public.quests set title = 'Fuji at sunrise' where slug = 'q-fuji';
update public.quests set title = 'Fuji ryokan: private onsen + kaiseki' where slug = 'q-hakoneonsen';
delete from public.quests where slug = 'q-openair';

update public.bookings set title = 'Gora Kadan Fuji, Dec 22',
  notes = 'Cash only (not Hyatt or Marriott). Listed from about ¥94,000 per person with dinner and breakfast. Book the Gotemba shuttle too.'
where slug = 'b-hakone' and status <> 'booked';

delete from public.places where slug = 'daytrip-fuji';

update public.bookings set opens_label = 'Check the booking window' where slug = 'b-hakone' and status <> 'booked';

update public.places set tip = 'Best on the Dec 25 daytime (it no longer sits on the way from the Dec 22 night), back in time for teamLab.'
where slug = 'daytrip-kamakura' and tip like 'Easiest as a stop%';
