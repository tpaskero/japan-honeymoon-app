'use client';
import { useState } from 'react';
import { alternativesNear, locate, type Alternative } from '@/lib/maps/google';
import { distanceLabel } from '@/lib/maps/arc';
import { KIND_INFO, type Kind } from '@/lib/plan/kinds';
import s from './StopList.module.css';

/** "Swap for something nearby": popular places of the same kind within a short walk, one tap to swap. */
export function SwapList({ query, city, kind, onSwap, pending }: { query: string; city: string; kind: Kind; onSwap: (a: Alternative) => void; pending: boolean }) {
  const [list, setList] = useState<Alternative[] | null | 'loading'>(null);
  const load = async () => {
    setList('loading');
    const at = await locate(query, city);
    setList(at ? await alternativesNear(at, KIND_INFO[kind].placeTypes) : []);
  };
  if (list === null)
    return <button type="button" className={s.swapOpen} onClick={load}>⇄ Swap for {KIND_INFO[kind].label.toLowerCase()} nearby</button>;
  return (
    <div className={s.group}>
      <p className={s.swapHead}>{list === 'loading' ? 'Finding places nearby…' : list.length ? `${KIND_INFO[kind].label} within a short walk` : 'Nothing close by with good reviews.'}</p>
      {Array.isArray(list) && list.map((a) => (
        <div key={a.placeId} className={s.swapRow}>
          <span className={s.swapText}>
            <b>{a.name}</b>
            <small>{[a.type, a.rating != null ? `★ ${a.rating.toFixed(1)} (${(a.ratings ?? 0).toLocaleString()})` : null, `${distanceLabel(a.meters)} away`].filter(Boolean).join(' · ')}</small>
          </span>
          <button type="button" className={s.swapBtn} disabled={pending} onClick={() => onSwap(a)}>Swap</button>
        </div>
      ))}
      {Array.isArray(list) && <p className={s.swapFoot}>Info from Google Maps</p>}
    </div>
  );
}
