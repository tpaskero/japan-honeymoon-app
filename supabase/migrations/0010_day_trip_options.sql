-- Day-trip ideas for the second Tokyo stay (Dec 23–27), kept as options in Explore, not on a day (Trenton, Dec 31, 2026).
insert into public.places (slug, name, category, city, area, neighborhood, notes, tip, map_query, source) values
  ('daytrip-kamakura', 'Kamakura day trip: the Great Buddha', 'sight', 'Tokyo', 'Kamakura (day trip)', 'Kamakura',
   'The Great Buddha at Kotoku-in, Hase-dera, Tsurugaoka Hachimangu and Komachi-dori snacks. About 1 hr from Shibuya on the Shonan-Shinjuku line.',
   'Easiest as a stop on Dec 23 on the way from Hakone (Odawara to Kamakura is about 1 hr; big bags are already shipped to Shibuya). Otherwise it takes the Dec 25 daytime.',
   'Kotoku-in Great Buddha Kamakura', 'day trip idea'),
  ('daytrip-fuji', 'Mt. Fuji day trip: Lake Kawaguchiko', 'sight', 'Tokyo', 'Fuji Five Lakes (day trip)', 'Kawaguchiko',
   'Fuji views across Lake Kawaguchiko, Chureito Pagoda, Oishi Park. About 2 hrs each way from Shinjuku by Fuji Excursion train or highway bus. Clear winter mornings are best.',
   'A full day: would replace the Dec 25 thrifting, back in time for teamLab. You also see Fuji from Hakone at sunrise on Dec 23.',
   'Lake Kawaguchiko', 'day trip idea')
on conflict (slug) do nothing;
