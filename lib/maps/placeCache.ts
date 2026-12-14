/**
 * Where each stop is, kept on the phone. Google's terms allow keeping place IDs forever
 * and coordinates for up to 30 days, so entries older than that are thrown away and looked up again.
 * Hours, ratings and photos are never stored: they are fetched fresh when a stop is opened.
 */
export type CachedPlace = { placeId: string; lat: number; lng: number; at: number };
type Store = Pick<Storage, 'getItem' | 'setItem'>;

const KEY = 'hm.places.v1';
export const MAX_AGE_MS = 30 * 24 * 3600 * 1000;

export const placeKey = (query: string, city: string) => `${city.trim().toLowerCase()}|${query.trim().toLowerCase()}`;

function load(store: Store): Record<string, CachedPlace> {
  try {
    return JSON.parse(store.getItem(KEY) ?? '{}') ?? {};
  } catch {
    return {};
  }
}

export function getCachedPlace(store: Store, key: string, now = Date.now()): CachedPlace | null {
  const hit = load(store)[key];
  return hit && now - hit.at < MAX_AGE_MS ? hit : null;
}

export function putCachedPlace(store: Store, key: string, place: Omit<CachedPlace, 'at'>, now = Date.now()) {
  const all = load(store);
  for (const [k, v] of Object.entries(all)) if (now - v.at >= MAX_AGE_MS) delete all[k];
  all[key] = { ...place, at: now };
  try {
    store.setItem(KEY, JSON.stringify(all));
  } catch {
    /* storage full or private mode: lookups just repeat */
  }
}
