# Layouts
App shell: full-screen map layer (placeholder; MapLibre 3D map planned) behind content, glass tab bar fixed at bottom.

### `app/layout.tsx`
```tsx
import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Honeymoon',
  description: 'Trent and Lindsey in Japan, December 2027',
  appleWebApp: { capable: true, title: 'Honeymoon', statusBarStyle: 'black-translucent' },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f5f5f7' },
    { media: '(prefers-color-scheme: dark)', color: '#000000' },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
```

### `app/(app)/layout.tsx`
```tsx
import { ActiveTabBar } from '@/components/nav/ActiveTabBar';
import styles from './shell.module.css';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.shell}>
      <div className={styles.map} aria-hidden="true" />
      <main className={styles.content}>{children}</main>
      <ActiveTabBar />
    </div>
  );
}
```

### `app/(app)/shell.module.css`
```css
.shell{min-height:100dvh;position:relative}
.map{position:fixed;inset:0;z-index:0;background:light-dark(#ece7df,#14171d)}
.content{position:relative;z-index:1;padding:max(16px,env(safe-area-inset-top)) max(16px,env(safe-area-inset-right)) 120px max(16px,env(safe-area-inset-left));max-width:1240px;margin:0 auto}
```

### `components/nav/TabBar.tsx`
```tsx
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
```

### `components/nav/TabBar.module.css`
```css
.bar{position:fixed;z-index:20;left:50%;translate:-50% 0;bottom:max(12px,env(safe-area-inset-bottom));display:flex;gap:2px;padding:6px;border-radius:999px;width:min(560px,calc(100% - 20px))}
.tab{flex:1 1 0;min-width:0;min-height:52px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;border-radius:999px;color:var(--ink);text-decoration:none;font-size:11px;font-weight:600;line-height:1.1;text-align:center;-webkit-tap-highlight-color:transparent}
.tab span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
.tab svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.tab[aria-current=page]{color:var(--accent);background:linear-gradient(180deg,light-dark(#fff,rgba(255,255,255,.3)),light-dark(rgba(255,255,255,.6),rgba(255,255,255,.1)));box-shadow:inset 0 1px 0 light-dark(#fff,rgba(255,255,255,.45)),0 4px 14px rgba(0,0,0,.14)}
.tab:focus-visible{outline:3px solid var(--blue);outline-offset:2px}
```

### `components/nav/ActiveTabBar.tsx`
```tsx
'use client';
import { usePathname } from 'next/navigation';
import { TABS, TabBar, type TabHref } from './TabBar';

export function ActiveTabBar() {
  const path = usePathname();
  const active = TABS.find((t) => path === t.href || path.startsWith(t.href + '/'))?.href ?? null;
  return <TabBar active={active as TabHref | null} />;
}
```
