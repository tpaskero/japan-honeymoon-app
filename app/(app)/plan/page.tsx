import { GlassPanel } from '@/components/glass/GlassPanel';

export const metadata = { title: 'Plan · Honeymoon' };

export default function Page() {
  return (
    <GlassPanel as="section" style={{ borderRadius: 32, padding: 20 }}>
      <h1>Plan</h1>
    </GlassPanel>
  );
}
