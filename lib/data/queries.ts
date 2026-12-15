import 'server-only';
import { createServerClient } from '@/lib/supabase/server';
import type { DayRow, StopRow, BookingRow, QuestRow } from './types';

type Client = Awaited<ReturnType<typeof createServerClient>>;
export type Day = DayRow & { id: string; sleep: string | null; notes: string | null };
export type Stop = StopRow & { id: string; label: string | null; map_query: string | null; done_at: string | null; kind: string | null };

async function client(c?: Client) {
  return c ?? (await createServerClient());
}

export async function getDays(c?: Client): Promise<Day[]> {
  const { data, error } = await (await client(c)).from('days').select('*').order('date');
  if (error) throw error;
  return (data ?? []) as Day[];
}

export async function getDay(date: string, c?: Client): Promise<{ day: Day; stops: Stop[] } | null> {
  const db = await client(c);
  const { data: day, error } = await db.from('days').select('*').eq('date', date).maybeSingle();
  if (error) throw error;
  if (!day) return null;
  const { data: stops, error: e2 } = await db.from('stops').select('*').eq('day_id', day.id).order('position');
  if (e2) throw e2;
  return { day: day as Day, stops: ((stops ?? []) as Stop[]).toSorted((a, b) => a.position - b.position) };
}

export async function getBookings(c?: Client): Promise<(BookingRow & { id: string })[]> {
  const { data, error } = await (await client(c)).from('bookings').select('*').order('opens_on');
  if (error) throw error;
  return (data ?? []) as (BookingRow & { id: string })[];
}

export async function getQuests(c?: Client): Promise<(QuestRow & { id: string })[]> {
  const { data, error } = await (await client(c)).from('quests').select('*').order('title');
  if (error) throw error;
  return (data ?? []) as (QuestRow & { id: string })[];
}

export type Place = {
  id: string; name: string; category: string; city: string | null; area: string | null; score: number | null; star: boolean;
  ratings: string | null; hours: string | null; notes: string | null; map_query: string | null; hearts: string[];
};

/** Every saved place, with the members who hearted it (by user id). */
export async function getPlaces(c?: Client): Promise<Place[]> {
  const db = await client(c);
  const [{ data, error }, { data: hearts, error: e2 }] = await Promise.all([
    db.from('places').select('id, name, category, city, area, score, star, ratings, hours, notes, map_query').order('score', { ascending: false, nullsFirst: false }),
    db.from('hearts').select('place_id, user_id'),
  ]);
  if (error) throw error;
  if (e2) throw e2;
  const by = new Map<string, string[]>();
  for (const h of hearts ?? []) by.set(h.place_id, [...(by.get(h.place_id) ?? []), h.user_id]);
  return (data ?? []).map((p) => ({ ...p, score: p.score == null ? null : Number(p.score), hearts: by.get(p.id) ?? [] })) as Place[];
}

export async function getMembers(c?: Client): Promise<{ user_id: string; name: string }[]> {
  const { data, error } = await (await client(c)).from('members').select('user_id, name').order('name');
  if (error) throw error;
  return data ?? [];
}

/** Map queries of one day's stops (for "near this day"). */
export async function getDayQueries(date: string, c?: Client): Promise<string[]> {
  const d = await getDay(date, c);
  return (d?.stops ?? []).map((s) => s.map_query).filter((q): q is string => Boolean(q));
}
