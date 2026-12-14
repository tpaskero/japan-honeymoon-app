/** Small pure helpers for the Woodblock screens: kanji name slips, seal states, city colours. */

const KANJI: [RegExp, string][] = [
  [/asakusa/i, '浅草'], [/shibuya/i, '渋谷'], [/shibu onsen/i, '渋温泉'], [/kanazawa/i, '金沢'], [/kyoto/i, '京都'],
  [/osaka/i, '大阪'], [/hakone/i, '箱根'], [/nara/i, '奈良'], [/uji/i, '宇治'], [/tokyo/i, '東京'],
];
const NUM = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];

/** Kanji for the place on the vertical name slip ("Kanazawa → Kyoto" gives 金沢). */
export function placeKanji(place: string | null | undefined): string {
  if (!place) return '日本';
  return KANJI.find(([re]) => re.test(place))?.[1] ?? '日本';
}

export const kanjiNumber = (n: number) => NUM[Math.max(1, Math.min(10, n)) - 1];

type DayLite = { date: string; base: string | null; city: string };
const stay = (d: DayLite) => (d.base ?? d.city).split('→')[0].trim();

/** Which night in this place a day is, and how many nights in a row there are. */
export function nightInPlace(days: DayLite[], date: string): { n: number; of: number } {
  const sorted = days.toSorted((a, b) => a.date.localeCompare(b.date));
  const i = sorted.findIndex((d) => d.date === date);
  if (i < 0) return { n: 1, of: 1 };
  const here = stay(sorted[i]);
  let start = i;
  while (start > 0 && stay(sorted[start - 1]) === here) start--;
  let end = i;
  while (end < sorted.length - 1 && stay(sorted[end + 1]) === here) end++;
  return { n: i - start + 1, of: end - start + 1 };
}

export type Seal = 'upcoming' | 'next' | 'done';

/** The first stop not yet done is "next" (exactly one per day). */
export function sealStates(stops: { done_at: string | null }[]): Seal[] {
  const next = stops.findIndex((s) => !s.done_at);
  return stops.map((s, i) => (s.done_at ? 'done' : i === next ? 'next' : 'upcoming'));
}

const CITY: [RegExp, string][] = [
  [/tokyo|asakusa|shibuya/i, 'var(--city-tokyo)'], [/shibu/i, 'var(--city-shibu)'], [/kanazawa/i, 'var(--city-kanazawa)'],
  [/kyoto|nara|uji/i, 'var(--city-kyoto)'], [/osaka/i, 'var(--city-osaka)'], [/hakone/i, 'var(--city-hakone)'],
];
export const cityColor = (city: string) => CITY.find(([re]) => re.test(city))?.[1] ?? 'var(--ink3)';

/** "Sat, Dec 11" for a YYYY-MM-DD date. */
export const longDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', timeZone: 'UTC' });

/** "9:30" or "13:00" stays as typed (Japan wall clock). */
export const shortTime = (hhmm: string | null) => (hhmm ? hhmm.replace(/^0(\d)/, '$1') : '');
