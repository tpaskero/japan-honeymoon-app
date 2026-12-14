export const TRIP = { start: '2027-12-10', end: '2027-12-26', leaveDenver: '2027-12-09' } as const;

const START = Date.parse('2027-12-09T00:00:00-07:00');
const END = Date.parse('2027-12-27T00:00:00+09:00');
const fmt = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Tokyo', year: 'numeric', month: '2-digit', day: '2-digit' });

/** Calendar date (YYYY-MM-DD) in Japan for an instant. */
export function japanDate(d: Date): string {
  return fmt.format(d);
}

export function isTripActive(now: Date): boolean {
  const t = now.getTime();
  return t >= START && t < END;
}

export function defaultTab(now: Date): '/today' | '/trip' {
  return isTripActive(now) ? '/today' : '/trip';
}

/** Stop times are stored as Japan wall-clock HH:MM and shown as-is, never converted. */
export function formatStopTime(hhmm: string | null): string {
  return hhmm ?? '';
}
