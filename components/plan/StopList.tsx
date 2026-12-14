'use client';
import { Fragment, useEffect, useOptimistic, useRef, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { saveStop, deleteStop, moveStop, setStopDone, applyLate } from '@/app/(app)/trip/actions';
import { headline } from './headline';
import { PlaceCard } from './PlaceCard';
import { KindTag } from './KindTag';
import { SwapList } from './SwapList';
import { KINDS, KIND_INFO, kindOf } from '@/lib/plan/kinds';
import { TravelChip } from './TravelChip';
import { Seal } from '@/components/print/Seal';
import { Icon } from '@/components/print/Icon';
import { hasGoogleMaps } from '@/lib/maps/config';
import { directionsUrl } from '@/lib/maps/links';
import { selectStop, setFocus, useFocus } from '@/lib/maps/focus';
import { sealStates, shortTime } from '@/lib/plan/print';
import { pushRest, skipNext, pushWarning } from '@/lib/plan/late';
import s from './StopList.module.css';

export type StopView = { id: string; title: string; notes: string | null; start_time: string | null; label: string | null; done_at: string | null; map_query: string | null; kind?: string | null };
type Change = { id: string; done?: boolean; dir?: -1 | 1; remove?: boolean };
type Mode = 'trip' | 'today';

const doneAt = (iso: string) => new Date(iso).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Tokyo' }).replace(/\s?[AP]M$/, '');

export function StopList({ dayId, city, stops, mode = 'trip' }: { dayId: string; city: string; stops: StopView[]; mode?: Mode }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [editing, setEditing] = useState<StopView | 'new' | null>(null);
  const [late, setLate] = useState(false);
  const [error, setError] = useState('');
  const sheet = useRef<HTMLDialogElement>(null);
  const lateSheet = useRef<HTMLDialogElement>(null);
  const [view, setView] = useOptimistic(stops, (cur, change: Change) => {
    if (change.remove) return cur.filter((x) => x.id !== change.id);
    if (change.dir) {
      const i = cur.findIndex((x) => x.id === change.id);
      const j = i + change.dir;
      if (j < 0 || j >= cur.length) return cur;
      const out = [...cur];
      [out[i], out[j]] = [out[j], out[i]];
      return out;
    }
    return cur.map((x) => (x.id === change.id ? { ...x, done_at: change.done ? new Date().toISOString() : null } : x));
  });
  const seals = sealStates(view);
  const nextIdx = seals.indexOf('next');
  const next = nextIdx >= 0 ? view[nextIdx] : null;

  const run = (fn: () => Promise<{ ok: boolean; error?: string }>, optimistic?: Change, after?: () => void) =>
    start(async () => {
      if (optimistic) setView(optimistic);
      const r = await fn();
      if (!r.ok) setError(r.error ?? 'Something went wrong.');
      else {
        setError('');
        after?.();
      }
      router.refresh();
    });

  // Tell the map behind the plan which stops to pin.
  const focusKey = view.map((x) => `${x.id}|${x.title}|${x.map_query}|${Boolean(x.done_at)}|${x.kind}`).join(',');
  useEffect(() => {
    setFocus({ city, stops: view.map((x) => ({ id: x.id, title: x.title, query: x.map_query ?? '', done: Boolean(x.done_at), kind: kindOf(x) })) });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [city, focusKey]);

  // A tapped map pin scrolls its stop into view and marks it.
  const focus = useFocus();
  const picked = focus?.selectedBy === 'map' ? focus.selected : null;
  useEffect(() => {
    if (picked) document.querySelector(`[data-stop="${picked}"]`)?.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }, [picked]);

  const open = (st: StopView | 'new') => {
    setError('');
    setEditing(st);
    selectStop(st === 'new' ? null : st.id);
    sheet.current?.showModal();
  };
  const close = () => {
    sheet.current?.close();
    setEditing(null);
  };
  const cur = editing && editing !== 'new' ? editing : null;
  const curIdx = cur ? view.findIndex((x) => x.id === cur.id) : -1;
  const toggle = (st: StopView) => run(() => setStopDone(st.id, !st.done_at), { id: st.id, done: !st.done_at });

  const prevQuery = (i: number) => view.slice(0, i).findLast((x) => x.map_query)?.map_query ?? null;

  const row = (st: StopView, i: number) => {
    const { head, rest } = headline(st.title, st.notes);
    const state = seals[i];
    const prev = prevQuery(i);
    return (
      <Fragment key={st.id}>
        {mode === 'trip' && prev && st.map_query && prev !== st.map_query && (
          <li className={s.leg}><TravelChip from={prev} to={st.map_query} city={city} live={hasGoogleMaps} /></li>
        )}
        <li className={s.row} data-state={state} data-stop={st.id} data-picked={picked === st.id || undefined}>
          <span className={s.time}>{shortTime(st.start_time) || st.label || ''}</span>
          <button className={s.sealBtn} onClick={() => toggle(st)} aria-pressed={state === 'done'}
            aria-label={state === 'done' ? `Mark “${head}” not done` : `Mark “${head}” done`}>
            <Seal n={i + 1} state={state} />
          </button>
          <button className={s.body} onClick={() => open(st)} aria-label={`Edit ${head}`}>
            <span className={s.title}>{head}</span>
            <span className={s.sub}><KindTag kind={kindOf(st)} />{rest}</span>
          </button>
        </li>
      </Fragment>
    );
  };

  return (
    <>
      {mode === 'today' && next && (
        <div className={s.next} data-stop={next.id} data-picked={picked === next.id || undefined}>
          <div className={s.nextTop}>
            <button className={s.sealBtn} onClick={() => toggle(next)} aria-label={`Mark “${next.title}” done`}><Seal n={nextIdx + 1} state="next" size="lg" /></button>
            <button className={s.body} onClick={() => open(next)} aria-label={`Edit ${next.title}`}>
              <span className={s.nextName}>{headline(next.title, next.notes).head}</span>
              <span className={s.leave}>{next.start_time ? <>Starts {shortTime(next.start_time)}</> : next.label ?? 'Next up'}</span>
            </button>
          </div>
          {prevQuery(nextIdx) && next.map_query && prevQuery(nextIdx) !== next.map_query && (
            <div className={s.how}><TravelChip from={prevQuery(nextIdx)!} to={next.map_query} city={city} live={hasGoogleMaps} /></div>
          )}
          <div className={s.acts}>
            <a className={s.primary} href={directionsUrl(next.map_query ?? next.title)} target="_blank" rel="noreferrer"><Icon name="nav" size={17} />Directions</a>
            <button className={s.line} onClick={() => { setLate(true); lateSheet.current?.showModal(); }}><Icon name="clock" size={17} />Running late</button>
          </div>
        </div>
      )}
      {mode === 'today' && view.some((x) => x.done_at) && (
        <ul className={s.doneList}>
          {view.map((st, i) => st.done_at && (
            <li key={st.id} className={s.doneLine}>
              <span className={s.time}>{shortTime(st.start_time) || st.label || ''}</span>
              <button className={s.sealBtn} onClick={() => toggle(st)} aria-label={`Mark “${st.title}” not done`}><Seal n={i + 1} state="done" size="sm" /></button>
              <span className={s.doneText}>{headline(st.title, st.notes).head} · done {doneAt(st.done_at)}</span>
            </li>
          ))}
        </ul>
      )}
      <ol className={s.list}>
        {view.map((st, i) => (mode === 'today' && (st.done_at || i === nextIdx) ? null : row(st, i)))}
      </ol>
      {mode === 'today' && !next && view.length > 0 && <p className={s.allDone}>Every stop today is stamped. Nice work.</p>}
      <button className={s.add} onClick={() => open('new')}><Icon name="plus" size={16} />Add stop</button>
      {error && !editing && <p role="alert" className={s.error}>{error}</p>}

      <dialog ref={sheet} className={s.sheet} onClose={() => setEditing(null)} onClick={(e) => e.target === sheet.current && close()}>
        {editing && (
          <form
            key={cur?.id ?? 'new'}
            onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              const input = { title: String(f.get('title')), time: String(f.get('time')), notes: String(f.get('notes')), kind: String(f.get('kind') ?? ''), place: String(f.get('place') ?? '') };
              run(() => saveStop(cur?.id ?? null, dayId, input), undefined, close);
            }}
          >
            <div className={s.bar}>
              <button type="button" className={s.textBtn} onClick={close}>Cancel</button>
              <h2 className={s.barTitle}>{cur ? 'Edit stop' : 'New stop'}</h2>
              <button className={s.textBtnBold} disabled={pending}>{pending ? 'Saving…' : 'Done'}</button>
            </div>
            <div className={s.sheetBody}>
              {cur && (
                <div className={s.stopHead}>
                  <Seal n={curIdx + 1} state={seals[curIdx] ?? 'upcoming'} size="lg" />
                  <p className={s.stopName}>{headline(cur.title, cur.notes).head}</p>
                </div>
              )}
              <div className={s.group}>
                <label className={s.field}><span>What</span>
                  <input name="title" defaultValue={cur?.title ?? ''} required autoFocus={!cur} placeholder="Place or plan" />
                </label>
                <label className={s.field}><span>Starts</span>
                  <input name="time" defaultValue={cur?.start_time ?? cur?.label ?? ''} autoComplete="off" placeholder="9:30, 7pm or Dinner" />
                </label>
                <label className={s.field}><span>Kind</span>
                  <select name="kind" defaultValue={cur?.kind ?? ''}>
                    <option value="">{cur && kindOf({ ...cur, kind: null }) ? `Guess: ${KIND_INFO[kindOf({ ...cur, kind: null })!].label}` : 'Not sure'}</option>
                    {KINDS.map((k) => <option key={k} value={k}>{KIND_INFO[k].glyph} {KIND_INFO[k].label}</option>)}
                  </select>
                </label>
                <label className={s.field}><span>On map</span>
                  <input name="place" defaultValue={cur?.map_query ?? ''} autoComplete="off" placeholder="Place name for the map" />
                </label>
                <label className={s.field} data-multi><span>Notes</span>
                  <textarea name="notes" rows={4} defaultValue={cur?.notes ?? ''} />
                </label>
              </div>
              <p className={s.caption}>Changes save for both of you.</p>
              {hasGoogleMaps && cur?.map_query && <PlaceCard query={cur.map_query} city={city} />}
              {hasGoogleMaps && cur?.map_query && kindOf(cur) && kindOf(cur) !== 'transport' && kindOf(cur) !== 'hotel' && (
                <SwapList query={cur.map_query} city={city} kind={kindOf(cur)!} pending={pending}
                  onSwap={(a) => run(() => saveStop(cur.id, dayId, {
                    title: a.name, time: cur.start_time ?? cur.label ?? '', kind: kindOf(cur)!, place: a.name,
                    notes: [`Swapped in for ${headline(cur.title, null).head}.`, cur.notes].filter(Boolean).join('\n\n'),
                  }), undefined, close)} />
              )}
              {error && <p role="alert" className={s.error}>{error}</p>}
              {cur && (
                <div className={s.group}>
                  <button type="button" className={s.action} disabled={curIdx <= 0 || pending}
                    onClick={() => run(() => moveStop(cur.id, dayId, -1), { id: cur.id, dir: -1 }, close)}>Move earlier</button>
                  <button type="button" className={s.action} disabled={curIdx >= view.length - 1 || pending}
                    onClick={() => run(() => moveStop(cur.id, dayId, 1), { id: cur.id, dir: 1 }, close)}>Move later</button>
                  <button type="button" className={s.danger} disabled={pending}
                    onClick={() => window.confirm(`Remove “${cur.title}” from this day?`) && run(() => deleteStop(cur.id), { id: cur.id, remove: true }, close)}>Remove from this day</button>
                </div>
              )}
            </div>
          </form>
        )}
      </dialog>

      <dialog ref={lateSheet} className={s.sheet} onClose={() => setLate(false)} onClick={(e) => e.target === lateSheet.current && lateSheet.current?.close()}>
        {late && <RunningLate stops={view} pending={pending} onCancel={() => lateSheet.current?.close()}
          onApply={(change) => run(() => applyLate(dayId, change), undefined, () => lateSheet.current?.close())} />}
      </dialog>
    </>
  );
}

