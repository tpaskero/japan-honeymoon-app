import { normalizeEmail } from '@/lib/auth/allowed';

/** Migration files not yet applied, in filename order. */
export function pendingMigrations(files: string[], applied: string[]): string[] {
  const done = new Set(applied);
  return files.filter((f) => f.endsWith('.sql') && !done.has(f)).sort();
}

/** Pairs ALLOWED_EMAILS with MEMBER_NAMES (same order). Falls back to the email's first part. */
export function memberList(allowed: string | undefined, names: string | undefined): { email: string; name: string }[] {
  const emails = (allowed ?? '').split(',').map(normalizeEmail).filter(Boolean);
  const ns = (names ?? '').split(',').map((n) => n.trim());
  return emails.map((email, i) => ({ email, name: ns[i] || email.split('@')[0] }));
}

/** node-pg treats sslmode=require as full verification, which Supabase's pooler cert fails; we pass ssl options ourselves. */
export function stripSslMode(url: string): string {
  const u = new URL(url);
  u.searchParams.delete('sslmode');
  u.searchParams.delete('supa');
  return u.toString();
}
