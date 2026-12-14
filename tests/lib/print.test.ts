import { placeKanji, kanjiNumber, nightInPlace, sealStates, cityColor, longDate, shortTime } from '@/lib/plan/print';

const days = [
  { date: '2027-12-10', base: 'Asakusa', city: 'Tokyo' },
  { date: '2027-12-11', base: 'Asakusa', city: 'Tokyo' },
  { date: '2027-12-12', base: 'Asakusa', city: 'Tokyo' },
  { date: '2027-12-13', base: 'Shibu Onsen', city: 'Shibu Onsen' },
  { date: '2027-12-14', base: 'Kanazawa → Kyoto', city: 'Kanazawa' },
];

test('name slip kanji', () => {
  expect(placeKanji('Asakusa')).toBe('浅草');
  expect(placeKanji('Kanazawa → Kyoto')).toBe('金沢');
  expect(placeKanji('Shibu Onsen')).toBe('渋温泉');
  expect(placeKanji('Shibuya')).toBe('渋谷');
  expect(placeKanji(null)).toBe('日本');
  expect(kanjiNumber(2)).toBe('二');
});

test('night in place', () => {
  expect(nightInPlace(days, '2027-12-11')).toEqual({ n: 2, of: 3 });
  expect(nightInPlace(days, '2027-12-13')).toEqual({ n: 1, of: 1 });
});

test('exactly one next seal', () => {
  expect(sealStates([{ done_at: 'x' }, { done_at: null }, { done_at: null }])).toEqual(['done', 'next', 'upcoming']);
  expect(sealStates([{ done_at: 'x' }])).toEqual(['done']);
});

test('formatting', () => {
  expect(cityColor('Kyoto')).toContain('kyoto');
  expect(longDate('2027-12-11')).toBe('Sat, Dec 11');
  expect(shortTime('09:30')).toBe('9:30');
  expect(shortTime('13:00')).toBe('13:00');
});
