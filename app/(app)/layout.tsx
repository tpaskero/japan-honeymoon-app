import { ActiveTabBar } from '@/components/nav/ActiveTabBar';
import { MapBackground } from '@/components/map/MapBackground';
import { OfflineReady } from '@/components/OfflineReady';
import styles from './shell.module.css';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.shell}>
      <div className={styles.map} aria-hidden="true"><MapBackground /></div>
      <main className={styles.content}>{children}</main>
      <ActiveTabBar />
      <OfflineReady />
    </div>
  );
}
