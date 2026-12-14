import { guessKind, kindOf } from '@/lib/plan/kinds';

test.each([
  ['Lunch at Asakusa Imahan', 'food'],
  ['Kappabashi knife street', 'shopping'],
  ['Senso-ji in morning light', 'sight'],
  ['Hoppy Street izakaya crawl', 'drink'],
  ['Kaomise kabuki', 'show'],
  ['Train to Asakusa (Haneda ~45 min)', 'transport'],
  ['Snow monkeys', 'experience'],
  ['Bed', 'hotel'],
  ['Tsukiji Outer Market breakfast', 'food'],
])('%s is %s', (title, kind) => {
  expect(guessKind(title)).toBe(kind);
});

test('falls back to notes, then null', () => {
  expect(guessKind('Kitano Tenmangu', 'Plum blossom shrine')).toBe('sight');
  expect(guessKind('Free time')).toBeNull();
});

test('a saved kind wins over the guess', () => {
  expect(kindOf({ kind: 'shopping', title: 'Lunch somewhere' })).toBe('shopping');
  expect(kindOf({ kind: 'nonsense', title: 'Lunch somewhere' })).toBe('food');
});
