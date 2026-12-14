import { GlassPanel } from '@/components/glass/GlassPanel';

export const metadata = { title: 'Do · Honeymoon' };

export default function Page() {
  return (
    <GlassPanel as="section" style={{ borderRadius: 32, padding: 20 }}>
      <h1>Do</h1>
    </GlassPanel>
  );
}
