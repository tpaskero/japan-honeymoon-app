import { arcPath, slicePath, midpoint, distanceLabel } from '@/lib/maps/arc';

const a = { lat: 35.7148, lng: 139.7967 };
const b = { lat: 35.6655, lng: 139.7707 };

test('arc starts and ends on the ground and rises in the middle', () => {
  const p = arcPath(a, b, 10);
  expect(p).toHaveLength(11);
  expect(p[0].altitude).toBeLessThan(5);
  expect(p[10].altitude).toBeLessThan(5);
  expect(p[5].altitude).toBeGreaterThan(100);
});

test('slicing draws part of the line', () => {
  const p = [a, { lat: a.lat, lng: a.lng + 0.01 }, { lat: a.lat, lng: a.lng + 0.02 }];
  expect(slicePath(p, 0)).toHaveLength(1);
  expect(slicePath(p, 1)).toEqual(p);
  const half = slicePath(p, 0.5);
  expect(half[half.length - 1].lng).toBeCloseTo(a.lng + 0.01, 5);
  const q = slicePath(p, 0.25);
  expect(q[q.length - 1].lng).toBeCloseTo(a.lng + 0.005, 5);
  expect(midpoint(p).lng).toBeCloseTo(a.lng + 0.01, 5);
});

test('distance labels', () => {
  expect(distanceLabel(347)).toBe('350 m');
  expect(distanceLabel(1234)).toBe('1.2 km');
  expect(distanceLabel(15400)).toBe('15 km');
  expect(distanceLabel(null)).toBe('');
});
