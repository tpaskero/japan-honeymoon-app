'use client';
import { importLibrary, setOptions } from '@googlemaps/js-api-loader';
import { GOOGLE_MAPS_KEY } from './config';
import { cityCenter } from './cities';
import { getCachedPlace, putCachedPlace, placeKey } from './placeCache';
import { metersBetween, preferredMode } from './travel';

let configured = false;
function setup() {
  if (configured) return;
  // beta channel: 3D maps and Place.isOpen() are newest there.
  setOptions({ key: GOOGLE_MAPS_KEY, v: 'beta', language: 'en', region: 'JP' });
  configured = true;
}

export async function lib<K extends keyof google.maps.ImportLibraryMap>(name: K) {
  setup();
  return importLibrary(name);
}

export type Located = { placeId: string; lat: number; lng: number };
const inflight = new Map<string, Promise<Located | null>>();

/** Find a stop's place on Google, near its city. Only the place ID and coordinates are kept (30 days). */
export function locate(query: string, city: string): Promise<Located | null> {
  const key = placeKey(query, city);
  const cached = typeof localStorage !== 'undefined' ? getCachedPlace(localStorage, key) : null;
  if (cached) return Promise.resolve(cached);
  if (!inflight.has(key)) {
    inflight.set(key, (async () => {
      try {
        const { Place } = await lib('places');
        const c = cityCenter(city);
        const { places } = await Place.searchByText({
          textQuery: query,
          fields: ['id', 'location'],
          locationBias: { center: c, radius: 30000 },
          maxResultCount: 1,
          region: 'jp',
        });
        const p = places[0];
        const loc = p?.location;
        if (!p || !loc) return null;
        const hit = { placeId: p.id, lat: loc.lat(), lng: loc.lng() };
        putCachedPlace(localStorage, key, hit);
        return hit;
      } catch {
        return null;
      } finally {
        inflight.delete(key);
      }
    })());
  }
  return inflight.get(key)!;
}

export type PlaceInfo = {
  name: string;
  address: string | null;
  rating: number | null;
  ratings: number | null;
  openNow: boolean | null;
  hoursToday: string | null;
  mapsUrl: string | null;
  photo: { url: string; by: string | null; byUrl: string | null } | null;
};

/** Live details for one place, fetched fresh each time a stop is opened (never stored). */
export async function placeInfo(placeId: string): Promise<PlaceInfo | null> {
  try {
    const { Place } = await lib('places');
    const place = new Place({ id: placeId });
    await place.fetchFields({ fields: ['displayName', 'formattedAddress', 'rating', 'userRatingCount', 'regularOpeningHours', 'googleMapsURI', 'photos', 'utcOffsetMinutes'] });
    let openNow: boolean | null = null;
    try {
      openNow = (await place.isOpen()) ?? null;
    } catch {
      openNow = null;
    }
    const days = place.regularOpeningHours?.weekdayDescriptions ?? [];
    // weekdayDescriptions starts on Monday; read today in Japan.
    const jsDay = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Tokyo' })).getDay();
    const hoursToday = days.length === 7 ? days[(jsDay + 6) % 7] : null;
    const ph = place.photos?.[0];
    const by = ph?.authorAttributions?.[0];
    return {
      name: place.displayName ?? '',
      address: place.formattedAddress ?? null,
      rating: place.rating ?? null,
      ratings: place.userRatingCount ?? null,
      openNow,
      hoursToday,
      mapsUrl: place.googleMapsURI ?? null,
      photo: ph ? { url: ph.getURI({ maxHeight: 360 }), by: by?.displayName ?? null, byUrl: by?.uri ?? null } : null,
    };
  } catch {
    return null;
  }
}

export type Leg = { mode: 'WALKING' | 'TRANSIT'; ms: number | null; text: string | null; lines: string[]; meters: number; path: { lat: number; lng: number }[] | null };
const legCache = new Map<string, Promise<Leg | null>>();

/** Travel time between two found places: walking for short hops, trains otherwise (falls back to walking if Google has no train route). */
export function travel(a: Located, b: Located): Promise<Leg | null> {
  const key = `${a.placeId}>${b.placeId}`;
  if (!legCache.has(key)) {
    legCache.set(key, (async () => {
      const { Route } = await lib('routes');
      const meters = metersBetween(a, b);
      const first = preferredMode(meters);
      // Google's API has no train routes in Japan (checked 2026-12-14), so long hops link out to the Google Maps app instead.
      const modes = first === 'TRANSIT' ? (meters < 2500 ? (['TRANSIT', 'WALKING'] as const) : (['TRANSIT'] as const)) : (['WALKING'] as const);
      for (const mode of modes) {
        try {
          const { routes } = await Route.computeRoutes({
            origin: { lat: a.lat, lng: a.lng },
            destination: { lat: b.lat, lng: b.lng },
            travelMode: mode,
            fields: mode === 'TRANSIT' ? ['durationMillis', 'localizedValues', 'legs', 'path', 'distanceMeters'] : ['durationMillis', 'localizedValues', 'path', 'distanceMeters'],
          });
          const r = routes?.[0];
          if (!r) continue;
          const lines = mode === 'TRANSIT'
            ? (r.legs ?? []).flatMap((l) => l.steps ?? []).map((st) => st.transitDetails?.transitLine?.shortName || st.transitDetails?.transitLine?.name || '').filter(Boolean)
            : [];
          const path = r.path?.map((p) => ({ lat: p.lat, lng: p.lng })) ?? null;
          return { mode, ms: r.durationMillis ?? null, text: r.localizedValues?.duration ?? null, lines: [...new Set(lines)], meters: r.distanceMeters ?? meters, path };
        } catch {
          /* try the next mode */
        }
      }
      return first === 'TRANSIT' ? { mode: 'TRANSIT', ms: null, text: null, lines: [], meters, path: null } : null;
    })());
  }
  return legCache.get(key)!;
}

export type Alternative = { placeId: string; name: string; type: string | null; rating: number | null; ratings: number | null; meters: number; lat: number; lng: number };

/** Popular places of the same kind within a short walk of a stop, best first. Fetched fresh (never stored). */
export async function alternativesNear(at: Located, types: string[], radius = 900): Promise<Alternative[]> {
  try {
    const { Place } = await lib('places');
    const { places } = await Place.searchNearby({
      locationRestriction: { center: { lat: at.lat, lng: at.lng }, radius },
      includedPrimaryTypes: types,
      maxResultCount: 12,
      rankPreference: 'POPULARITY',
      fields: ['id', 'displayName', 'primaryTypeDisplayName', 'rating', 'userRatingCount', 'location'],
      region: 'jp',
    });
    return places
      .filter((p) => p.id !== at.placeId && p.location)
      .map((p) => {
        const lat = p.location!.lat();
        const lng = p.location!.lng();
        return { placeId: p.id, name: p.displayName ?? '', type: p.primaryTypeDisplayName ?? null, rating: p.rating ?? null, ratings: p.userRatingCount ?? null, meters: metersBetween(at, { lat, lng }), lat, lng };
      })
      .filter((p) => p.name && (p.ratings ?? 0) >= 30)
      .sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0) || a.meters - b.meters)
      .slice(0, 6);
  } catch {
    return [];
  }
}
