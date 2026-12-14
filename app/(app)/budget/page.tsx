import { GlassPanel } from '@/components/glass/GlassPanel';

export const metadata = { title: 'Budget · Honeymoon' };

export default function Page() {
  return (
    <GlassPanel as="section" style={{ borderRadius: 32, padding: 20 }}>
      <h1>Budget</h1>
    </GlassPanel>
  );
}
