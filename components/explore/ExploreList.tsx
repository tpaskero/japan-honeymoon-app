'use client';
import { useEffect, useMemo, useRef, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { Sheet } from '@/components/print/Sheet';
import { Icon, type IconName } from '@/components/print/Icon';
import { KindTag } from '@/components/plan/KindTag';
import { PlaceCard } from '@/components/plan/PlaceCard';
import { KIND_INFO, KINDS, type Kind } from '@/lib/plan/kinds';
import { hasGoogleMaps } from '@/lib/maps/config';
import { locate } from '@/lib/maps/google';
import { placeUrl } from '@/lib/maps/links';
import { metersBetween } from '@/lib/maps/travel';
import { distanceLabel } from '@/lib/maps/arc';
import { selectStop, setFocus, useFocus } from '@/lib/maps/focus';
import { longDate } from '@/lib/plan/print';
import { toggleHeart, savePlace, deletePlace, addPlaceToDay } from '@/app/(app)/explore/actions';
import type { Place } from '@/lib/data/queries';
import sl from '@/components/plan/StopList.module.css';
import s from './Explore.module.css';

type Day = { id: string; date: string; city: string; title: string };
type Near = { date: string; title: string; city: string; queries: string[] } | null;
type Filter = 'all' | 'food' | 'drink' | 'do' | 'shopping';
const FILTERS: { id: Filter; label: string; icon?: IconName }[] = [
  { id: 'all', label: 'All' },
  { id: 'food', label: 'Food', icon: KIND_INFO.food.icon },
  { id: 'drink', label: 'Drinks', icon: KIND_INFO.drink.icon },
  { id: 'do', label: 'Do', icon: KIND_INFO.sight.icon },
  { id: 'shopping', label: 'Shop', icon: KIND_INFO.shopping.icon },
];
const DO: string[] = ['sight', 'show', 'experience'];
const matches = (f: Filter, k: string) => f === 'all' || (f === 'do' ? DO.includes(k) : k === f);
const kindOk = (k: string): Kind | null => ((KINDS as readonly string[]).includes(k) ? (k as Kind) : null);
const PINS = 60;

/** Run jobs a few at a time (Google rate limits). */
async function pool<T>(items: T[], n: number, job: (x: T) => Promise<void>, alive: () => boolean) {
  let i = 0;
  await Promise.all(Array.from({ length: n }, async () => {
    while (i < items.length && alive()) await job(items[i++]);
  }));
}

export function ExploreList({ places, members, me, cities, city: startCity, days, near }: {
  places: Place[]; members: { user_id: string; name: string }[]; me: string; cities: string[]; city: string; days: Day[]; near: Near;
}) {
  const router = useRouter();
  const [city, setCity] = useState(startCity);
  const [filter, setFilter] = useState<Filter>('all');
  const [ours, setOurs] = useState(false);
  const [sort, setSort] = useState<'score' | 'near'>(near ? 'near' : 'score');
  const [anchor, setAnchor] = useState<{ lat: number; lng: number; label: string } | null>(null);
  const [dist, setDist] = useState<Record<string, number>>({});
  const [finding, setFinding] = useState<{ done: number; of: number } | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const sheet = useRef<HTMLDialogElement>(null);
  const form = useRef<HTMLDialogElement>(null);
  const focus = useFocus();
  const initial = (id: string) => members.find((m) => m.user_id === id)?.name?.[0] ?? '?';

  const list = useMemo(() => {
    const out = places.filter((p) => (p.city ?? 'Tokyo') === city && matches(filter, p.category) && (!ours || p.hearts.length > 0));
    if (sort === 'near' && anchor) return out.toSorted((a, b) => (dist[a.id] ?? 9e9) - (dist[b.id] ?? 9e9));
    return out.toSorted((a, b) => Number(b.star) - Number(a.star) || (b.score ?? 0) - (a.score ?? 0));
  }, [places, city, filter, ours, sort, anchor, dist]);

  // Pins for what's on the list.
  const pinKey = list.slice(0, PINS).map((p) => p.id).join(',');
  useEffect(() => {
    setFocus({ city, mode: 'places', stops: list.slice(0, PINS).map((p) => ({ id: p.id, title: p.name, query: p.map_query ?? p.name, done: false, kind: p.category })) });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [city, pinKey]);

  // A pin tapped on the map scrolls to its row.
  const picked = focus?.mode === 'places' ? focus.selected : null;
  useEffect(() => {
    if (!picked || focus?.selectedBy !== 'map') return;
    document.querySelector(`[data-place="${picked}"]`)?.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }, [picked, focus?.selectedBy]);

  // Where "near" is measured from: the day's stops (from the Trip tab), or here.
  useEffect(() => {
    if (sort !== 'near' || anchor) return;
    let dead = false;
    (async () => {
      if (near && near.queries.length && hasGoogleMaps) {
        const pts = (await Promise.all(near.queries.map((q) => locate(q, near.city)))).filter((x): x is NonNullable<typeof x> => Boolean(x));
        if (!dead && pts.length) {
          setAnchor({ lat: pts.reduce((a, p) => a + p.lat, 0) / pts.length, lng: pts.reduce((a, p) => a + p.lng, 0) / pts.length, label: `${near.title}` });
          return;
        }
      }
      if (!('geolocation' in navigator)) return setError('This phone can’t share its location.');
      navigator.geolocation.getCurrentPosition(
        (pos) => !dead && setAnchor({ lat: pos.coords.latitude, lng: pos.coords.longitude, label: 'you' }),
        () => !dead && (setError('Allow location to sort by distance.'), setSort('score')),
        { enableHighAccuracy: false, timeout: 10000, maximumAge: 120000 },
      );
    })();
    return () => {
      dead = true;
    };
  }, [sort, anchor, near]);

  // Distances for the places in this city.
  useEffect(() => {
    if (sort !== 'near' || !anchor || !hasGoogleMaps) return;
    let dead = false;
    const todo = places.filter((p) => (p.city ?? 'Tokyo') === city && dist[p.id] == null);
    if (!todo.length) return;
    let done = 0;
    const found: Record<string, number> = {};
    pool(todo, 4, async (p) => {
      const at = await locate(p.map_query ?? p.name, city);
      found[p.id] = at ? metersBetween(anchor, at) : 9e9;
      done++;
      if (!dead && (done === 1 || done % 8 === 0)) setFinding({ done, of: todo.length });
    }, () => !dead).then(() => {
      if (dead) return;
      setDist((d) => ({ ...d, ...found }));
      setFinding(null);
    });
    return () => {
      dead = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sort, anchor, city]);

  const run = (job: () => Promise<{ ok: boolean; error?: string }>, after?: () => void) => {
    setError(null);
    start(async () => {
      const r = await job();
      if (!r.ok) return setError(r.error ?? 'Something went wrong.');
      after?.();
      router.refresh();
    });
  };

  const cur = places.find((p) => p.id === openId) ?? null;
  const open = (p: Place) => {
    setOpenId(p.id);
    selectStop(p.id, 'list');
    sheet.current?.showModal();
  };
  const cityDays = days.filter((d) => d.city.includes(city));
  const otherDays = days.filter((d) => !d.city.includes(city));

  return (
    <Sheet header={
      <div className={s.head}>
        <nav className={s.chips} aria-label="City">
          {cities.map((c) => (
            <button key={c} className={s.chip} aria-pressed={c === city} onClick={() => setCity(c)}>{c}</button>
          ))}
        </nav>
        <nav className={s.chips} aria-label="Kind">
          {FILTERS.map((f) => (
            <button key={f.id} className={s.chip} aria-pressed={f.id === filter} onClick={() => setFilter(f.id)}>{f.icon && <Icon name={f.icon} size={16} />}{f.label}</button>
          ))}
          <button className={s.chip} aria-pressed={ours} onClick={() => setOurs(!ours)}>{ours ? '♥' : '♡'} Ours</button>
        </nav>
      </div>
    }>
      <div className={s.bar}>
        <p className={s.count}>
          {list.length} {list.length === 1 ? 'place' : 'places'}
          {list.length > PINS ? ` · ${PINS} pinned` : ''}
          {sort === 'near' && anchor ? ` · nearest ${anchor.label === 'you' ? 'to you' : `to ${anchor.label}`}` : ' · best first'}
          {finding && ` · measuring ${finding.done}/${finding.of}`}
        </p>
        <span className={s.sorts}>
          <button className={s.sort} aria-pressed={sort === 'score'} onClick={() => setSort('score')}>Best</button>
          <button className={s.sort} aria-pressed={sort === 'near'} onClick={() => { setError(null); setSort('near'); }} disabled={!hasGoogleMaps}>Near</button>
        </span>
      </div>
      {near && sort === 'near' && <p className={s.nearNote}>Free time on {longDate(near.date)}? These are closest to that day’s stops.</p>}
      {error && !cur && <p role="alert" className={sl.error}>{error}</p>}

      <ul className={s.list}>
        {list.map((p, i) => {
          const kind = kindOk(p.category);
          const pinned = i < PINS;
          const mine = p.hearts.includes(me);
          return (
            <li key={p.id} className={s.row} data-place={p.id} data-picked={picked === p.id || undefined}>
              <span className={s.num} data-off={!pinned || undefined} style={{ '--k': kind ? KIND_INFO[kind].color : '#16213a' } as React.CSSProperties}
                title={pinned ? `Pin ${i + 1} on the map` : 'Not pinned on the map'}>{i + 1}</span>
              <button className={s.body} onClick={() => open(p)}>
                <span className={s.name}>{p.star && <span className={s.star} aria-label="Top pick">★</span>}{p.name}</span>
                <span className={s.meta}>
                  <KindTag kind={kind} />
                  {[p.area, p.score != null ? `${p.score.toFixed(1)}` : null, dist[p.id] != null && dist[p.id] < 9e8 && sort === 'near' ? distanceLabel(dist[p.id]) : null].filter(Boolean).join(' · ')}
                </span>
                {p.notes && <span className={sl.sub}>{p.notes}</span>}
              </button>
              <button className={s.heart} aria-pressed={mine} aria-label={mine ? `Unheart ${p.name}` : `Heart ${p.name}`} disabled={pending}
                onClick={() => run(() => toggleHeart(p.id, !mine))}>
                <span aria-hidden="true">{mine ? '♥' : '♡'}</span>
                {p.hearts.length > 0 && <small>{p.hearts.map(initial).join('')}</small>}
              </button>
            </li>
          );
        })}
      </ul>
      {list.length === 0 && <p className={s.empty}>{ours ? 'Nothing hearted here yet. Tap ♡ on a place you both want.' : 'Nothing saved here yet'}</p>}
      <button className={sl.add} style={{ marginLeft: 0 }} onClick={() => { setAdding(true); form.current?.showModal(); }}><Icon name="plus" size={16} />Save a place</button>

      <dialog ref={sheet} className={sl.sheet} onClose={() => setOpenId(null)} onClick={(e) => e.target === sheet.current && sheet.current?.close()}>
        {cur && (
          <div>
            <div className={sl.bar}>
              <button type="button" className={sl.textBtn} onClick={() => sheet.current?.close()}>Close</button>
              <h2 className={sl.barTitle}>{cur.city}</h2>
              <a className={sl.textBtnBold} href={placeUrl(cur.map_query ?? cur.name)} target="_blank" rel="noreferrer">Maps ↗</a>
            </div>
            <div className={sl.sheetBody}>
              <div>
                <p className={sl.stopName}>{cur.star && <span className={s.star}>★</span>}{cur.name}</p>
                <p className={s.meta}><KindTag kind={kindOk(cur.category)} />{[cur.area, cur.score != null ? `Our score ${cur.score.toFixed(1)}` : null, cur.ratings].filter(Boolean).join(' · ')}</p>
              </div>
              {cur.notes && <p className={s.notes}>{cur.notes}</p>}
              {cur.hours && <p className={s.hours}><b>Hours when we checked:</b> {cur.hours}</p>}
              {hasGoogleMaps && <PlaceCard query={cur.map_query ?? cur.name} city={cur.city ?? city} />}

              <form className={sl.group} onSubmit={(e) => {
                e.preventDefault();
                const f = new FormData(e.currentTarget);
                run(() => addPlaceToDay(cur.id, String(f.get('day')), String(f.get('time') ?? '')), () => sheet.current?.close());
              }}>
                <label className={sl.field}><span>Day</span>
                  <select name="day" defaultValue={(near && days.find((d) => d.date === near.date)?.id) ?? cityDays[0]?.id ?? days[0]?.id}>
                    {cityDays.length > 0 && <optgroup label={city}>{cityDays.map((d) => <option key={d.id} value={d.id}>{longDate(d.date)} · {d.title}</option>)}</optgroup>}
                    <optgroup label="Other days">{otherDays.map((d) => <option key={d.id} value={d.id}>{longDate(d.date)} · {d.city}</option>)}</optgroup>
                  </select>
                </label>
                <label className={sl.field}><span>Starts</span><input name="time" autoComplete="off" placeholder="2pm, 14:00 or Lunch" /></label>
                <button className={s.addBtn} disabled={pending}>{pending ? 'Adding…' : 'Add to this day'}</button>
              </form>
              <button className={s.heartWide} aria-pressed={cur.hearts.includes(me)} disabled={pending}
                onClick={() => run(() => toggleHeart(cur.id, !cur.hearts.includes(me)))}>
                {cur.hearts.includes(me) ? '♥ In our favourites' : '♡ Add to our favourites'}
                {cur.hearts.length > 0 && ` · ${cur.hearts.map((h) => members.find((m) => m.user_id === h)?.name ?? '').filter(Boolean).join(' & ')}`}
              </button>
              {error && <p role="alert" className={sl.error}>{error}</p>}
              <div className={sl.group}>
                <button type="button" className={sl.danger} disabled={pending}
                  onClick={() => window.confirm(`Remove “${cur.name}” from saved places?`) && run(() => deletePlace(cur.id), () => sheet.current?.close())}>Remove from saved places</button>
              </div>
            </div>
          </div>
        )}
      </dialog>

      <dialog ref={form} className={sl.sheet} onClose={() => setAdding(false)} onClick={(e) => e.target === form.current && form.current?.close()}>
        {adding && (
          <form onSubmit={(e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            run(() => savePlace(null, { name: String(f.get('name')), city: String(f.get('city')), kind: String(f.get('kind')), area: String(f.get('area') ?? ''), notes: String(f.get('notes') ?? '') }), () => form.current?.close());
          }}>
            <div className={sl.bar}>
              <button type="button" className={sl.textBtn} onClick={() => form.current?.close()}>Cancel</button>
              <h2 className={sl.barTitle}>Save a place</h2>
              <button className={sl.textBtnBold} disabled={pending}>{pending ? 'Saving…' : 'Save'}</button>
            </div>
            <div className={sl.sheetBody}>
              <div className={sl.group}>
                <label className={sl.field}><span>Name</span><input name="name" required autoFocus placeholder="As it's called on Google Maps" /></label>
                <label className={sl.field}><span>City</span>
                  <select name="city" defaultValue={city}>{[...new Set([...cities, 'Tokyo', 'Kyoto', 'Osaka', 'Hakone'])].map((c) => <option key={c}>{c}</option>)}</select>
                </label>
                <label className={sl.field}><span>Kind</span>
                  <select name="kind" defaultValue={filter === 'all' || filter === 'do' ? (filter === 'do' ? 'sight' : 'food') : filter}>
                    {KINDS.map((k) => <option key={k} value={k}>{KIND_INFO[k].label}</option>)}
                  </select>
                </label>
                <label className={sl.field}><span>Area</span><input name="area" autoComplete="off" placeholder="Ginza, Gion…" /></label>
                <label className={sl.field} data-multi><span>Notes</span><textarea name="notes" rows={3} placeholder="Why we want to go, what to order" /></label>
              </div>
              <p className={sl.caption}>Saves for both of you</p>
              {error && <p role="alert" className={sl.error}>{error}</p>}
            </div>
          </form>
        )}
      </dialog>
    </Sheet>
  );
}
