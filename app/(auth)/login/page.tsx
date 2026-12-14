import type { Metadata } from 'next';
import { Suspense } from 'react';
import { supabaseEnv } from '@/lib/supabase/env';
import { GlassPanel } from '@/components/glass/GlassPanel';
import { LoginForm } from './LoginForm';
import s from './login.module.css';

export const metadata: Metadata = { title: 'Sign in · Honeymoon' };
export default function LoginPage() {
  const ready = supabaseEnv() !== null;
  return (
    <main className={s.page}>
      <GlassPanel className={s.card}>
        <div className={s.mark} aria-hidden>⛩️</div>
        <h1 className={s.title}>Japan, Dec 2027</h1>
        <p className={s.sub}>Trent &amp; Lindsey’s honeymoon</p>
        {ready ? <Suspense><LoginForm /></Suspense> : <p className={s.note}>The trip database is being connected. Check back soon.</p>}
      </GlassPanel>
    </main>
  );
}
