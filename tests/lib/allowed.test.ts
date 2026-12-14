import { isAllowedEmail } from '@/lib/auth/allowed';

test('allow list ignores case and spaces', () => {
  expect(isAllowedEmail(' Trent@Example.com ', 'trent@example.com, lindsey@example.com')).toBe(true);
  expect(isAllowedEmail('stranger@example.com', 'trent@example.com')).toBe(false);
});

test('empty or missing allow list lets nobody in', () => {
  expect(isAllowedEmail('trent@example.com', '')).toBe(false);
  expect(isAllowedEmail('trent@example.com', undefined)).toBe(false);
  expect(isAllowedEmail('', ',,')).toBe(false);
});
