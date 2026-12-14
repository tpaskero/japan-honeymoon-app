import Link from 'next/link';
import { getDays, getDay } from '@/lib/data/queries';
import { GlassPanel } from '@/components/glass/GlassPanel';
import { japanDate, TRIP } from '@/lib/trip-time';
import s from './DayBoard.module.css';

/** Splits a stop into a headline and the rest of its text without repeating the headline. */
export function headline(title: string, notes: string | null): { head: string; rest: string } {
  if (!notes) return { head: title, rest: '' };
  if (title.endsWith('…')) return { head: notes, rest: '' };
  return notes.startsWith(title) ? { head: title, rest: notes.slice(title.length).replace(/^[.;]\s*/, '') } : { head: title, rest: notes };
}

const dow = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { weekday: 'short', timeZone: 'UTC' });

export async function DayBoard({ searchParams }: { searchParams: Promise<{ day?: string }> }) {
  const { day: picked } = await searchParams;
  const days = await getDays();
  if (days.length === 0)
    return <GlassPanel as="section" className={s.panel}><h1>Plan</h1><p className={s.empty}>The trip is loading into the database. Refresh in a minute.</p></GlassPanel>;

  const today = japanDate(new Date());
  const date = days.some((d) => d.date === picked) ? picked! : days.some((d) => d.date === today) ? today : TRIP.start;
  const current = await getDay(date);

  return (
    <div className={s.board}>
      <nav className={s.chips} aria-label="Trip days">
        {days.map((d) => (
          <Link key={d.date} href={`/plan?day=${d.date}`} className={s.chip} aria-current={d.date === date ? 'date' : undefined} scroll={false}>
            <span className={s.dow}>{dow(d.date)}</span>
            <span className={s.num}>{Number(d.date.slice(8))}</span>
          </Link>
        ))}
      </nav>
      {current && (
        <GlassPanel as="section" className={s.panel}>
          <p className={s.kicker}>{current.day.city}{current.day.energy ? ` · ${current.day.energy} energy` : ''}</p>
          <h1 className={s.title}>{current.day.title}</h1>
          {current.day.sleep && <p className={s.meta}>Sleep: {current.day.sleep}</p>}
          <ol className={s.stops}>
            {current.stops.map((st) => {
              const { head, rest } = headline(st.title, st.notes);
              return (
                <li key={st.id} className={s.stop}>
                  <span className={s.time}>{st.start_time ?? st.label ?? ''}</span>
                  <div>
                    <p className={s.stopTitle}>{head}</p>
                    {rest && <p className={s.notes}>{rest}</p>}
                  </div>
                </li>
              );
            })}
          </ol>
          {current.day.notes && <p className={s.dayNote}>{current.day.notes}</p>}
        </GlassPanel>
      )}
    </div>
  );
}
