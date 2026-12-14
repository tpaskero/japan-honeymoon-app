import { describe, expect, it } from 'vitest';
import { placeUrl, directionsUrl } from '@/lib/maps/links';
import { cityCenter } from '@/lib/maps/cities';
import { getCachedPlace, putCachedPlace, placeKey, MAX_AGE_MS } from '@/lib/maps/placeCache';
import { minutesLabel, metersBetween, preferredMode } from '@/lib/maps/travel';

const mem = () => {
  const m = new Map<string, string>();
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) };
};

describe('links', () => {
  it('adds Japan and the place id', () => {
    const u = new URL(placeUrl('Senso-ji', 'abc'));
    expect(u.searchParams.get('query')).toBe('Senso-ji, Japan');
    expect(u.searchParams.get('query_place_id')).toBe('abc');
  });
  it('builds transit directions from the previous stop', () => {
    const u = new URL(directionsUrl('Tsukiji Outer Market', { from: 'Asakusa Station' }));
    expect(u.pathname).toBe('/maps/dir/');
    expect(u.searchParams.get('travelmode')).toBe('transit');
    expect(u.searchParams.get('origin')).toBe('Asakusa Station, Japan');
  });
  it('leaves out origin when there is none, so the phone uses where you are', () => {
    expect(new URL(directionsUrl('Kyoto Station')).searchParams.has('origin')).toBe(false);
  });
});

describe('cityCenter', () => {
  it('matches loosely and falls back to Tokyo', () => {
    expect(cityCenter('Kyoto').lat).toBeCloseTo(35.0, 0);
    expect(cityCenter('Tokyo (Shibuya)')).toEqual(cityCenter('Tokyo'));
    expect(cityCenter(null)).toEqual(cityCenter('Tokyo'));
  });
});

describe('placeCache', () => {
  it('keeps coordinates for under 30 days', () => {
    const s = mem();
    const k = placeKey(' Senso-ji ', 'Tokyo');
    putCachedPlace(s, k, { placeId: 'p1', lat: 1, lng: 2 }, 0);
    expect(getCachedPlace(s, k, MAX_AGE_MS - 1)?.placeId).toBe('p1');
    expect(getCachedPlace(s, k, MAX_AGE_MS)).toBeNull();
  });
  it('drops stale entries when writing', () => {
    const s = mem();
    putCachedPlace(s, 'a', { placeId: 'a', lat: 0, lng: 0 }, 0);
    putCachedPlace(s, 'b', { placeId: 'b', lat: 0, lng: 0 }, MAX_AGE_MS + 5);
    expect(s.getItem('hm.places.v1')).not.toContain('"a"');
  });
  it('survives junk in storage', () => {
    const s = mem();
    s.setItem('hm.places.v1', '{oops');
    expect(getCachedPlace(s, 'x')).toBeNull();
  });
});

describe('travel', () => {
  it('formats minutes', () => {
    expect(minutesLabel(17 * 60000)).toBe('17 min');
    expect(minutesLabel(65 * 60000)).toBe('1 hr 5 min');
    expect(minutesLabel(120 * 60000)).toBe('2 hr');
    expect(minutesLabel(null)).toBe('');
  });
  it('walks short hops', () => {
    const a = { lat: 35.7148, lng: 139.7967 }; // Senso-ji
    const b = { lat: 35.7101, lng: 139.8107 }; // Skytree
    expect(metersBetween(a, b)).toBeGreaterThan(1000);
    expect(preferredMode(800)).toBe('WALKING');
    expect(preferredMode(3000)).toBe('TRANSIT');
  });
});
