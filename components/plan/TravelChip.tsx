'use client';
import { useEffect, useState } from 'react';
import { locate, travel, type Leg } from '@/lib/maps/google';
import { directionsUrl } from '@/lib/maps/links';
import { minutesLabel } from '@/lib/maps/travel';
import { distanceLabel } from '@/lib/maps/arc';
import { Icon } from '@/components/print/Icon';
import s from './travel.module.css';

/** The hop between two stops: how long it takes and which lines, tapping opens Google Maps directions. */
export function TravelChip({ from, to, city, live }: { from: string; to: string; city: string; live: boolean }) {
  const [leg, setLeg] = useState<Leg | null>(null);
  useEffect(() => {
    if (!live) return;
    let dead = false;
    (async () => {
      const [a, b] = await Promise.all([locate(from, city), locate(to, city)]);
      if (!a || !b || a.placeId === b.placeId) return;
      const got = await travel(a, b);
      if (!dead) setLeg(got);
    })();
    return () => {
      dead = true;
    };
  }, [from, to, city, live]);

  if (!live) return null;
  const mode = leg?.mode === 'WALKING' ? 'walking' : 'transit';
  const time = leg ? leg.text ?? minutesLabel(leg.ms) : '';
  const dist = leg ? distanceLabel(leg.meters) : '';
  const label = leg && !time ? `Train · ${dist} · route in Google Maps` : leg ? `${leg.lines.length ? `${leg.lines.slice(0, 3).join(' → ')} · ` : leg.mode === 'WALKING' ? 'Walk ' : ''}${time} · ${dist}` : 'Directions';
  return (
    <a className={s.travel} href={directionsUrl(to, { from, mode })} target="_blank" rel="noreferrer" aria-label={`${label}, from ${from} to ${to}. Opens Google Maps`}>
      <Icon name={leg?.mode === 'WALKING' ? 'walk' : 'train'} size={14} />{label}
    </a>
  );
}
