'use client';
import dynamic from 'next/dynamic';
import { useCallback, useState } from 'react';
import { hasGoogleMaps } from '@/lib/maps/config';

const TripMap = dynamic(() => import('./TripMap'), { ssr: false });
const GoogleMap3D = dynamic(() => import('./GoogleMap3D'), { ssr: false });

/** Google's 3D map when a key is set; otherwise (or if Google fails to load) the built-in Asakusa map. */
export function MapBackground() {
  const [failed, setFailed] = useState(false);
  const onFail = useCallback(() => setFailed(true), []);
  return hasGoogleMaps && !failed ? <GoogleMap3D onFail={onFail} /> : <TripMap area="asakusa" />;
}
