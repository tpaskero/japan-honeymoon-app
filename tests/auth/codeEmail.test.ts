import { codeEmail } from '@/lib/auth/codeEmail';

test('the code is in the subject and body, split for reading', () => {
  const m = codeEmail('123456');
  expect(m.subject).toBe('123 456 is your Honeymoon code');
  expect(m.text).toContain('123 456');
  expect(m.html).toContain('123 456');
  expect(m.html).not.toContain('href');
});

test('8-digit codes split in the middle', () => {
  expect(codeEmail('12345678').subject).toBe('1234 5678 is your Honeymoon code');
});
