import { parseStopInput, moveInOrder, insertIndex } from '@/lib/plan/stopInput';

const p = (time: string, title = 'Ramen') => parseStopInput({ title, time, notes: '' });

test('times in many shapes become HH:MM', () => {
  expect(p('9:30')).toMatchObject({ fields: { start_time: '09:30', label: null } });
  expect(p('7pm')).toMatchObject({ fields: { start_time: '19:00' } });
  expect(p('12am')).toMatchObject({ fields: { start_time: '00:00' } });
  expect(p('1830')).toMatchObject({ fields: { start_time: '18:30' } });
  expect(p('~17:00')).toMatchObject({ fields: { start_time: '17:00' } });
});

test('words become a label, blank is no time', () => {
  expect(p('Dinner')).toMatchObject({ fields: { start_time: null, label: 'Dinner' } });
  expect(p('')).toMatchObject({ fields: { start_time: null, label: null } });
});

test('bad input gets a plain message', () => {
  expect(p('25:00')).toEqual({ ok: false, error: 'That time doesn’t look right.' });
  expect(p('9:00', '   ')).toEqual({ ok: false, error: 'Give the stop a name.' });
});

test('moving stops swaps neighbors and stops at the ends', () => {
  expect(moveInOrder(['a', 'b', 'c'], 'b', -1)).toEqual(['b', 'a', 'c']);
  expect(moveInOrder(['a', 'b', 'c'], 'c', 1)).toEqual(['a', 'b', 'c']);
});

test('new stops slot in by time', () => {
  const day = [{ start_time: '08:00' }, { start_time: null }, { start_time: '12:00' }];
  expect(insertIndex(day, '10:00')).toBe(2);
  expect(insertIndex(day, '13:00')).toBe(3);
  expect(insertIndex(day, null)).toBe(3);
});
