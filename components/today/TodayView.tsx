import Link from 'next/link';
import { connection } from 'next/server';
import { getBookings } from '@/lib/data/queries';
import { GlassPanel } from '@/components/glass/GlassPanel';
import { DayBoard } from '@/components/plan/DayBoard';
import { isTripActive, japanDate, TRIP } from '@/lib/trip-time';
import { daysBetween, upcomingBookings } from '@/lib/plan/countdown';
import s from './TodayView.module.css';

const fmt = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

export async function TodayView() {
  await connection();
  const now = new Date();
  if (isTripActive(now)) return <DayBoard searchParams={Promise.resolve({ day: japanDate(now) })} />;

  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Denver' }).format(now);
  const left = daysBetween(today, TRIP.leaveDenver);
  const next = upcomingBookings(await getBookings());
  return (
    <div className={s.stack}>
      <GlassPanel as="section" className={s.hero}>
        <p className={s.kicker}>Japan honeymoon</p>
        <p className={s.big}>{left > 0 ? left : 0}</p>
        <p className={s.sub}>{left > 0 ? `days until we fly, Thu Dec 9, 2027` : 'Trip complete. Welcome home!'}</p>
        <Link href="/plan" className={s.cta}>Open the plan</Link>
      </GlassPanel>
      {next.length > 0 && (
        <GlassPanel as="section" className={s.card}>
          <h2 className={s.h2}>Book next</h2>
          <ul className={s.list}>
            {next.map((b) => (
              <li key={b.slug} className={s.item}>
                <span className={s.when} data-now={b.opens_on! <= today || undefined}>{b.opens_on! <= today ? 'Open now' : b.opens_label ?? fmt(b.opens_on!)}</span>
                <span className={s.what}>{b.title}</span>
                {b.notes && <span className={s.note}>{b.notes}</span>}
              </li>
            ))}
          </ul>
        </GlassPanel>
      )}
    </div>
  );
}
