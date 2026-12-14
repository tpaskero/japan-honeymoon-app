import { TRIP, japanDate, isTripActive, defaultTab, formatStopTime } from '@/lib/trip-time';

test('trip dates', () => {
  expect(TRIP).toEqual({ start: '2027-12-10', end: '2027-12-26', leaveDenver: '2027-12-09' });
});

test('Denver evening Dec 12 is already Dec 13 in Japan', () => {
  expect(japanDate(new Date('2027-12-12T18:00:00-07:00'))).toBe('2027-12-13');
});

test('trip active window', () => {
  expect(isTripActive(new Date('2027-12-08T23:59:00-07:00'))).toBe(false);
  expect(isTripActive(new Date('2027-12-09T00:01:00-07:00'))).toBe(true);
  expect(isTripActive(new Date('2027-12-26T23:59:00+09:00'))).toBe(true);
  expect(isTripActive(new Date('2027-12-27T00:01:00+09:00'))).toBe(false);
});

test('default tab', () => {
  expect(defaultTab(new Date('2026-12-14T12:00:00-07:00'))).toBe('/trip');
  expect(defaultTab(new Date('2027-12-15T09:00:00+09:00'))).toBe('/today');
});

test('stop times are never converted', () => {
  expect(formatStopTime('07:00')).toBe('07:00');
  expect(formatStopTime(null)).toBe('');
});
