import { GlassPanel } from '@/components/glass/GlassPanel';

export const metadata = { title: 'Food & Drink · Honeymoon' };

export default function Page() {
  return (
    <GlassPanel as="section" style={{ borderRadius: 32, padding: 20 }}>
      <h1>Food & Drink</h1>
    </GlassPanel>
  );
}
