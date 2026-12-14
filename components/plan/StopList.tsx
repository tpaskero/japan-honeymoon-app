'use client';
import { useOptimistic, useRef, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { saveStop, deleteStop, moveStop, setStopDone } from '@/app/(app)/plan/actions';
import { headline } from './headline';
import s from './DayBoard.module.css';

export type StopView = { id: string; title: string; notes: string | null; start_time: string | null; label: string | null; done_at: string | null; map_query: string | null };

const mapsUrl = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q + ', Japan')}`;

export function StopList({ dayId, stops }: { dayId: string; stops: StopView[] }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [editing, setEditing] = useState<StopView | 'new' | null>(null);
  const [error, setError] = useState('');
  const sheet = useRef<HTMLDialogElement>(null);
  const [view, setView] = useOptimistic(stops, (cur, change: { id: string; done?: boolean; dir?: -1 | 1; remove?: boolean }) => {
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

  const run = (fn: () => Promise<{ ok: boolean; error?: string }>, optimistic?: Parameters<typeof setView>[0], after?: () => void) =>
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

  const open = (st: StopView | 'new') => {
    setError('');
    setEditing(st);
    sheet.current?.showModal();
  };
  const close = () => {
    sheet.current?.close();
    setEditing(null);
  };

  const cur = editing && editing !== 'new' ? editing : null;

  return (
    <>
      <ol className={s.stops}>
        {view.map((st, i) => {
          const { head, rest } = headline(st.title, st.notes);
          const done = Boolean(st.done_at);
          return (
            <li key={st.id} className={s.stop} data-done={done || undefined}>
              <button className={s.check} aria-label={done ? `Mark “${st.title}” not done` : `Mark “${st.title}” done`} aria-pressed={done}
                onClick={() => run(() => setStopDone(st.id, !done), { id: st.id, done: !done })}>
                {done ? '✓' : ''}
              </button>
              <button className={s.stopBody} onClick={() => open(st)} aria-label={`Edit ${st.title}`}>
                <span className={s.time}>{st.start_time ?? st.label ?? ''}</span>
                <span className={s.stopTitle}>{head}</span>
                {rest && <span className={s.notes}>{rest}</span>}
              </button>
              <div className={s.side}>
                {st.map_query && <a className={s.iconBtn} href={mapsUrl(st.map_query)} target="_blank" rel="noreferrer" aria-label={`Directions to ${st.map_query}`}>↗</a>}
                <button className={s.iconBtn} disabled={i === 0 || pending} aria-label="Move up" onClick={() => run(() => moveStop(st.id, dayId, -1), { id: st.id, dir: -1 })}>↑</button>
                <button className={s.iconBtn} disabled={i === view.length - 1 || pending} aria-label="Move down" onClick={() => run(() => moveStop(st.id, dayId, 1), { id: st.id, dir: 1 })}>↓</button>
              </div>
            </li>
          );
        })}
      </ol>
      <button className={s.add} onClick={() => open('new')}>＋ Add a stop</button>
      {error && !editing && <p role="alert" className={s.error}>{error}</p>}

      <dialog ref={sheet} className={s.sheet} onClose={() => setEditing(null)} onClick={(e) => e.target === sheet.current && close()}>
        {editing && (
          <form
            key={cur?.id ?? 'new'}
            className={s.form}
            onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              const input = { title: String(f.get('title')), time: String(f.get('time')), notes: String(f.get('notes')) };
              run(() => saveStop(cur?.id ?? null, dayId, input), undefined, close);
            }}
          >
            <h2 className={s.sheetTitle}>{cur ? 'Edit stop' : 'New stop'}</h2>
            <label className={s.label}>Time <span className={s.hint}>like 9:30, 7pm, or a word like Dinner</span>
              <input name="time" className={s.input} defaultValue={cur?.start_time ?? cur?.label ?? ''} autoComplete="off" />
            </label>
            <label className={s.label}>What
              <input name="title" className={s.input} defaultValue={cur?.title ?? ''} required autoFocus={!cur} />
            </label>
            <label className={s.label}>Notes
              <textarea name="notes" className={s.textarea} rows={5} defaultValue={cur?.notes ?? ''} />
            </label>
            {error && <p role="alert" className={s.error}>{error}</p>}
            <div className={s.row}>
              {cur && (
                <button type="button" className={s.danger} disabled={pending}
                  onClick={() => confirmDelete(cur) && run(() => deleteStop(cur.id), { id: cur.id, remove: true }, close)}>Delete</button>
              )}
              <span className={s.grow} />
              <button type="button" className={s.ghost} onClick={close}>Cancel</button>
              <button className={s.primary} disabled={pending}>{pending ? 'Saving…' : 'Save'}</button>
            </div>
          </form>
        )}
      </dialog>
    </>
  );
}

function confirmDelete(st: StopView) {
  return window.confirm(`Delete “${st.title}”?`);
}
