'use server';
import { createServerClient } from '@/lib/supabase/server';
import { parseStopInput, moveInOrder, insertIndex, type StopInput } from '@/lib/plan/stopInput';
import { pushRest, skipNext, type LateStop } from '@/lib/plan/late';
import { KINDS } from '@/lib/plan/kinds';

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
  const extra: { kind?: string | null; map_query?: string | null } = {};
  if (input.kind !== undefined) extra.kind = (KINDS as readonly string[]).includes(String(input.kind)) ? String(input.kind) : null;
  if (input.place !== undefined) extra.map_query = String(input.place).trim().slice(0, 200) || (id ? null : parsed.fields.title.slice(0, 200));
  const c = await db();
  if (id) {
    const { error } = await c.from('stops').update({ ...parsed.fields, ...extra, user_edited: true }).eq('id', id);
    return error ? { ok: false, error: 'Couldn’t save. Check your connection.' } : { ok: true };
  }
  const stops = await dayStops(c, dayId);
  const at = insertIndex(stops, parsed.fields.start_time);
  const { data, error } = await c.from('stops').insert({ ...parsed.fields, ...extra, day_id: dayId, position: at, user_edited: true }).select('id').single();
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

/** Running late: push every stop that isn't done later, or move the next stop to the following day's ideas. */
export async function applyLate(dayId: string, change: { kind: 'push'; minutes: number } | { kind: 'skip' }): Promise<Result> {
  if (!UUID.test(dayId)) return { ok: false, error: 'Something went wrong.' };
  if (change.kind === 'push' && ![15, 30, 45, 60].includes(change.minutes)) return { ok: false, error: 'Something went wrong.' };
  const c = await db();
  const { data, error } = await c.from('stops').select('id, title, start_time, done_at, position').eq('day_id', dayId).order('position');
  if (error) return { ok: false, error: 'Couldn’t load the day. Check your connection.' };
  const stops = data as (LateStop & { position: number })[];
  if (change.kind === 'push') {
    const moves = pushRest(stops, change.minutes).filter((p) => p.to && p.to !== p.from);
    const results = await Promise.all(moves.map((p) => c.from('stops').update({ start_time: p.to, user_edited: true }).eq('id', p.id)));
    return results.some((r) => r.error) ? { ok: false, error: 'Some times didn’t save. Check your connection.' } : { ok: true };
  }
  const { skipped } = skipNext(stops);
  if (!skipped) return { ok: true };
  const { data: day } = await c.from('days').select('date').eq('id', dayId).single();
  const { data: next } = day ? await c.from('days').select('id').gt('date', day.date).order('date').limit(1).maybeSingle() : { data: null };
  if (!next) {
    const { error: e } = await c.from('stops').delete().eq('id', skipped.id);
    return e ? { ok: false, error: 'Couldn’t skip it. Check your connection.' } : { ok: true };
  }
  const end = (await dayStops(c, next.id)).length;
  const { error: e } = await c.from('stops').update({ day_id: next.id, position: end, start_time: null, label: 'Idea', user_edited: true }).eq('id', skipped.id);
  if (e) return { ok: false, error: 'Couldn’t move it. Check your connection.' };
  await renumber(c, stops.filter((s) => s.id !== skipped.id).map((s) => s.id));
  return { ok: true };
}
