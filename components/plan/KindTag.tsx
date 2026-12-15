import { KIND_INFO, type Kind } from '@/lib/plan/kinds';
import { Icon } from '@/components/print/Icon';
import s from './StopList.module.css';

/** Small label for a stop's kind: its line icon in the kind's colour, then the name. */
export function KindTag({ kind }: { kind: Kind | null }) {
  if (!kind) return null;
  const k = KIND_INFO[kind];
  return <span className={s.kind} style={{ '--k': k.color } as React.CSSProperties}><Icon name={k.icon} size={14} />{k.label}</span>;
}
