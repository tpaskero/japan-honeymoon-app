import { placeKanji } from '@/lib/plan/print';
import s from './print.module.css';

/** The bokashi sky band at the top of a screen: place, one meta line, and the vertical name slip. */
export function SkyHead({ place, line, slipPlace, slipSub, actions, tall }: {
  place: string; line?: string; slipPlace?: string | null; slipSub?: string; actions?: React.ReactNode; tall?: boolean;
}) {
  return (
    <header className={s.sky} data-tall={tall || undefined}>
      <div className={s.skyText}>
        <h1 className={s.place}>{place}</h1>
        {line && <p className={s.skyLine}>{line}</p>}
        {actions && <div className={s.skyActions}>{actions}</div>}
      </div>
      <div className={s.slip} aria-hidden="true">
        {placeKanji(slipPlace ?? place)}
        {slipSub && <small>{slipSub}</small>}
      </div>
    </header>
  );
}

export function Sheet({ children, grab = true, className }: { children: React.ReactNode; grab?: boolean; className?: string }) {
  return (
    <section className={className ? `${s.sheet} ${className}` : s.sheet}>
      {grab && <div className={s.grab} aria-hidden="true" />}
      {children}
    </section>
  );
}
