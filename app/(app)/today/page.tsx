import { Suspense } from 'react';
import { TodayView } from '@/components/today/TodayView';
import { SkyHead } from '@/components/print/SkyHead';

export const metadata = { title: 'Today · Honeymoon' };

export default function Page({ searchParams }: { searchParams: Promise<{ preview?: string }> }) {
  return (
    <Suspense fallback={<SkyHead place="Today" />}>
      <TodayView searchParams={searchParams} />
    </Suspense>
  );
}
