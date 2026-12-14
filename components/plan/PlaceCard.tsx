'use client';
import { useEffect, useState } from 'react';
import { locate, placeInfo, type PlaceInfo } from '@/lib/maps/google';
import { placeUrl } from '@/lib/maps/links';
import s from './DayBoard.module.css';

/** Live Google info for a stop: open now, today's hours, rating and a photo. Fetched fresh each time. */
export function PlaceCard({ query, city }: { query: string; city: string }) {
  const [info, setInfo] = useState<PlaceInfo | null | 'loading'>('loading');
  useEffect(() => {
    let dead = false;
    (async () => {
      const at = await locate(query, city);
      const got = at ? await placeInfo(at.placeId) : null;
      if (!dead) setInfo(got);
    })();
    return () => {
      dead = true;
    };
  }, [query, city]);

  if (info === 'loading') return <div className={s.place} aria-busy="true"><span className={s.placeMuted}>Checking Google Maps…</span></div>;
  if (!info) return <div className={s.place}><a href={placeUrl(query)} target="_blank" rel="noreferrer">Open “{query}” in Google Maps ↗</a></div>;
  return (
    <div className={s.place}>
      {info.photo && (
        <figure className={s.placePhoto}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={info.photo.url} alt={info.name} loading="lazy" />
          {info.photo.by && (
            <figcaption>Photo: {info.photo.byUrl ? <a href={info.photo.byUrl} target="_blank" rel="noreferrer">{info.photo.by}</a> : info.photo.by}</figcaption>
          )}
        </figure>
      )}
      <div className={s.placeText}>
        <strong>{info.name}</strong>
        <span className={s.placeRow}>
          {info.openNow != null && <span className={info.openNow ? s.open : s.closed}>{info.openNow ? 'Open now' : 'Closed now'}</span>}
          {info.rating != null && <span>★ {info.rating.toFixed(1)}{info.ratings ? ` (${info.ratings.toLocaleString()})` : ''}</span>}
        </span>
        {info.hoursToday && <span className={s.placeMuted}>Today in Japan: {info.hoursToday.replace(/^[A-Za-z]+:\s*/, '')}</span>}
        <a href={info.mapsUrl ?? placeUrl(query)} target="_blank" rel="noreferrer">Open in Google Maps ↗</a>
        <span className={s.placeMuted}>Info from Google Maps</span>
      </div>
    </div>
  );
}
