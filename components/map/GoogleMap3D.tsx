'use client';
import { useEffect, useRef, useState } from 'react';
import { lib, locate, travel, type Located, type Leg } from '@/lib/maps/google';
import { cityCenter } from '@/lib/maps/cities';
import { arcPath, slicePath, midpoint, distanceLabel } from '@/lib/maps/arc';
import { minutesLabel, metersBetween } from '@/lib/maps/travel';
import { selectStop, useFocus, usePlays } from '@/lib/maps/focus';
import { KIND_INFO, type Kind } from '@/lib/plan/kinds';
import s from './TripMap.module.css';

const CAMERA = { range: 1800, tilt: 62, heading: 20 };
const VER = '#c8361d';
// Route colours: a brighter vermilion and blue than the paper UI, so the lines stand out on the photo map.
const ROUTE_WALK = '#ff4a26';
const ROUTE_TRAIN = '#3d7bff';
const reduced = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

type P = { lat: number; lng: number; altitude?: number };

/** Draw a line growing from start to end, in a few steps (each step keeps at least two points). */
async function grow(line: google.maps.maps3d.Polyline3DElement, path: P[], ms: number, alive: () => boolean) {
  if (reduced() || ms <= 0 || path.length < 2) {
    line.path = path;
    return;
  }
  const steps = 14;
  for (let i = 1; i <= steps; i++) {
    if (!alive()) return;
    const ease = 1 - (1 - i / steps) ** 3;
    const part = slicePath(path, ease);
    line.path = part.length >= 2 ? part : path.slice(0, 2);
    await wait(ms / steps);
  }
  line.path = path;
}

const warn = (what: string, e: unknown) => console.warn(`[map] ${what}`, e);

function legLabel(leg: Leg | null, meters: number) {
  if (!leg) return meters < 1200 ? `Walk · ${distanceLabel(meters)}` : `Train · ${distanceLabel(meters)}`;
  const time = leg.text ?? minutesLabel(leg.ms);
  const dist = distanceLabel(leg.meters);
  return leg.mode === 'WALKING' ? `Walk ${time} · ${dist}` : time ? `Train ${time} · ${dist}` : `Train · ${dist}`;
}

