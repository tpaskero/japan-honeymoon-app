'use client';
import { useRef, useState } from 'react';
import { useFocus } from '@/lib/maps/focus';
import s from './print.module.css';

/**
 * The plan's paper sheet. On phones it floats over the full-screen map and snaps between
 * peek, half and full: drag the top edge (or tap it) to move it; only the sheet's inside scrolls.
 * On laptops it is a plain column in the right-hand panel.
 */
const SNAPS = { peek: 0.68, half: 0.45, full: 0.06 } as const; // fraction of the screen hidden above the sheet's top
type Snap = keyof typeof SNAPS;
const ORDER: Snap[] = ['full', 'half', 'peek'];

export function Sheet({ children, className, header, start = 'half' }: { children: React.ReactNode; className?: string; header?: React.ReactNode; start?: Snap }) {
  const [snap, setSnap] = useState<Snap>(start);
  const [drag, setDrag] = useState<number | null>(null);
  const from = useRef<{ y: number; top: number; moved: boolean } | null>(null);
  const focus = useFocus();

  // A tapped map pin brings the sheet down so the map and the picked stop are both in view.
  const picked = focus?.selectedBy === 'map' ? focus.selected : null;
  const [seen, setSeen] = useState(picked);
  if (picked !== seen) {
    setSeen(picked);
    if (picked && snap === 'full') setSnap('half');
  }

  const topFor = (k: Snap) => SNAPS[k] * window.innerHeight;
  const onDown = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest('a,button:not([data-grab]),input,textarea')) return;
    from.current = { y: e.clientY, top: topFor(snap), moved: false };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onMove = (e: React.PointerEvent) => {
    const f = from.current;
    if (!f) return;
    const dy = e.clientY - f.y;
    if (Math.abs(dy) > 4) f.moved = true;
    if (f.moved) setDrag(Math.max(topFor('full'), Math.min(topFor('peek'), f.top + dy)));
  };
  const onUp = () => {
    const f = from.current;
    from.current = null;
    if (!f) return;
    if (!f.moved) {
      setSnap(snap === 'full' ? 'half' : snap === 'half' ? 'full' : 'half');
      return;
    }
    const at = drag ?? f.top;
    setDrag(null);
    setSnap(ORDER.reduce((best, k) => (Math.abs(topFor(k) - at) < Math.abs(topFor(best) - at) ? k : best), ORDER[0]));
  };

  const style = { '--sheet-top': drag != null ? `${drag}px` : `${SNAPS[snap] * 100}dvh` } as React.CSSProperties;
  return (
    <section className={className ? `${s.sheet} ${className}` : s.sheet} style={style} data-snap={snap} data-dragging={drag != null || undefined}>
      <div className={s.sheetHead} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}>
        <button type="button" data-grab className={s.grab} onClick={(e) => e.preventDefault()}
          aria-label={snap === 'full' ? 'Show more map' : 'Show more of the plan'} />
        {header}
      </div>
      <div className={s.sheetBody}>{children}</div>
    </section>
  );
}
