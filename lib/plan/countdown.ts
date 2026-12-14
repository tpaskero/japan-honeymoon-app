/** Whole days from one calendar date to another (YYYY-MM-DD). */
export function daysBetween(from: string, to: string): number {
  return Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86_400_000);
}

/** Bookings worth acting on: not booked or cancelled, already open first, then soonest to open. */
export function upcomingBookings<T extends { status: string; opens_on: string | null }>(list: T[], n = 4): T[] {
  return list
    .filter((b) => b.status !== 'booked' && b.status !== 'cancelled' && b.opens_on)
    .toSorted((a, b) => (a.opens_on! < b.opens_on! ? -1 : 1))
    .slice(0, n);
}