/** Google's photorealistic 3D map of the open day: numbered pins, animated route lines with time and distance, and "Play the day". */
export default function GoogleMap3D({ onFail }: { onFail: () => void }) {
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<google.maps.maps3d.Map3DElement | null>(null);
  const layer = useRef<HTMLElement[]>([]);
  const found = useRef<{ id: string; at: Located }[]>([]);
  const [ready, setReady] = useState(false);
  const focus = useFocus();
  const plays = usePlays();

  useEffect(() => {
    let dead = false;
    // Google calls this when the key is wrong or not allowed on this site.
    (window as unknown as { gm_authFailure?: () => void }).gm_authFailure = () => !dead && onFail();
    (async () => {
      try {
        const { Map3DElement } = await lib('maps3d');
        if (dead || !box.current) return;
        const c = cityCenter('Tokyo');
        const m = new Map3DElement({ center: { ...c, altitude: 0 }, ...CAMERA, mode: 'HYBRID', defaultUIHidden: true });
        m.style.position = 'absolute';
        m.style.inset = '0';
        box.current.append(m);
        map.current = m;
        setReady(true);
      } catch {
        if (!dead) onFail();
      }
    })();
    return () => {
      dead = true;
      map.current?.remove();
      map.current = null;
    };
  }, [onFail]);

  // Pins and route lines for the open day.
  const stopsKey = focus ? `${focus.mode ?? 'day'}|${focus.city}|${focus.stops.map((x) => `${x.id}:${x.query}:${x.done}:${x.kind}`).join(',')}` : '';
  useEffect(() => {
    const m = map.current;
    if (!ready || !m || !focus) return;
    let dead = false;
    const alive = () => !dead;
    (async () => {
      const { Marker3DInteractiveElement, Marker3DElement, Polyline3DElement } = await lib('maps3d');
      let PinElement: typeof google.maps.marker.PinElement | null = null;
      try {
        ({ PinElement } = await lib('marker'));
      } catch (e) {
        warn('pin colours unavailable', e);
      }
      const places = focus.mode === 'places';
      const spots = await Promise.all(focus.stops.map(async (st) => ({ st, at: st.query ? await locate(st.query, focus.city) : null })));
      if (dead) return;
      layer.current.forEach((p) => p.remove());
      layer.current = [];
      found.current = [];
      spots.forEach(({ st, at }, i) => {
        if (!at) return;
        found.current.push({ id: st.id, at });
        try {
          const pin = new Marker3DInteractiveElement({
            position: { lat: at.lat, lng: at.lng, altitude: 0 },
            altitudeMode: 'CLAMP_TO_GROUND',
            label: places ? st.title.slice(0, 28) : `${i + 1} · ${(st.query || st.title).slice(0, 26)}`,
            title: st.title,
            collisionBehavior: 'OPTIONAL_AND_HIDES_LOWER_PRIORITY',
            collisionPriority: st.done ? 0 : 10,
          });
          // Pin coloured by kind (food, shopping...), with the stop's number on it.
          const k = st.kind ? KIND_INFO[st.kind as Kind] : null;
          if (PinElement) {
            try {
              pin.append(new PinElement({ background: st.done ? VER : k?.color ?? '#16213a', borderColor: '#fff8ef', glyphText: places ? k?.glyph ?? '•' : String(i + 1), glyphColor: '#fff8ef', scale: 1.1 }));
            } catch (e) {
              warn('pin colour', e);
            }
          }
          pin.addEventListener('gmp-click', () => selectStop(st.id, 'map'));
          m.append(pin);
          layer.current.push(pin);
        } catch (e) {
          warn('pin', e);
        }
      });
      const pts = found.current.map((f) => f.at);
      const c = pts.length
        ? { lat: pts.reduce((a, p) => a + p.lat, 0) / pts.length, lng: pts.reduce((a, p) => a + p.lng, 0) / pts.length }
        : cityCenter(focus.city);
      const spread = pts.length > 1 ? Math.max(...pts.map((p) => Math.hypot(p.lat - c.lat, (p.lng - c.lng) * 0.82))) * 111000 : 0;
      m.flyCameraTo({ endCamera: { center: { ...c, altitude: 0 }, ...CAMERA, range: Math.min(12000, Math.max(1500, spread * 2.8)) }, durationMillis: reduced() ? 0 : 1800 });

      if (places) return;
      // Route lines. Each one is drawn straight away as an arc between the two pins, so a line
      // shows even if Google has no route; walks are then redrawn along the streets.
      const legs: { a: Located; b: Located; line: google.maps.maps3d.Polyline3DElement; path: P[] }[] = [];
      for (let i = 1; i < found.current.length; i++) {
        const a = found.current[i - 1].at;
        const b = found.current[i].at;
        if (a.placeId === b.placeId) continue;
        try {
          const path = arcPath(a, b);
          const walkish = metersBetween(a, b) < 1200;
          const line = new Polyline3DElement({
            altitudeMode: 'RELATIVE_TO_GROUND',
            strokeColor: walkish ? ROUTE_WALK : ROUTE_TRAIN,
            strokeWidth: 14,
            outerColor: '#ffffff',
            outerWidth: 0.45,
            drawsOccludedSegments: true,
            path: path.slice(0, 2),
          });
          m.append(line);
          layer.current.push(line);
          legs.push({ a, b, line, path });
        } catch (e) {
          warn('line', e);
        }
      }
      for (const leg of legs) {
        if (dead) return;
        await grow(leg.line, leg.path, 700, alive);
      }
      for (const { a, b, line, path } of legs) {
        if (dead) return;
        let got: Leg | null = null;
        try {
          got = await travel(a, b);
        } catch (e) {
          warn('travel', e);
        }
        if (dead) return;
        let shown = path;
        if (got?.mode === 'WALKING' && got.path && got.path.length >= 2) {
          shown = got.path.map((p) => ({ lat: p.lat, lng: p.lng, altitude: 8 }));
          try {
            line.strokeColor = ROUTE_WALK;
            await grow(line, shown, 700, alive);
          } catch (e) {
            warn('walk path', e);
            shown = path;
          }
        }
        try {
          const mid = midpoint(shown);
          const tag = new Marker3DElement({ position: { lat: mid.lat, lng: mid.lng, altitude: (mid.altitude ?? 0) + 4 }, altitudeMode: 'RELATIVE_TO_GROUND', label: legLabel(got, metersBetween(a, b)), sizePreserved: true, zIndex: 1 });
          m.append(tag);
          layer.current.push(tag);
        } catch (e) {
          warn('label', e);
        }
      }
    })().catch((e) => warn('drawing the day', e));
    return () => {
      dead = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, stopsKey]);

  // Fly to a picked stop.
  const selected = focus?.selected ?? null;
  useEffect(() => {
    const m = map.current;
    const at = found.current.find((f) => f.id === selected)?.at;
    if (!m || !at) return;
    m.flyCameraTo({ endCamera: { center: { lat: at.lat, lng: at.lng, altitude: 0 }, range: 700, tilt: 65, heading: 20 }, durationMillis: reduced() ? 0 : 1400 });
  }, [selected]);

  // Play the day: fly from stop to stop, turning a little each time.
  useEffect(() => {
    const m = map.current;
    if (!plays || !m || found.current.length === 0) return;
    let dead = false;
    (async () => {
      const stops = [...found.current];
      for (let i = 0; i < stops.length && !dead; i++) {
        const { id, at } = stops[i];
        selectStop(id, 'map');
        m.flyCameraTo({ endCamera: { center: { lat: at.lat, lng: at.lng, altitude: 0 }, range: 650, tilt: 67, heading: 20 + i * 35 }, durationMillis: reduced() ? 0 : 2600 });
        await wait(reduced() ? 1200 : 3600);
      }
    })();
    return () => {
      dead = true;
      m.stopCameraAnimation?.();
    };
  }, [plays]);

  return <div ref={box} className={s.map} data-testid="google-map" />;
}
