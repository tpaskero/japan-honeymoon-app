import Link from 'next/link';
import styles from './TabBar.module.css';

export type TabHref = '/today' | '/trip' | '/explore' | '/quests' | '/money';

const I = {
  today: <><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4" /><circle cx="12" cy="12" r="4" /></>,
  trip: <path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14" />,
  explore: <><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></>,
  quests: <><path d="M12 3 4 7v5c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V7l-8-4z" /><path d="m9 12 2 2 4-4" /></>,
  money: <><rect x="3" y="6" width="18" height="13" rx="2" /><path d="M3 10h18M16 15h2" /></>,
};

export const TABS: readonly { href: TabHref; label: string; icon: keyof typeof I }[] = [
  { href: '/today', label: 'Today', icon: 'today' },
  { href: '/trip', label: 'Trip', icon: 'trip' },
  { href: '/explore', label: 'Explore', icon: 'explore' },
  { href: '/quests', label: 'Quests', icon: 'quests' },
  { href: '/money', label: 'Money', icon: 'money' },
];

export function TabIcon({ name, size = 22 }: { name: keyof typeof I; size?: number }) {
  return <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{I[name]}</svg>;
}

export function TabBar({ active }: { active: TabHref | null }) {
  return (
    <nav className={styles.bar} aria-label="Sections">
      {TABS.map((t) => (
        <Link key={t.href} href={t.href} className={styles.tab} aria-current={t.href === active ? 'page' : undefined}>
          <svg viewBox="0 0 24 24" aria-hidden="true">{I[t.icon]}</svg>
          <span>{t.label}</span>
        </Link>
      ))}
    </nav>
  );
}
