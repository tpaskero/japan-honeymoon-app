-- None of the Hakone ryokan shortlisted so far mentions a Mt. Fuji view, so the sunrise-Fuji stop and quest stop promising one (Dec 31, 2026).
update public.stops set title = 'Ryokan breakfast',
  notes = 'Ryokan breakfast. A Fuji view from the room is not confirmed for any ryokan on the shortlist; check your pick before counting on it.'
where slug = 'dec-22-0' and title like 'Sunrise Fuji check%';

update public.quests set title = 'Spot Mt. Fuji'
where slug = 'q-fuji' and title = 'Fuji at sunrise';

update public.places set tip = 'A full day: would replace the Dec 25 thrifting, back in time for teamLab. This is the surest Fuji view of the trip; a view from the Hakone ryokan is not confirmed.'
where slug = 'daytrip-fuji' and tip like 'A full day:%';

