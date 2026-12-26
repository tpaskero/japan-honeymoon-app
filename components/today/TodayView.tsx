import Link from 'next/link';
import { connection } from 'next/server';
import { getBookings } from '@/lib/data/queries';
import { DayBoard } from '@/components/plan/DayBoard';
import { SkyHead, Sheet } from '@/components/print/SkyHead';
import { isTripActive, japanDate, TRIP } from '@/lib/trip-time';
import { daysBetween, upcomingBookings } from '@/lib/plan/countdown';
import s from './TodayView.module.css';

const fmt = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
const DAY = /^\d{4}-\d{2}-\d{2}$/;

export async function TodayView({ searchParams }: { searchParams: Promise<{ preview?: string }> }) {
  await connection();
  const { preview } = await searchParams;
  const now = new Date();
  if (isTripActive(now)) return <DayBoard mode="today" searchParams={Promise.resolve({ day: japanDate(now) })} />;
  if (preview && DAY.test(preview)) return <DayBoard mode="today" searchParams={Promise.resolve({ day: preview })} />;

  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Denver' }).format(now);
  const left = Math.max(0, daysBetween(today, TRIP.leaveDenver));
  const next = upcomingBookings(await getBookings());
  return (
    <>
      <SkyHead place="Japan" line="Dec 12 – 28, 2027 · our honeymoon" slipPlace="日本" />
      <Sheet>
        <h2 className={s.title}>{left > 0 ? `${left.toLocaleString()} days until we fly` : 'Welcome home'}</h2>
        <p className={s.meta}>{left > 0 ? 'Denver to Tokyo, Thu Dec 9, 2027' : 'The trip is over. The plan stays here.'}</p>
        <div className={s.acts}>
          <Link href="/trip" className={s.primary}>Open the trip</Link>
          <Link href={`/today?preview=${TRIP.start}`} className={s.line}>Preview a trip day</Link>
        </div>
        {next.length > 0 && (
          <>
            <h3 className={s.h3}>Book next</h3>
            <ul className={s.list}>
              {next.map((b) => (
                <li key={b.slug} className={s.item}>
                  <span className={s.when} data-now={b.opens_on! <= today || undefined}>{b.opens_on! <= today ? 'Open now' : b.opens_label ?? fmt(b.opens_on!)}</span>
                  <span className={s.what}>{b.title}</span>
                  {b.notes && <span className={s.note}>{b.notes}</span>}
                </li>
              ))}
            </ul>
          </>
        )}
      </Sheet>
    </>
  );
}
