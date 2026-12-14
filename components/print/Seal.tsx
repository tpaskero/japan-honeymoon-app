import type { Seal as State } from '@/lib/plan/print';
import s from './print.module.css';

/** The numbered stamp for a stop: ink outline upcoming, vermilion outline next, filled and tilted when done. */
export function Seal({ n, state, size = 'md' }: { n: number; state: State; size?: 'sm' | 'md' | 'lg' }) {
  return <span className={s.seal} data-state={state} data-size={size} aria-hidden="true">{n}</span>;
}
