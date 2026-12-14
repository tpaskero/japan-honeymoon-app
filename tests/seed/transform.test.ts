import legacy from '@/seed/legacy.json';
import { transform, toTime, shortTitle, type Legacy } from '@/seed/transform';

const t = transform(legacy as unknown as Legacy);

test('17 days, Dec 10 to Dec 26, each with a city', () => {
  expect(t.days).toHaveLength(17);
  expect(t.days[0].date).toBe('2027-12-10');
  expect(t.days.at(-1)!.date).toBe('2027-12-26');
  expect(t.days.every((d) => d.city)).toBe(true);
  expect(t.days[3].city).toBe('Shibu Onsen');
});

test('stop times keep HH:MM or null', () => {
  expect(t.stops.every((s) => s.start_time === null || /^\d{2}:\d{2}$/.test(s.start_time))).toBe(true);
  expect(toTime('7:00')).toEqual({ start_time: '07:00', label: null });
  expect(toTime('~17:00')).toEqual({ start_time: '17:00', label: null });
  expect(toTime('Dinner')).toEqual({ start_time: null, label: 'Dinner' });
});

test('slugs are unique and stable', () => {
  const slugs = [...t.days, ...t.stops, ...t.bookings, ...t.quests].map((r) => r.slug);
  expect(new Set(slugs).size).toBe(slugs.length);
  expect(transform(legacy as unknown as Legacy).stops.map((s) => s.slug)).toEqual(t.stops.map((s) => s.slug));
});

test('every stop belongs to a day and keeps its full text', () => {
  const days = new Set(t.days.map((d) => d.slug));
  expect(t.stops.every((s) => days.has(s.day_slug) && s.notes && s.title.length <= 80)).toBe(true);
  const senso = t.stops.find((s) => s.day_slug === 'dec-11' && s.position === 0)!;
  expect(senso.map_query).toBe('Senso-ji');
  expect(senso.start_time).toBe('07:00');
});

test('quest points are 1, 3 or 5, and anytime quests have no day', () => {
  expect(t.quests.every((q) => [1, 3, 5].includes(q.points))).toBe(true);
  expect(t.quests.find((q) => q.slug === 'q-tamago')!.day_slug).toBeNull();
});

test('nothing is marked booked', () => {
  expect(t.bookings.every((b) => b.status !== 'booked')).toBe(true);
  expect(t.bookings.find((b) => b.slug === 'b-monkeys')!.opens_on).toBe('2027-09-13');
});

test('short titles cut at a sentence or word', () => {
  expect(shortTitle('Bed. Staying up helps.')).toBe('Bed');
  expect(shortTitle('a '.repeat(60)).length).toBeLessThanOrEqual(80);
});
