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
import legacy from '../seed/legacy.json';
import { transform, type Legacy } from '../seed/transform';
import savedPlaces from '../seed/places.json';
import { guessKind } from '../lib/plan/kinds';

type SavedPlace = { name: string; city: string; area: string | null; score: number | null; star: boolean; ratings: string | null; hours: string | null; what: string | null; tip: string | null; section: string; kind: string | null };

/** Loads the places from our scouting lists, only into an empty places table. */
async function seedPlacesIfEmpty(db: Client) {
  const { rows } = await db.query<{ n: number }>('select count(*)::int as n from public.places');
  if (rows[0].n > 0) return;
  const list = savedPlaces as SavedPlace[];
  await db.query('begin');
  try {
    for (const p of list) {
      const guess = guessKind(p.name, `${p.what ?? ''} ${p.tip ?? ''}`);
      // "Things to do" are sights, shows or experiences, even when the name mentions a street of shops.
      const kind = p.kind ?? (p.section === 'Things to do' ? (guess === 'show' || guess === 'experience' ? guess : 'sight') : guess ?? 'food');
      const notes = [p.what, p.tip].filter(Boolean).join(' · ') || null;
      await db.query(
        'insert into public.places (name, category, city, area, neighborhood, score, star, ratings, hours, notes, map_query, source) values ($1,$2,$3,$4,$4,$5,$6,$7,$8,$9,$10,$11)',
        [p.name, kind, p.city, p.area, p.score, p.star, p.ratings, p.hours, notes, `${p.name}${p.area ? `, ${p.area.split('(')[0].trim()}` : ''}`, 'scouting list'],
      );
    }
    await db.query('commit');
    console.log(`[db-setup] Imported ${list.length} saved places`);
  } catch (e) {
    await db.query('rollback');
    throw e;
  }
}

/** Loads the trip from the old site, only into an empty database, so edits are never overwritten. */
async function seedIfEmpty(db: Client) {
  const { rows } = await db.query<{ n: number }>('select count(*)::int as n from public.days');
  if (rows[0].n > 0) return;
  const t = transform(legacy as unknown as Legacy);
  await db.query('begin');
  try {
    const dayId = new Map<string, string>();
    for (const d of t.days) {
      const r = await db.query<{ id: string }>(
        'insert into public.days (slug, date, city, base, title, energy, sleep, notes) values ($1,$2,$3,$4,$5,$6,$7,$8) returning id',
        [d.slug, d.date, d.city, d.base, d.title, d.energy, d.sleep, d.notes],
      );
      dayId.set(d.slug, r.rows[0].id);
    }
    for (const s of t.stops)
      await db.query(
        'insert into public.stops (slug, day_id, title, start_time, label, position, notes, map_query) values ($1,$2,$3,$4,$5,$6,$7,$8)',
        [s.slug, dayId.get(s.day_slug), s.title, s.start_time, s.label, s.position, s.notes, s.map_query],
      );
    for (const b of t.bookings)
      await db.query(
        'insert into public.bookings (slug, title, status, opens_on, opens_label, notes) values ($1,$2,$3,$4,$5,$6)',
        [b.slug, b.title, b.status, b.opens_on, b.opens_label, b.notes],
      );
    for (const q of t.quests)
      await db.query('insert into public.quests (slug, title, points, day_id) values ($1,$2,$3,$4)', [
        q.slug, q.title, q.points, q.day_slug ? dayId.get(q.day_slug) : null,
      ]);
    await db.query('commit');
    console.log(`[db-setup] Imported ${t.days.length} days, ${t.stops.length} stops, ${t.bookings.length} bookings, ${t.quests.length} quests`);
  } catch (e) {
    await db.query('rollback');
    throw e;
  }
}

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

    await seedIfEmpty(db);
    await seedPlacesIfEmpty(db);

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
