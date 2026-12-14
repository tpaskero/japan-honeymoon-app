import { KIND_INFO, type Kind } from '@/lib/plan/kinds';
import s from './StopList.module.css';

/** Small coloured label for a stop's kind: "🍜 Food". */
export function KindTag({ kind }: { kind: Kind | null }) {
  if (!kind) return null;
  const k = KIND_INFO[kind];
  return <span className={s.kind} style={{ '--k': k.color } as React.CSSProperties}><span aria-hidden="true">{k.glyph}</span>{k.label}</span>;
}
