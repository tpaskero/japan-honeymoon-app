'use client';
import { playDay } from '@/lib/maps/focus';
import { hasGoogleMaps } from '@/lib/maps/config';
import s from './StopList.module.css';

/** Flies the 3D map from stop to stop along the day's route. */
export function PlayDay() {
  if (!hasGoogleMaps) return null;
  return (
    <button type="button" className={s.play} onClick={playDay} aria-label="Play the day on the map">
      <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4v16l13-8z" fill="currentColor" /></svg>Play the day
    </button>
  );
}
