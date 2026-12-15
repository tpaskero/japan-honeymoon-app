'use client';
import { useSyncExternalStore } from 'react';

/** What the map should show: the open day's city and stops, and which stop is picked. Shared between the plan and the map behind it. */
export type FocusStop = { id: string; title: string; query: string; done: boolean; kind?: string | null };
/** mode 'day' draws numbered pins and route lines; 'places' (Explore) draws kind pins only. */
export type Focus = { city: string; stops: FocusStop[]; selected: string | null; selectedBy?: 'map' | 'list'; mode?: 'day' | 'places' };

let current: Focus | null = null;
const subs = new Set<() => void>();
const emit = () => subs.forEach((f) => f());

export function setFocus(next: Omit<Focus, 'selected'> & { selected?: string | null }) {
  const keep = current && current.city === next.city && next.stops.some((s) => s.id === current?.selected) ? current.selected : null;
  current = { ...next, selected: next.selected === undefined ? keep : next.selected };
  emit();
}

export function selectStop(id: string | null, by: 'map' | 'list' = 'list') {
  if (!current || (current.selected === id && current.selectedBy === by)) return;
  current = { ...current, selected: id, selectedBy: by };
  emit();
}

const subscribe = (f: () => void) => {
  subs.add(f);
  return () => void subs.delete(f);
};

export const useFocus = () => useSyncExternalStore(subscribe, () => current, () => null);

/** "Play the day": the map flies stop to stop along the route. */
let plays = 0;
const playSubs = new Set<() => void>();
export function playDay() {
  plays++;
  playSubs.forEach((f) => f());
}
export const usePlays = () =>
  useSyncExternalStore((f) => (playSubs.add(f), () => void playSubs.delete(f)), () => plays, () => 0);
