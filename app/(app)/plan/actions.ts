'use server';
import { createServerClient } from '@/lib/supabase/server';
import { parseStopInput, moveInOrder, insertIndex, type StopInput } from '@/lib/plan/stopInput';

type Result = { ok: true } | { ok: false; error: string };
const UUID = /^[0-9a-f-]{36}$/i;

async function db() {
  const c = await createServerClient();
  const { data } = await c.auth.getClaims();
  if (!data?.claims) throw new Error('Signed out');
  return c;
}

async function dayStops(c: Awaited<ReturnType<typeof db>>, dayId: string) {
  const { data, error } = await c.from('stops').select('id, start_time, position').eq('day_id', dayId).order('position');
  if (error) throw error;
  return data as { id: string; start_time: string | null; position: number }[];
}

async function renumber(c: Awaited<ReturnType<typeof db>>, ids: string[]) {
  await Promise.all(ids.map((id, position) => c.from('stops').update({ position }).eq('id', id)));
}

export async function saveStop(id: string | null, dayId: string, input: StopInput): Promise<Result> {
  if (!UUID.test(dayId) || (id && !UUID.test(id))) return { ok: false, error: 'Something went wrong. Reload and try again.' };
  const parsed = parseStopInput({ title: String(input.title ?? ''), time: String(input.time ?? ''), notes: String(input.notes ?? '') });
  if (!parsed.ok) return parsed;
  const c = await db();
  if (id) {
    const { error } = await c.from('stops').update({ ...parsed.fields, user_edited: true }).eq('id', id);
    return error ? { ok: false, error: 'Couldn’t save. Check your connection.' } : { ok: true };
  }
  const stops = await dayStops(c, dayId);
  const at = insertIndex(stops, parsed.fields.start_time);
  const { data, error } = await c.from('stops').insert({ ...parsed.fields, day_id: dayId, position: at, user_edited: true }).select('id').single();
  if (error) return { ok: false, error: 'Couldn’t add it. Check your connection.' };
  const ids = stops.map((s) => s.id);
  ids.splice(at, 0, data.id);
  await renumber(c, ids);
  return { ok: true };
}

export async function deleteStop(id: string): Promise<Result> {
  if (!UUID.test(id)) return { ok: false, error: 'Something went wrong.' };
  const c = await db();
  const { error } = await c.from('stops').delete().eq('id', id);
  return error ? { ok: false, error: 'Couldn’t delete. Check your connection.' } : { ok: true };
}

export async function moveStop(id: string, dayId: string, dir: -1 | 1): Promise<Result> {
  if (!UUID.test(id) || !UUID.test(dayId) || (dir !== -1 && dir !== 1)) return { ok: false, error: 'Something went wrong.' };
  const c = await db();
  const ids = (await dayStops(c, dayId)).map((s) => s.id);
  await renumber(c, moveInOrder(ids, id, dir));
  return { ok: true };
}

export async function setStopDone(id: string, done: boolean): Promise<Result> {
  if (!UUID.test(id)) return { ok: false, error: 'Something went wrong.' };
  const c = await db();
  const { error } = await c.from('stops').update({ done_at: done ? new Date().toISOString() : null }).eq('id', id);
  return error ? { ok: false, error: 'Couldn’t save. Check your connection.' } : { ok: true };
}
