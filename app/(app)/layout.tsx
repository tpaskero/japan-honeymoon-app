import { ActiveTabBar } from '@/components/nav/ActiveTabBar';
import styles from './shell.module.css';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.shell}>
      <div className={styles.map} aria-hidden="true" />
      <main className={styles.content}>{children}</main>
      <ActiveTabBar />
    </div>
  );
}
