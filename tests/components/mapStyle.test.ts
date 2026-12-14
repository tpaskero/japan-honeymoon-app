import { mapStyle, AREAS } from '@/components/map/mapStyle';

test('style loads every Asakusa layer from the bundled files', () => {
  const st = mapStyle('asakusa', false);
  expect(Object.values(st.sources).map((x: any) => x.data)).toEqual(
    ['lu', 'wat', 'seg', 'bld', 'lm', 'tree'].map((f) => `/map/asakusa/${f}.json`),
  );
  expect(st.layers.map((l) => l.id)).toContain('lm');
});

test('dark mode swaps the palette, landmarks stay red', () => {
  const bg = (d: boolean) => (mapStyle('asakusa', d).layers[0] as any).paint['background-color'];
  expect(bg(true)).not.toBe(bg(false));
  const lm = (mapStyle('asakusa', true).layers.find((l) => l.id === 'lm') as any).paint['fill-extrusion-color'];
  expect(lm).toContain('#c8402a');
});

test('camera starts inside its bounds', () => {
  const a = AREAS.asakusa;
  expect(a.center[0]).toBeGreaterThan(a.bounds[0][0]);
  expect(a.center[1]).toBeLessThan(a.bounds[1][1]);
});
