/** Geometry for drawing routes on the 3D map. Pure, so it can be tested. */
export type LL = { lat: number; lng: number };
export type LLA = LL & { altitude: number };

import { metersBetween } from './travel';

/** A raised arc between two points (for train hops we have no street path for). Altitude is meters above ground. */
export function arcPath(a: LL, b: LL, steps = 40): LLA[] {
  const d = metersBetween(a, b);
  const peak = Math.min(900, Math.max(120, d * 0.15));
  return Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps;
    return { lat: a.lat + (b.lat - a.lat) * t, lng: a.lng + (b.lng - a.lng) * t, altitude: 4 * peak * t * (1 - t) + 3 };
  });
}

/** The first `t` (0..1) of a path by length, ending exactly at the cut point, for the drawing animation. */
export function slicePath<T extends LL>(path: T[], t: number): T[] {
  if (path.length < 2 || t >= 1) return path;
  if (t <= 0) return path.slice(0, 1);
  const seg = path.slice(1).map((p, i) => metersBetween(path[i], p));
  const total = seg.reduce((x, y) => x + y, 0);
  let left = total * t;
  const out: T[] = [path[0]];
  for (let i = 0; i < seg.length; i++) {
    if (left >= seg[i]) {
      out.push(path[i + 1]);
      left -= seg[i];
      continue;
    }
    const f = seg[i] ? left / seg[i] : 0;
    const a = path[i];
    const b = path[i + 1];
    const mid = { ...b, lat: a.lat + (b.lat - a.lat) * f, lng: a.lng + (b.lng - a.lng) * f } as T;
    if ('altitude' in a && 'altitude' in b) (mid as unknown as LLA).altitude = (a as unknown as LLA).altitude + ((b as unknown as LLA).altitude - (a as unknown as LLA).altitude) * f;
    out.push(mid);
    break;
  }
  return out;
}

/** The point halfway along a path, where its time label sits. */
export function midpoint<T extends LL>(path: T[]): T {
  const half = slicePath(path, 0.5);
  return half[half.length - 1];
}

/** "0.9 km" / "350 m". */
export const distanceLabel = (m: number | null | undefined) => (m == null ? '' : m < 1000 ? `${Math.round(m / 10) * 10} m` : `${(m / 1000).toFixed(m < 10000 ? 1 : 0)} km`);
