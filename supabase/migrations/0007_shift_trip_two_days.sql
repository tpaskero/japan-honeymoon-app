-- Trip moved 2 days later to match the booked flight (lands Haneda Sun Dec 12, 2027, 05:30). Trenton chose this 2026-12-20.
-- Days: shift in two steps because days.date is unique.
update public.days set date = date + 1000;
update public.days set date = date - 998;
update public.days set notes = 'Flight NH105 lands Haneda at 05:30. Long first day: drop bags at the hotel, nap if needed.' where slug = 'dec-10' and notes like 'Most Denver flights%';
-- Booking windows follow the stay dates, so they move too. Text is only rewritten where nobody has edited it.
update public.bookings set opens_on = opens_on + 2 where status not in ('booked','cancelled') and opens_on is not null;
update public.bookings set title = 'Asakusa hotel, Dec 12–15' where slug = 'b-gate' and title = 'Asakusa hotel, Dec 10–13';
update public.bookings set title = 'Hakone ryokan, Dec 23' where slug = 'b-hakone' and title = 'Hakone ryokan, Dec 21';
update public.bookings set opens_label = 'Tue Dec 22, ~5 PM' where slug = 'b-hakone' and opens_label = 'Sun Dec 20, ~5 PM';
update public.bookings set title = 'Tokyo-Shibuya hotel, Dec 24–28' where slug = 'b-shibuya' and title = 'Tokyo-Shibuya hotel, Dec 22–26';
update public.bookings set opens_label = 'Wed Dec 23' where slug = 'b-shibuya' and opens_label = 'Mon Dec 21';
update public.bookings set title = 'Kyoto hotel, Dec 16–20' where slug = 'b-kyoto' and title = 'Kyoto hotel, Dec 14–18';
update public.bookings set opens_label = '~Thu Dec 31' where slug = 'b-kyoto' and opens_label = '~Tue Dec 29';
update public.bookings set title = 'W Osaka, Dec 20–23' where slug = 'b-wosaka' and title = 'W Osaka, Dec 18–21';
update public.bookings set opens_label = 'Mon Jan 4, 2027' where slug = 'b-wosaka' and opens_label = 'Sat Jan 2, 2027';
update public.bookings set title = 'Return award seats, Tue Dec 28' where slug = 'b-ana-ret' and title = 'Return award seats, Sun Dec 26';
update public.bookings set opens_label = 'Wed Jan 6, 2027' where slug = 'b-ana-ret' and opens_label = 'Mon Jan 4, 2027';
update public.bookings set title = 'Shibu Onsen ryokan, Dec 15' where slug = 'b-kanaguya' and title = 'Shibu Onsen ryokan, Dec 13';
update public.bookings set title = 'Kyoto couples photographer, Dec 17' where slug = 'b-photo' and title = 'Kyoto couples photographer, Dec 15';
update public.bookings set title = 'Snow Monkey Park timed tickets, Dec 15' where slug = 'b-monkeys' and title = 'Snow Monkey Park timed tickets, Dec 13';
update public.bookings set opens_label = 'Wed Sep 15, 2027, 9 AM' where slug = 'b-monkeys' and opens_label = 'Mon Sep 13, 2027, 9 AM';
update public.bookings set notes = 'Sushi Arai Dec 14, Kikunoi Dec 17, Mansen Dec 21 (phone), Genpin Dec 22, Tempura Kondo Dec 25, Hikiniku to Come + Yoroniku Dec 27, Ginza Happo Dec 14 (TableCheck).' where slug = 'b-rest-early' and notes = 'Sushi Arai Dec 12, Kikunoi Dec 15, Mansen Dec 19 (phone), Genpin Dec 20, Tempura Kondo Dec 23, Hikiniku to Come + Yoroniku Dec 25, Ginza Happo Dec 12 (TableCheck).';
update public.bookings set title = 'Kaomise kabuki, Dec 18' where slug = 'b-kabuki' and title = 'Kaomise kabuki, Dec 16';
update public.bookings set title = 'USJ tickets + Express Pass, Dec 22' where slug = 'b-usj' and title = 'USJ tickets + Express Pass, Dec 20';
update public.bookings set opens_label = '~Fri Oct 22, 2027' where slug = 'b-usj' and opens_label = '~Wed Oct 20, 2027';
update public.bookings set title = 'Food tours: Tokyo Dec 13, Kyoto Dec 17, Osaka Dec 20' where slug = 'b-tours' and title = 'Food tours: Tokyo Dec 11, Kyoto Dec 15, Osaka Dec 18';
update public.bookings set notes = 'Hokuriku legs on the JR East app, Tokaido on SmartEX. Seat E on Dec 23.' where slug = 'b-trains' and notes = 'Hokuriku legs on the JR East app, Tokaido on SmartEX. Seat E on Dec 21.';
update public.bookings set title = 'Harry Potter Studio Tour, Dec 26 morning' where slug = 'b-hp' and title = 'Harry Potter Studio Tour, Dec 24 morning';
update public.bookings set title = 'Seiko Udoku Dec 18, Kichi Kichi Dec 19' where slug = 'b-lastmin' and title = 'Seiko Udoku Dec 16, Kichi Kichi Dec 17';
