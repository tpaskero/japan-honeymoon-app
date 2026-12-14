'use client';
import dynamic from 'next/dynamic';

const TripMap = dynamic(() => import('./TripMap'), { ssr: false });

export function MapBackground() {
  return <TripMap area="asakusa" />;
}
