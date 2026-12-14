export type StopInput = { title: string; time: string; notes: string; kind?: string; place?: string };
export type StopFields = { title: string; start_time: string | null; label: string | null; notes: string | null };

/** Turns what was typed in the edit sheet into database fields. "9:30", "09:30" → time; "Dinner" → label. */
export function parseStopInput(input: StopInput): { ok: true; fields: StopFields } | { ok: false; error: string } {
  const title = input.title.trim().replace(/\s+/g, ' ');
  if (!title) return { ok: false, error: 'Give the stop a name.' };
  if (title.length > 200) return { ok: false, error: 'Keep the name under 200 characters.' };
  const raw = input.time.trim();
  let start_time: string | null = null;
  let label: string | null = null;
  const m = raw.match(/^~?(\d{1,2})(?::?(\d{2}))?\s*(am|pm)?$/i);
  if (m) {
    let h = Number(m[1]);
    const min = Number(m[2] ?? '0');
    const ap = m[3]?.toLowerCase();
    if (ap === 'pm' && h < 12) h += 12;
    if (ap === 'am' && h === 12) h = 0;
    if (h > 23 || min > 59) return { ok: false, error: 'That time doesn’t look right.' };
    start_time = `${String(h).padStart(2, '0')}:${String(min).padStart(2, '0')}`;
  } else if (raw) {
    label = raw.slice(0, 24);
  }
  const notes = input.notes.trim();
  return { ok: true, fields: { title, start_time, label, notes: notes ? notes.slice(0, 4000) : null } };
}

/** New order after moving one stop up or down. */
export function moveInOrder(ids: string[], id: string, dir: -1 | 1): string[] {
  const i = ids.indexOf(id);
  const j = i + dir;
  if (i < 0 || j < 0 || j >= ids.length) return ids;
  const out = [...ids];
  [out[i], out[j]] = [out[j], out[i]];
  return out;
}

/** Where a new stop goes: before the first stop with a later time, else at the end. */
export function insertIndex(stops: { start_time: string | null }[], time: string | null): number {
  if (!time) return stops.length;
  const i = stops.findIndex((s) => s.start_time !== null && s.start_time > time);
  return i < 0 ? stops.length : i;
}
