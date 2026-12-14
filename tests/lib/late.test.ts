import { pushRest, skipNext, pushWarning, toMin, fromMin } from '@/lib/plan/late';

const day = [
  { id: 'a', title: 'Senso-ji', start_time: '08:00', done_at: 'x' },
  { id: 'b', title: 'Kappabashi', start_time: '09:30', done_at: null },
  { id: 'c', title: 'Dinner', start_time: null, done_at: null },
  { id: 'd', title: 'Izakaya', start_time: '18:00', done_at: null },
];

test('time math', () => {
  expect(toMin('13:05')).toBe(785);
  expect(fromMin(785)).toBe('13:05');
  expect(fromMin(-5)).toBe('00:00');
});

test('push moves only stops not done, keeps untimed stops untimed', () => {
  expect(pushRest(day, 30)).toEqual([
    { id: 'b', title: 'Kappabashi', from: '09:30', to: '10:00' },
    { id: 'c', title: 'Dinner', from: null, to: null },
    { id: 'd', title: 'Izakaya', from: '18:00', to: '18:30' },
  ]);
});

test('skip drops the next stop', () => {
  const r = skipNext(day);
  expect(r.skipped?.id).toBe('b');
  expect(r.rest.map((x) => x.id)).toEqual(['c', 'd']);
});

test('warns when the night runs too late', () => {
  expect(pushWarning([{ id: 'z', title: 'Bar', start_time: '23:15', done_at: null }], 30)).toMatch(/Bar/);
  expect(pushWarning(day, 30)).toBeNull();
});
