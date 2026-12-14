'use client';
import { useEffect, useRef, useState } from 'react';
import { lib, locate, travel, type Located, type Leg } from '@/lib/maps/google';
import { cityCenter } from '@/lib/maps/cities';
import { arcPath, slicePath, midpoint, distanceLabel } from '@/lib/maps/arc';
import { minutesLabel } from '@/lib/maps/travel';
import { selectStop, useFocus, usePlays } from '@/lib/maps/focus';
import { KIND_INFO, type Kind } from '@/lib/plan/kinds';
import s from './TripMap.module.css';

const CAMERA = { range: 1800, tilt: 62, heading: 20 };
const VER = '#c8361d';
const INDIGO = '#1f3b66';
const reduced = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Draw a line growing from start to end. */
function grow(line: google.maps.maps3d.Polyline3DElement, path: { lat: number; lng: number; altitude?: number }[], ms: number, alive: () => boolean) {
  if (reduced() || ms <= 0) {
    line.path = path;
    return Promise.resolve();
  }
  return new Promise<void>((done) => {
    const t0 = performance.now();
    const step = (now: number) => {
      if (!alive()) return done();
      const t = Math.min(1, (now - t0) / ms);
      const ease = 1 - (1 - t) ** 3;
      line.path = slicePath(path, ease);
      if (t < 1) requestAnimationFrame(step);
      else done();
    };
    requestAnimationFrame(step);
  });
}

function legLabel(leg: Leg) {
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
  const stopsKey = focus ? `${focus.city}|${focus.stops.map((x) => `${x.id}:${x.query}:${x.done}:${x.kind}`).join(',')}` : '';
  useEffect(() => {
    const m = map.current;
    if (!ready || !m || !focus) return;
    let dead = false;
    const alive = () => !dead;
    (async () => {
      const { Marker3DInteractiveElement, Marker3DElement, Polyline3DElement } = await lib('maps3d');
      const { PinElement } = await lib('marker');
      const spots = await Promise.all(focus.stops.map(async (st) => ({ st, at: st.query ? await locate(st.query, focus.city) : null })));
      if (dead) return;
      layer.current.forEach((p) => p.remove());
      layer.current = [];
      found.current = [];
      spots.forEach(({ st, at }, i) => {
        if (!at) return;
        found.current.push({ id: st.id, at });
        const pin = new Marker3DInteractiveElement({
          position: { lat: at.lat, lng: at.lng, altitude: 0 },
          altitudeMode: 'CLAMP_TO_GROUND',
          label: `${i + 1} · ${(st.query || st.title).slice(0, 26)}`,
          title: st.title,
          collisionBehavior: 'OPTIONAL_AND_HIDES_LOWER_PRIORITY',
          collisionPriority: st.done ? 0 : 10,
        });
        // Pin coloured by kind (food, shopping...), with the stop's number on it.
        const k = st.kind ? KIND_INFO[st.kind as Kind] : null;
        try {
          pin.append(new PinElement({ background: st.done ? '#c8361d' : k?.color ?? '#16213a', borderColor: '#fff8ef', glyphText: String(i + 1), glyphColor: '#fff8ef', scale: 1.1 }));
        } catch {
          /* default pin */
        }
        pin.addEventListener('gmp-click', () => selectStop(st.id, 'map'));
        m.append(pin);
        layer.current.push(pin);
      });
      const pts = found.current.map((f) => f.at);
      const c = pts.length
        ? { lat: pts.reduce((a, p) => a + p.lat, 0) / pts.length, lng: pts.reduce((a, p) => a + p.lng, 0) / pts.length }
        : cityCenter(focus.city);
      const spread = pts.length > 1 ? Math.max(...pts.map((p) => Math.hypot(p.lat - c.lat, (p.lng - c.lng) * 0.82))) * 111000 : 0;
      m.flyCameraTo({ endCamera: { center: { ...c, altitude: 0 }, ...CAMERA, range: Math.min(12000, Math.max(1500, spread * 2.8)) }, durationMillis: reduced() ? 0 : 1800 });

      // Route lines, drawn one after another.
      for (let i = 1; i < found.current.length; i++) {
        if (dead) return;
        const a = found.current[i - 1].at;
        const b = found.current[i].at;
        if (a.placeId === b.placeId) continue;
        const leg = await travel(a, b);
        if (dead || !leg) continue;
        const walking = leg.mode === 'WALKING' && leg.path?.length;
        const path = walking ? leg.path!.map((p) => ({ ...p, altitude: 2 })) : arcPath(a, b);
        const line = new Polyline3DElement({
          altitudeMode: walking ? 'RELATIVE_TO_GROUND' : 'RELATIVE_TO_GROUND',
          strokeColor: walking ? VER : INDIGO,
          strokeWidth: walking ? 7 : 5,
          outerColor: '#fff8ef',
          outerWidth: 0.35,
          drawsOccludedSegments: true,
          path: [path[0]],
        });
        m.append(line);
        layer.current.push(line);
        await grow(line, path, 900, alive);
        if (dead) return;
        const mid = midpoint(path);
        const tag = new Marker3DElement({ position: { lat: mid.lat, lng: mid.lng, altitude: (mid as { altitude?: number }).altitude ?? 0 }, altitudeMode: 'RELATIVE_TO_GROUND', label: legLabel(leg), sizePreserved: true, zIndex: 1 });
        m.append(tag);
        layer.current.push(tag);
      }
    })();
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
