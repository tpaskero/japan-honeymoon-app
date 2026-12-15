'use server';
import { createServerClient } from '@/lib/supabase/server';
import { KINDS } from '@/lib/plan/kinds';
import { saveStop } from '../trip/actions';

type Result = { ok: true } | { ok: false; error: string };
const UUID = /^[0-9a-f-]{36}$/i;
const CITIES = ['Tokyo', 'Kyoto', 'Osaka', 'Hakone', 'Shibu Onsen', 'Kanazawa', 'Nara'];

async function db() {
  const c = await createServerClient();
  const { data } = await c.auth.getClaims();
  if (!data?.claims?.sub) throw new Error('Signed out');
  return { c, me: data.claims.sub as string };
}

export async function toggleHeart(placeId: string, on: boolean): Promise<Result> {
  if (!UUID.test(placeId)) return { ok: false, error: 'Something went wrong.' };
  const { c, me } = await db();
  const { error } = on
    ? await c.from('hearts').upsert({ place_id: placeId, user_id: me }, { onConflict: 'place_id,user_id', ignoreDuplicates: true })
    : await c.from('hearts').delete().eq('place_id', placeId).eq('user_id', me);
  return error ? { ok: false, error: 'Couldn’t save. Check your connection.' } : { ok: true };
}

/** Save a new place to the list (or edit one). */
export async function savePlace(id: string | null, input: { name: string; city: string; kind: string; area: string; notes: string }): Promise<Result> {
  if (id && !UUID.test(id)) return { ok: false, error: 'Something went wrong.' };
  const name = String(input.name ?? '').trim().slice(0, 120);
  if (!name) return { ok: false, error: 'Give the place a name.' };
  const city = CITIES.includes(String(input.city)) ? String(input.city) : 'Tokyo';
  const category = (KINDS as readonly string[]).includes(String(input.kind)) ? String(input.kind) : 'food';
  const area = String(input.area ?? '').trim().slice(0, 80) || null;
  const notes = String(input.notes ?? '').trim().slice(0, 2000) || null;
  const row = { name, city, category, area, neighborhood: area, notes, map_query: `${name}${area ? `, ${area}` : ''}` };
  const { c, me } = await db();
  const { error } = id
    ? await c.from('places').update({ ...row, updated_by: me, updated_at: new Date().toISOString() }).eq('id', id)
    : await c.from('places').insert({ ...row, source: 'added in app', updated_by: me });
  return error ? { ok: false, error: 'Couldn’t save. Check your connection.' } : { ok: true };
}

export async function deletePlace(id: string): Promise<Result> {
  if (!UUID.test(id)) return { ok: false, error: 'Something went wrong.' };
  const { c } = await db();
  const { error } = await c.from('places').delete().eq('id', id);
  return error ? { ok: false, error: 'Couldn’t delete. Check your connection.' } : { ok: true };
}

/** Drop a saved place into a day as a stop, keeping its kind and map name. */
export async function addPlaceToDay(placeId: string, dayId: string, time: string): Promise<Result> {
  if (!UUID.test(placeId) || !UUID.test(dayId)) return { ok: false, error: 'Something went wrong.' };
  const { c } = await db();
  const { data: p, error } = await c.from('places').select('name, category, area, notes, map_query, hours').eq('id', placeId).single();
  if (error || !p) return { ok: false, error: 'Couldn’t find that place. Reload and try again.' };
  const notes = [p.notes, p.hours ? `Hours (when we checked): ${p.hours}` : null].filter(Boolean).join('\n\n');
  return saveStop(null, dayId, { title: p.name, time, notes, kind: p.category, place: p.map_query ?? p.name });
}
