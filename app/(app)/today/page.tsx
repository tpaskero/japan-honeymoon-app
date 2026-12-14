import { Suspense } from 'react';
import { TodayView } from '@/components/today/TodayView';
import { GlassPanel } from '@/components/glass/GlassPanel';

export const metadata = { title: 'Today · Honeymoon' };

export default function Page() {
  return (
    <Suspense fallback={<GlassPanel as="section" style={{ borderRadius: 32, padding: 20 }}><h1>Today</h1></GlassPanel>}>
      <TodayView />
    </Suspense>
  );
}
