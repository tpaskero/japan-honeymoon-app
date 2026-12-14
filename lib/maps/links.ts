/** Google Maps URLs (https://developers.google.com/maps/documentation/urls). Open the Google Maps app on phones, no key needed. */
export type Mode = 'transit' | 'walking' | 'driving';

const withJapan = (q: string) => (/japan|日本/i.test(q) ? q : `${q}, Japan`);

export function placeUrl(query: string, placeId?: string | null): string {
  const p = new URLSearchParams({ api: '1', query: withJapan(query) });
  if (placeId) p.set('query_place_id', placeId);
  return `https://www.google.com/maps/search/?${p}`;
}

export function directionsUrl(to: string, opts: { from?: string | null; mode?: Mode; toPlaceId?: string | null; fromPlaceId?: string | null } = {}): string {
  const p = new URLSearchParams({ api: '1', destination: withJapan(to), travelmode: opts.mode ?? 'transit' });
  if (opts.toPlaceId) p.set('destination_place_id', opts.toPlaceId);
  if (opts.from) p.set('origin', withJapan(opts.from));
  if (opts.from && opts.fromPlaceId) p.set('origin_place_id', opts.fromPlaceId);
  return `https://www.google.com/maps/dir/?${p}`;
}
