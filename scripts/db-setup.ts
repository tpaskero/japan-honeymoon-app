/**
 * Runs during the Vercel build (the build can reach Supabase; the dev container can't).
 * 1. Applies new SQL files from supabase/migrations, once each.
 * 2. Makes sure each ALLOWED_EMAILS person has a login and a members row.
 * Safe to run on every deploy. Skips quietly when the database isn't connected.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { Client } from 'pg';
import { createClient } from '@supabase/supabase-js';
import { pendingMigrations, memberList, stripSslMode } from '../lib/setup/plan';

async function main() {
  const dbUrl = process.env.POSTGRES_URL_NON_POOLING;
  if (!dbUrl) {
    console.log('[db-setup] No database connected; skipping.');
    return;
  }
  const db = new Client({ connectionString: stripSslMode(dbUrl), ssl: /sslmode=disable/.test(dbUrl) ? false : { rejectUnauthorized: false } });
  await db.connect();
  try {
    await db.query('create schema if not exists app_private');
    await db.query('create table if not exists app_private.migrations (name text primary key, applied_at timestamptz not null default now())');
    // Serialize concurrent builds (production + preview at once).
    await db.query('select pg_advisory_lock(727001)');

    const dir = join(process.cwd(), 'supabase/migrations');
    const applied = (await db.query<{ name: string }>('select name from app_private.migrations')).rows.map((r) => r.name);
    for (const file of pendingMigrations(readdirSync(dir), applied)) {
      console.log(`[db-setup] Applying ${file}`);
      await db.query('begin');
      try {
        await db.query(readFileSync(join(dir, file), 'utf8'));
        await db.query('insert into app_private.migrations (name) values ($1)', [file]);
        await db.query('commit');
      } catch (e) {
        await db.query('rollback');
        throw e;
      }
    }

    const members = memberList(process.env.ALLOWED_EMAILS, process.env.MEMBER_NAMES);
    const url = process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL;
    const secret = process.env.SUPABASE_SECRET_KEY ?? process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (members.length && url && secret) {
      const admin = createClient(url, secret, { auth: { persistSession: false, autoRefreshToken: false } });
      for (const m of members) {
        let id = (await db.query<{ id: string }>('select id from auth.users where lower(email) = $1', [m.email])).rows[0]?.id;
        if (!id) {
          const { data, error } = await admin.auth.admin.createUser({ email: m.email, email_confirm: true });
          if (error) throw error;
          id = data.user.id;
          console.log(`[db-setup] Created login for ${m.name}`);
        }
        await db.query(
          'insert into public.members (user_id, email, name) values ($1, $2, $3) on conflict (user_id) do update set email = excluded.email, name = excluded.name',
          [id, m.email, m.name],
        );
      }
      console.log(`[db-setup] ${members.length} members ready`);
    }
    await db.query('select pg_advisory_unlock(727001)');
  } finally {
    await db.end();
  }
}

main().catch((e) => {
  console.error('[db-setup] Failed:', e instanceof Error ? e.message : e);
  process.exit(1);
});
