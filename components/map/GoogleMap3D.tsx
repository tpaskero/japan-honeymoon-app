'use client';
import { useEffect, useRef, useState } from 'react';
import { lib, locate, type Located } from '@/lib/maps/google';
import { cityCenter } from '@/lib/maps/cities';
import { selectStop, useFocus } from '@/lib/maps/focus';
import s from './TripMap.module.css';

const CAMERA = { range: 1800, tilt: 62, heading: 20 };

/** Google's photorealistic 3D map of the open day's city, with a numbered pin for each stop. */
export default function GoogleMap3D({ onFail }: { onFail: () => void }) {
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<google.maps.maps3d.Map3DElement | null>(null);
  const pins = useRef<HTMLElement[]>([]);
  const found = useRef(new Map<string, Located>());
  const [ready, setReady] = useState(false);
  const focus = useFocus();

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

  // Pins for the open day.
  const stopsKey = focus ? `${focus.city}|${focus.stops.map((x) => `${x.id}:${x.query}:${x.done}`).join(',')}` : '';
  useEffect(() => {
    const m = map.current;
    if (!ready || !m || !focus) return;
    let dead = false;
    (async () => {
      const { Marker3DInteractiveElement } = await lib('maps3d');
      const spots = await Promise.all(focus.stops.map(async (st) => ({ st, at: st.query ? await locate(st.query, focus.city) : null })));
      if (dead) return;
      pins.current.forEach((p) => p.remove());
      pins.current = [];
      found.current.clear();
      spots.forEach(({ st, at }, i) => {
        if (!at) return;
        found.current.set(st.id, at);
        const pin = new Marker3DInteractiveElement({
          position: { lat: at.lat, lng: at.lng, altitude: 0 },
          altitudeMode: 'CLAMP_TO_GROUND',
          label: `${i + 1} · ${(st.query || st.title).slice(0, 26)}`,
          title: st.title,
          collisionBehavior: 'OPTIONAL_AND_HIDES_LOWER_PRIORITY',
          collisionPriority: st.done ? 0 : 10,
        });
        pin.addEventListener('gmp-click', () => selectStop(st.id));
        m.append(pin);
        pins.current.push(pin);
      });
      const pts = [...found.current.values()];
      const c = pts.length
        ? { lat: pts.reduce((a, p) => a + p.lat, 0) / pts.length, lng: pts.reduce((a, p) => a + p.lng, 0) / pts.length }
        : cityCenter(focus.city);
      const spread = pts.length > 1 ? Math.max(...pts.map((p) => Math.hypot(p.lat - c.lat, (p.lng - c.lng) * 0.82))) * 111000 : 0;
      m.flyCameraTo({ endCamera: { center: { ...c, altitude: 0 }, ...CAMERA, range: Math.min(9000, Math.max(1500, spread * 2.6)) }, durationMillis: 1800 });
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
    const at = selected ? found.current.get(selected) : null;
    if (!m || !at) return;
    m.flyCameraTo({ endCamera: { center: { lat: at.lat, lng: at.lng, altitude: 0 }, range: 700, tilt: 65, heading: 20 }, durationMillis: 1400 });
  }, [selected]);

  return <div ref={box} className={s.map} data-testid="google-map" />;
}
