-- Outbound flight booked 2026-12-20 (ANA award e-tickets). Upsert so it lands even if the old idea row was deleted.
insert into public.bookings (slug, title, status, opens_on, opens_label, confirmation, pay, program, cost_usd, notes)
values (
  'b-ana-out',
  'Outbound flight: ANA NH105 LAX → Tokyo Haneda',
  'booked',
  '2026-12-18',
  'Booked Dec 20, 2026',
  'Two ANA bookings, one each (codes in the e-tickets)',
  'points',
  'ANA Mileage Club',
  911.60,
  'Departs LAX Terminal B Sat Dec 11, 2027 at 00:10 (late Friday night). Lands Haneda Sun Dec 12 at 05:30 (ANA uses Terminal 2 or 3, check on the day). '
  || 'Trent: business. Lindsey: premium economy. '
  || 'Award; taxes $455.80 each. 2 checked bags each (Trent 32 kg, Lindsey 23 kg) + 1 carry-on 10 kg. '
  || 'ANA check-in closes 60 min before departure. ANA US 1-800-235-9262. Denver → LAX not booked yet.'
)
on conflict (slug) do update set
  title = excluded.title, status = excluded.status, opens_label = excluded.opens_label,
  confirmation = excluded.confirmation, pay = excluded.pay, program = excluded.program,
  cost_usd = excluded.cost_usd, notes = excluded.notes, updated_at = now();
