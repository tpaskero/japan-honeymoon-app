import type { DayRow, StopRow, BookingRow, QuestRow } from '@/lib/data/types';

export type Legacy = {
  STOPS: { k: string; n: string }[];
  QUESTS: { id: string; n: string; p: number; d: string }[];
  DAYS: { k: string; title: string; base: string; stop: string; energy?: string; sleep?: string; note?: string; items: [string, string, string, string[]][] }[];
  BOOK: { id: string; iso: string; lab: string; n: string; note: string }[];
};

export type SeedDay = DayRow & { sleep: string | null; notes: string | null };
export type SeedStop = StopRow & { map_query: string | null; label: string | null };

/** "7:00" → 07:00, "~17:00" → 17:00, anything else ("Dinner", "Late") is a label with no time. */
export function toTime(raw: string): { start_time: string | null; label: string | null } {
  const m = raw.trim().match(/^~?(\d{1,2}):(\d{2})$/);
  return m ? { start_time: `${m[1].padStart(2, '0')}:${m[2]}`, label: null } : { start_time: null, label: raw.trim() };
}

/** First sentence or clause, at most 80 characters. */
export function shortTitle(text: string): string {
  const first = text.split(/(?<=[a-z0-9)\]])[.;] /i)[0].replace(/\.$/, '').trim();
  if (first.length <= 80) return first;
  const cut = first.slice(0, 79);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:]$/, '') + '…';
}

export function transform(legacy: Legacy) {
  const city = Object.fromEntries(legacy.STOPS.map((s) => [s.k, s.n]));
  const days: SeedDay[] = legacy.DAYS.map((d) => ({
    slug: d.k,
    date: `2027-12-${d.k.slice(4)}`,
    city: city[d.stop] ?? d.stop,
    base: d.base ?? null,
    title: d.title,
    energy: d.energy ?? null,
    sleep: d.sleep ?? null,
    notes: d.note ?? null,
  }));
  const stops: SeedStop[] = legacy.DAYS.flatMap((d) =>
    d.items.map(([time, text, place], i) => {
      const { start_time, label } = toTime(time);
      return {
        slug: `${d.k}-${i}`,
        day_slug: d.k,
        title: shortTitle(text),
        start_time,
        label,
        duration_min: null,
        position: i,
        notes: text,
        map_query: place || null,
      };
    }),
  );
  const bookings: BookingRow[] = legacy.BOOK.map((b) => ({
    slug: `b-${b.id}`,
    title: b.n,
    status: 'idea',
    opens_on: b.iso,
    opens_label: b.lab,
    confirmation: null,
    pay: null,
    program: null,
    points: null,
    cost_jpy: null,
    cost_usd: null,
    notes: b.note || null,
  }));
  const quests: QuestRow[] = legacy.QUESTS.map((q) => ({
    slug: `q-${q.id}`,
    title: q.n,
    points: (q.p === 5 ? 5 : q.p === 3 ? 3 : 1) as 1 | 3 | 5,
    day_slug: q.d === 'any' ? null : q.d,
  }));
  return { days, stops, bookings, quests };
}
