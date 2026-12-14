'use client';
import { useEffect, useRef, useState } from 'react';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { AREAS, ATTRIBUTION, mapStyle, type Area } from './mapStyle';
import s from './TripMap.module.css';

export default function TripMap({ area = 'asakusa' }: { area?: Area }) {
  const box = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!box.current) return;
    const dark = matchMedia('(prefers-color-scheme: dark)');
    const a = AREAS[area];
    let map: maplibregl.Map;
    try {
      map = new maplibregl.Map({
        container: box.current,
        style: mapStyle(area, dark.matches),
        center: a.center, zoom: a.zoom, pitch: a.pitch, bearing: a.bearing,
        maxPitch: 75, maxBounds: a.bounds, attributionControl: false,
      });
    } catch {
      setFailed(true);
      return;
    }
    map.addControl(new maplibregl.AttributionControl({ compact: true, customAttribution: ATTRIBUTION }), 'top-right');
    const onTheme = () => map.setStyle(mapStyle(area, dark.matches));
    dark.addEventListener('change', onTheme);
    return () => {
      dark.removeEventListener('change', onTheme);
      map.remove();
    };
  }, [area]);

  return failed ? <div className={s.fallback} /> : <div ref={box} className={s.map} data-testid="trip-map" />;
}
