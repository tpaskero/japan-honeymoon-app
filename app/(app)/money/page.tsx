import { Placeholder } from '@/components/print/Placeholder';

export const metadata = { title: 'Money · Honeymoon' };

export default function Page() {
  return <Placeholder place="Money" line="Cash budget $9,000 · points tracked apart" title="Budget, coming next"
    body="Cash spent against the budget, points tallied separately, and today's yen rate." />;
}
