import { daysBetween, upcomingBookings } from '@/lib/plan/countdown';

test('days until we leave', () => {
  expect(daysBetween('2026-12-14', '2027-12-09')).toBe(360);
  expect(daysBetween('2027-12-09', '2027-12-09')).toBe(0);
});

test('booked items drop off and the soonest come first', () => {
  const list = [
    { id: 'a', status: 'idea', opens_on: '2027-01-02' },
    { id: 'b', status: 'booked', opens_on: '2026-12-18' },
    { id: 'c', status: 'idea', opens_on: '2026-12-18' },
    { id: 'd', status: 'idea', opens_on: '2026-12-10' },
  ];
  expect(upcomingBookings(list).map((b) => b.id)).toEqual(['d', 'c', 'a']);
});
