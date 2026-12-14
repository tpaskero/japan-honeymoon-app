import { isPublicPath } from '@/lib/auth/paths';

test('sign-in and static assets are public', () => {
  for (const p of ['/sw.js', '/login', '/manifest.webmanifest', '/icons/icon-192.png', '/map/asakusa/bld.json', '/apple-icon.png', '/auth/callback'])
    expect(isPublicPath(p)).toBe(true);
});

test('every trip page needs sign-in', () => {
  for (const p of ['/', '/plan', '/today', '/budget', '/login/../plan', '/loginx', '/api/anything'])
    expect(isPublicPath(p)).toBe(false);
});
