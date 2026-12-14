import { Suspense } from 'react';
import { DayBoard } from '@/components/plan/DayBoard';
import { SkyHead } from '@/components/print/SkyHead';

export const metadata = { title: 'Trip · Honeymoon' };

export default function Page({ searchParams }: { searchParams: Promise<{ day?: string }> }) {
  return (
    <Suspense fallback={<SkyHead place="Our trip" line="Dec 10 – 26" />}>
      <DayBoard searchParams={searchParams} />
    </Suspense>
  );
}
