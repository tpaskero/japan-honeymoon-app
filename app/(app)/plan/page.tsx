import { Suspense } from 'react';
import { DayBoard } from '@/components/plan/DayBoard';
import { GlassPanel } from '@/components/glass/GlassPanel';

export const metadata = { title: 'Plan · Honeymoon' };

export default function Page({ searchParams }: { searchParams: Promise<{ day?: string }> }) {
  return (
    <Suspense fallback={<GlassPanel as="section" style={{ borderRadius: 32, padding: 20 }}><h1>Plan</h1></GlassPanel>}>
      <DayBoard searchParams={searchParams} />
    </Suspense>
  );
}
