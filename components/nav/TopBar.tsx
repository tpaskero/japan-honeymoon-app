'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { TABS, TabIcon } from './TabBar';
import s from './TopBar.module.css';

/** Laptop header: title, the same five tabs, and who's planning. Hidden on phones (the floating tab bar is used there). */
export function TopBar() {
  const path = usePathname();
  return (
    <header className={s.top}>
      <Link href="/today" className={s.brand}>Trent &amp; Lindsey in Japan</Link>
      <nav className={s.tabs} aria-label="Sections">
        {TABS.map((t) => (
          <Link key={t.href} href={t.href} className={s.tab} aria-current={path === t.href || path.startsWith(t.href + '/') ? 'page' : undefined}>
            <TabIcon name={t.icon} size={18} />{t.label}
          </Link>
        ))}
      </nav>
      <Link href="/more" className={s.people} aria-label="More: bookings, phrases, settings">
        <i style={{ background: 'var(--city-tokyo)' }}>T</i><i style={{ background: 'var(--city-shibu)' }}>L</i>
      </Link>
    </header>
  );
}