const AMOUNTS = [15, 30, 45, 60] as const;

function RunningLate({ stops, pending, onCancel, onApply }: {
  stops: StopView[]; pending: boolean; onCancel: () => void; onApply: (c: { kind: 'push'; minutes: number } | { kind: 'skip' }) => void;
}) {
  const [mins, setMins] = useState<number>(30);
  const [pick, setPick] = useState<'push' | 'skip'>('push');
  const skip = skipNext(stops);
  const preview = pick === 'push' ? pushRest(stops, mins) : skip.rest;
  const warn = pick === 'push' ? pushWarning(stops, mins) : null;
  const nextName = skip.skipped ? headline(skip.skipped.title, null).head : null;
  return (
    <form onSubmit={(e) => { e.preventDefault(); onApply(pick === 'push' ? { kind: 'push', minutes: mins } : { kind: 'skip' }); }}>
      <div className={s.bar}>
        <button type="button" className={s.textBtn} onClick={onCancel}>Cancel</button>
        <h2 className={s.barTitle}>Running late</h2>
        <span />
      </div>
      <div className={s.sheetBody}>
        <div className={s.segmented} role="radiogroup" aria-label="How late">
          {AMOUNTS.map((m) => (
            <button key={m} type="button" role="radio" aria-checked={mins === m} onClick={() => { setMins(m); setPick('push'); }}>
              {m === 60 ? '1 hour' : `${m} min`}
            </button>
          ))}
        </div>
        <div className={s.options} role="radiogroup" aria-label="What to do">
          <button type="button" role="radio" aria-checked={pick === 'push'} className={s.option} onClick={() => setPick('push')}>
            <span className={s.radio} /><span><b>Push everything {mins === 60 ? '1 hour' : `${mins} min`}</b><small>Every stop left today moves later by the same amount.</small></span>
          </button>
          {nextName && (
            <button type="button" role="radio" aria-checked={pick === 'skip'} className={s.option} onClick={() => setPick('skip')}>
              <span className={s.radio} /><span><b>Skip {nextName} today</b><small>Moves it to tomorrow as an idea. Everything else keeps its time.</small></span>
            </button>
          )}
        </div>
        {warn && <p className={s.warn}>{warn}</p>}
        <h3 className={s.previewHead}>Your day after this</h3>
        <ul className={s.preview}>
          {preview.length === 0 && <li className={s.sub}>Nothing else is planned today.</li>}
          {preview.map((p, i) => (
            <li key={p.id}>
              <span className={s.times}>{p.from && p.from !== p.to && <s>{shortTime(p.from)}</s>}<b>{shortTime(p.to) || '—'}</b></span>
              <Seal n={i + 1} state={i === 0 ? 'next' : 'upcoming'} size="sm" />
              <span>{headline(p.title, null).head}</span>
            </li>
          ))}
        </ul>
        <button className={s.cta} disabled={pending || (pick === 'skip' && !skip.skipped)}>{pending ? 'Updating…' : 'Update today'}</button>
      </div>
    </form>
  );
}
