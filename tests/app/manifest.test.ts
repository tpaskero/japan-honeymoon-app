import manifest from '@/app/manifest';

test('manifest installs standalone', () => {
  const m = manifest();
  expect(m.display).toBe('standalone');
  expect(m.name).toBe('Honeymoon');
  expect(m.start_url).toBe('/');
  expect(m.icons?.map((i) => i.sizes)).toEqual(['192x192', '512x512']);
});
