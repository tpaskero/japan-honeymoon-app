import { ActiveTabBar } from '@/components/nav/ActiveTabBar';
import { TopBar } from '@/components/nav/TopBar';
import { MapBackground } from '@/components/map/MapBackground';
import { OfflineReady } from '@/components/OfflineReady';
import styles from './shell.module.css';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.shell}>
      <TopBar />
      <div className={styles.map} role="region" aria-label="Map"><MapBackground /></div>
      <main className={styles.content}>{children}</main>
      <ActiveTabBar />
      <OfflineReady />
    </div>
  );
}
