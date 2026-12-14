import Link from 'next/link';
import { GlassPanel } from '@/components/glass/GlassPanel';
import styles from './TabBar.module.css';

export type TabHref = '/today' | '/plan' | '/food' | '/do' | '/budget' | '/more';

export const TABS: readonly { href: TabHref; label: string; icon: string }[] = [
  { href: '/today', label: 'Today', icon: 'M12 3v2m0 14v2M3 12h2m14 0h2M6 6l1.5 1.5M16.5 16.5 18 18M6 18l1.5-1.5M16.5 7.5 18 6M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z' },
  { href: '/plan', label: 'Plan', icon: 'M4 5h16v15H4zM4 9h16M8 3v4m8-4v4' },
  { href: '/food', label: 'Food & Drink', icon: 'M7 3v8a2 2 0 0 0 4 0V3M9 11v10M17 3c-2 2-2 6 0 8v10' },
  { href: '/do', label: 'Do', icon: 'M4 20h16M6 20V10m12 10V10M3 7h18M5 4h14l-2 3H7z' },
  { href: '/budget', label: 'Budget', icon: 'M3 7h18v12H3zM3 11h18M16 15h2' },
  { href: '/more', label: 'More', icon: 'M5 12h.01M12 12h.01M19 12h.01' },
];

export function TabBar({ active }: { active: TabHref | null }) {
  return (
    <GlassPanel as="nav" className={styles.bar} aria-label="Sections">
      {TABS.map((t) => (
        <Link key={t.href} href={t.href} className={styles.tab} aria-current={t.href === active ? 'page' : undefined}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d={t.icon} /></svg>
          <span>{t.label}</span>
        </Link>
      ))}
    </GlassPanel>
  );
}
