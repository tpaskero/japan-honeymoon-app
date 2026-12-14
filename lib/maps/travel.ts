/** "1 hr 5 min" style label from milliseconds. */
export function minutesLabel(ms: number | null | undefined): string {
  if (ms == null || !Number.isFinite(ms)) return '';
  const m = Math.max(1, Math.round(ms / 60000));
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60);
  const r = m % 60;
  return r ? `${h} hr ${r} min` : `${h} hr`;
}

/** Straight-line distance in meters. */
export function metersBetween(a: { lat: number; lng: number }, b: { lat: number; lng: number }): number {
  const R = 6371000;
  const rad = (d: number) => (d * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat);
  const dLng = rad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

/** Walk when it's close (under 1.2 km), otherwise try trains. */
export const preferredMode = (meters: number): 'WALKING' | 'TRANSIT' => (meters < 1200 ? 'WALKING' : 'TRANSIT');
