'use client';
import { usePathname } from 'next/navigation';
import { TABS, TabBar, type TabHref } from './TabBar';

export function ActiveTabBar() {
  const path = usePathname();
  const active = TABS.find((t) => path === t.href || path.startsWith(t.href + '/'))?.href ?? null;
  return <TabBar active={active as TabHref | null} />;
}
