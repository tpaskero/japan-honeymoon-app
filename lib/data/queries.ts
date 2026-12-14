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
