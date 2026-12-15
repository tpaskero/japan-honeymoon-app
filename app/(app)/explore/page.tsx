import { Suspense } from 'react';
import { SkyHead } from '@/components/print/SkyHead';
import { ExploreBoard } from '@/components/explore/ExploreBoard';

export const metadata = { title: 'Explore · Honeymoon' };

export default function Page({ searchParams }: { searchParams: Promise<{ city?: string; near?: string }> }) {
  return (
    <Suspense fallback={<SkyHead place="Explore" line="Saved places" />}>
      <ExploreBoard searchParams={searchParams} />
    </Suspense>
  );
}
