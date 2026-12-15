import Link from 'next/link';
import { getDays, getDay } from '@/lib/data/queries';
import { japanDate, TRIP } from '@/lib/trip-time';
import { SkyHead, Sheet } from '@/components/print/SkyHead';
import { Icon } from '@/components/print/Icon';
import { cityColor, kanjiNumber, longDate, nightInPlace } from '@/lib/plan/print';
import { StopList } from './StopList';
import { LiveRefresh } from './LiveRefresh';
import { PlayDay } from './PlayDay';
import p from '@/components/print/print.module.css';
import s from './DayBoard.module.css';

const LIVE = ['stops', 'days'];
function groupByStay<T extends { date: string; base: string | null; city: string }>(days: T[]) {
  const out: { name: string; days: T[] }[] = [];
  for (const d of days) {
    const name = d.base && d.base !== d.city && !d.base.includes('→') ? `${d.city} · ${d.base}` : (d.base ?? d.city);
    if (out.at(-1)?.name === name) out.at(-1)!.days.push(d);
    else out.push({ name, days: [d] });
  }
  return out;
}

const dow = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { weekday: 'short', timeZone: 'UTC' });

/** One day as a print: Trip shows every day's chips and the full route; Today shows the Next block. */
export async function DayBoard({ searchParams, mode = 'trip' }: { searchParams: Promise<{ day?: string }>; mode?: 'trip' | 'today' }) {
  const { day: picked } = await searchParams;
  const days = await getDays();
  if (days.length === 0)
    return (<><SkyHead place="Our trip" line="Loading the plan" /><Sheet><p className={s.empty}>The trip is loading into the database. Refresh in a minute.</p></Sheet></>);

  const today = japanDate(new Date());
  const date = days.some((d) => d.date === picked) ? picked! : days.some((d) => d.date === today) ? today : TRIP.start;
  const current = await getDay(date);
  const dayNo = days.findIndex((d) => d.date === date) + 1;
  const night = nightInPlace(days, date);
  const stops = current?.stops ?? [];
  const done = stops.filter((x) => x.done_at).length;
  const base = current?.day.base ?? current?.day.city ?? 'Japan';
  const first = days[0].date;
  const last = days[days.length - 1].date;

  return (
    <>
      <LiveRefresh tables={LIVE} />
      {mode === 'trip' ? (
        <SkyHead place="Our trip" line={`${longDate(first).slice(5)} – ${Number(last.slice(8))} · ${days.length} days`} slipPlace={base} slipSub={kanjiNumber(night.n)}
          actions={<Link href="/more" className={p.skyBtn} aria-label="More: bookings, phrases, settings"><Icon name="more" size={22} /></Link>} />
      ) : (
        <SkyHead place={base.split('→')[0].trim()} line={`${longDate(date)} · Day ${dayNo} of ${days.length}`} slipPlace={base} slipSub={kanjiNumber(night.n)} />
      )}
      <nav className={s.rail} aria-label="Trip days by place" data-rail>
        {groupByStay(days).map((g) => (
          <div key={g.days[0].date}>
            <p className={s.cityHead}><i style={{ background: cityColor(g.days[0].city) }} />{g.name}</p>
            {g.days.map((d) => (
              <Link key={d.date} href={`/${mode}?${mode === 'trip' ? 'day' : 'preview'}=${d.date}`} className={s.railDay} aria-current={d.date === date ? 'date' : undefined} scroll={false}>
                <span className={s.railNum}>{Number(d.date.slice(8))}</span>
                <span><b>{d.title}</b><small>{longDate(d.date)}</small></span>
              </Link>
            ))}
          </div>
        ))}
      </nav>
      <Sheet header={mode === 'trip' ? (
        <nav className={s.chips} aria-label="Trip days">
          {days.map((d) => (
            <Link key={d.date} href={`/trip?day=${d.date}`} className={s.chip} aria-current={d.date === date ? 'date' : undefined} scroll={false}
              aria-label={`${longDate(d.date)}, ${d.city}`}>
              <span className={s.dow}>{dow(d.date)}</span>
              <span className={s.num}>{Number(d.date.slice(8))}</span>
              <i className={s.dot} style={{ background: cityColor(d.city) }} />
            </Link>
          ))}
        </nav>
      ) : undefined}>
        {current ? (
          <>
            <div className={s.titleRow}>
              <h2 className={s.title}>{current.day.title}</h2>
              <span className={s.titleActs}>
                <PlayDay />
                {mode === 'today' && <Link href={`/trip?day=${date}`} className={s.edit}>Edit</Link>}
              </span>
            </div>
            <p className={s.meta}>
              {mode === 'trip'
                ? [current.day.city, current.day.base !== current.day.city ? current.day.base : null, night.of > 1 ? `night ${night.n} of ${night.of}` : null, stops.length ? `${done} of ${stops.length} done` : null].filter(Boolean).join(' · ')
                : `Day ${dayNo} of ${days.length} · ${done} of ${stops.length} stops done`}
            </p>
            <StopList mode={mode} dayId={current.day.id} city={current.day.city}
              stops={stops.map((x) => ({ id: x.id, title: x.title, notes: x.notes, start_time: x.start_time, label: x.label, done_at: x.done_at ?? null, map_query: x.map_query, kind: x.kind ?? null }))} />
            <Link href={`/explore?near=${date}`} className={s.nearby}>Free time? Saved places near this day’s stops →</Link>
            {current.day.sleep && <p className={s.sleep}>Sleep: {current.day.sleep}</p>}
            {current.day.notes && <p className={s.dayNote}>{current.day.notes}</p>}
          </>
        ) : (
          <p className={s.empty}>No plan for this day yet.</p>
        )}
      </Sheet>
    </>
  );
}
