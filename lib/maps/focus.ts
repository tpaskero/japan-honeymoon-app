'use client';
import { useSyncExternalStore } from 'react';

/** What the map should show: the open day's city and stops, and which stop is picked. Shared between the plan and the map behind it. */
export type FocusStop = { id: string; title: string; query: string; done: boolean };
export type Focus = { city: string; stops: FocusStop[]; selected: string | null };

let current: Focus | null = null;
const subs = new Set<() => void>();
const emit = () => subs.forEach((f) => f());

export function setFocus(next: Omit<Focus, 'selected'> & { selected?: string | null }) {
  const keep = current && current.city === next.city && next.stops.some((s) => s.id === current?.selected) ? current.selected : null;
  current = { ...next, selected: next.selected === undefined ? keep : next.selected };
  emit();
}

export function selectStop(id: string | null) {
  if (!current || current.selected === id) return;
  current = { ...current, selected: id };
  emit();
}

const subscribe = (f: () => void) => {
  subs.add(f);
  return () => void subs.delete(f);
};

export const useFocus = () => useSyncExternalStore(subscribe, () => current, () => null);
