'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { createBrowserClient } from '@/lib/supabase/browser';

/** Re-renders when the other person changes the plan, so both phones stay in step. */
export function LiveRefresh({ tables }: { tables: string[] }) {
  const router = useRouter();
  useEffect(() => {
    const sb = createBrowserClient();
    let timer: ReturnType<typeof setTimeout> | undefined;
    const ch = sb.channel('plan-live');
    for (const table of tables)
      ch.on('postgres_changes', { event: '*', schema: 'public', table }, () => {
        clearTimeout(timer);
        timer = setTimeout(() => router.refresh(), 400);
      });
    ch.subscribe();
    const onFocus = () => document.visibilityState === 'visible' && router.refresh();
    document.addEventListener('visibilitychange', onFocus);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', onFocus);
      sb.removeChannel(ch);
    };
  }, [router, tables]);
  return null;
}
