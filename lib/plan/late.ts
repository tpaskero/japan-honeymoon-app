/** Running late: work out the rest of the day before anything changes. Times are Japan wall clock "HH:MM". */
export type LateStop = { id: string; title: string; start_time: string | null; done_at: string | null };
export type Preview = { id: string; title: string; from: string | null; to: string | null };

export const toMin = (t: string) => {
  const [h, m] = t.split(':').map(Number);
  return h * 60 + m;
};
export const fromMin = (n: number) => {
  const c = Math.max(0, Math.min(23 * 60 + 59, n));
  return `${String(Math.floor(c / 60)).padStart(2, '0')}:${String(c % 60).padStart(2, '0')}`;
};

/** Every stop that isn't done moves later by the same amount. */
export function pushRest(stops: LateStop[], minutes: number): Preview[] {
  return stops.filter((s) => !s.done_at).map((s) => ({ id: s.id, title: s.title, from: s.start_time, to: s.start_time ? fromMin(toMin(s.start_time) + minutes) : null }));
}

/** The next stop is dropped from today; the rest keep their times. */
export function skipNext(stops: LateStop[]): { skipped: LateStop | null; rest: Preview[] } {
  const left = stops.filter((s) => !s.done_at);
  const [skipped = null, ...rest] = left;
  return { skipped, rest: rest.map((s) => ({ id: s.id, title: s.title, from: s.start_time, to: s.start_time })) };
}

/** Plain-words warning when pushing would run past the last sensible hour. */
export function pushWarning(stops: LateStop[], minutes: number): string | null {
  const late = pushRest(stops, minutes).find((p) => p.from && toMin(p.from) + minutes > 23 * 60 + 30);
  return late ? `${late.title} would start after 11:30 pm.` : null;
}
