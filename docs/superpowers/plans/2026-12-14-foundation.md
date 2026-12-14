# Honeymoon App: Step 1 Foundation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A deployed, private, installable web app where Trent and Lindsey sign in, see their real trip (16 nights, Dec 10–26, 2027) imported from the existing site, and move between six glass tabs over a live 3D map.

**Architecture:** Next.js App Router on Vercel Hobby. Supabase (Postgres, Auth, Realtime, Storage) holds all shared data, with row-level security limiting every table to two member accounts. Trip data is extracted once from the legacy site's inline arrays into a typed seed and upserted idempotently. The map is MapLibre GL rendering our own Overture-derived data, starting with the Asakusa area proven in the mockups.

**Tech Stack:** Next.js 16 (App Router, TypeScript, React 19), @supabase/supabase-js + @supabase/ssr, MapLibre GL JS 5.24.1, Vitest + Testing Library, Playwright (smoke), zod.

**Spec:** Claude Doc "Honeymoon app design", https://claude.ai/artifact/Nk4bzWc4nQfuvyTjPDHjGJ (rev 20, approved Dec 13, 2026).

## Global Constraints

- Exactly two users: Trent and Lindsey. Nobody else can read or write anything, enforced in the database (RLS), not just the app.
- $0 a month: Vercel Hobby, Supabase free (500 MB DB, 1 GB storage). No paid map service.
- Trip window: leave Denver Thu Dec 9, 2027; land Fri Dec 10; fly home Sun Dec 26, 2027. Route: Tokyo-Asakusa 3 (Dec 10–13), Shibu Onsen 1 (Dec 13–14), Kanazawa day stop (Dec 14), Kyoto 4 (Dec 14–18), Osaka 3 (Dec 18–21), Hakone 1 (Dec 21–22), Tokyo-Shibuya 4 (Dec 22–26).
- All trip dates and stop times are Japan local time (Asia/Tokyo), whatever the phone's time zone.
- Six tabs, in order: Today · Plan · Food & Drink · Do · Budget · More.
- Look: iOS 26 style glass (glossy top edge, inner glow, blur 28px saturate 230%), system font stack `-apple-system, BlinkMacSystemFont, "SF Pro Text", Inter, system-ui, sans-serif`, Apple system colors, vermilion accent `#e5402b` light / `#ff5a45` dark. Follows the phone's light or dark mode.
- Today view loads in under 2 seconds on 4G. Map at least 30 fps on an iPhone 13.
- No surprises feature. No passport numbers or payment cards stored, ever.
- Map credits "© OpenStreetMap contributors, Overture Maps Foundation" always visible on the map.

## Review Focus

1. **A stranger enters their email on the sign-in screen.** Expected: no account is created, no code is sent, same neutral message as success. (Task 3)
2. **Sign-in from the home-screen app on iPhone.** A magic link opens Safari, not the installed app, so the user never gets signed in there. Expected: sign-in uses a 6-digit emailed code typed into the app. (Task 3)
3. **Phone still on Denver time before the trip.** Expected: Dec 13 is still Dec 13 and the 7:00 Senso-ji stop still shows 7:00, not converted. (Task 2)
4. **Seed run twice, or after the users edited something.** Expected: no duplicates, and user edits to seeded rows are not overwritten. (Task 4)
5. **Both phones edit different stops on the same day at once.** Expected: both edits survive; writes are per row, never a whole-day overwrite. (Task 2)

---

## File Structure

```
app/
  layout.tsx                 root layout, theme, manifest link
  (auth)/login/page.tsx      email + 6-digit code sign-in
  (app)/layout.tsx           map background + TabBar, auth-gated
  (app)/today/page.tsx  plan/  food/  do/  budget/  more/   (placeholders listing seeded data)
  page.tsx                   redirect to defaultTab()
  manifest.ts                PWA manifest
middleware.ts                session refresh + redirect to /login
lib/
  trip-time.ts               Japan-time helpers, trip window, defaultTab
  supabase/server.ts         server client (cookies)
  supabase/browser.ts        browser client
  auth/allowed.ts            isAllowedEmail
  data/types.ts              row types mirroring the schema
  data/queries.ts            getDays, getDay, getPlaces
components/
  glass/GlassPanel.tsx  glass/glass.module.css
  nav/TabBar.tsx
  map/TripMap.tsx            MapLibre wrapper, client only
supabase/migrations/0001_init.sql   schema + RLS
seed/legacy.json             extracted arrays (generated, committed)
seed/transform.ts            legacy -> rows
scripts/extract-legacy.ts    reads old index.html, writes seed/legacy.json
scripts/seed.ts              upserts rows with the service role key
scripts/invite.ts            creates the two users
public/map/asakusa/*.json    map data copied from the mockups
tests/  (mirrors lib/, components/, seed/)
```

### Task 1: Project skeleton and glass shell

**Files:**
- Create: `package.json`, `next.config.ts`, `tsconfig.json`, `vitest.config.ts`, `app/layout.tsx`, `app/(app)/layout.tsx`, the six tab pages, `components/glass/GlassPanel.tsx`, `components/glass/glass.module.css`, `components/nav/TabBar.tsx`, `app/manifest.ts`
- Test: `tests/components/TabBar.test.tsx`, `tests/app/manifest.test.ts`

**Interfaces:**
- Produces: `TABS: readonly {href: '/today'|'/plan'|'/food'|'/do'|'/budget'|'/more'; label: string}[]` exported from `components/nav/TabBar.tsx`; `<GlassPanel as?: 'div'|'section'|'nav'; className?: string>` wrapper.

- [ ] **Step 1: Scaffold** with `npx create-next-app@latest . --ts --app --eslint --no-tailwind --src-dir=false --import-alias "@/*" --yes`, add vitest, @testing-library/react, jsdom.
- [ ] **Step 2: Write failing tests**

```tsx
test('TabBar shows six tabs in order', () => {
  render(<TabBar active="/plan" />);
  expect(screen.getAllByRole('link').map(a => a.textContent))
    .toEqual(['Today','Plan','Food & Drink','Do','Budget','More']);
});
test('active tab is marked', () => {
  render(<TabBar active="/budget" />);
  expect(screen.getByRole('link', {name: 'Budget'})).toHaveAttribute('aria-current', 'page');
});
test('manifest installs standalone', () => {
  const m = manifest();
  expect(m.display).toBe('standalone'); expect(m.name).toBe('Honeymoon'); expect(m.start_url).toBe('/');
});
```

- [ ] **Step 3: Run** `npx vitest run tests/components tests/app` → FAIL (modules missing).
- [ ] **Step 4: Implement** TabBar (bottom glass bar, 44px targets, `aria-current`), GlassPanel (CSS from mockup v2 `.glass` rule in `/mnt/project-files/honeymoon-site/mockups/index.html`), manifest (name "Honeymoon", theme `#e5402b`, icons 192/512 PNG generated from a vermilion torii mark).
- [ ] **Step 5: Run** the same command → PASS. `npm run build` succeeds.
- [ ] **Step 6: Commit** `git commit -m "Add app skeleton, glass shell and tab bar"`

### Task 2: Japan-time helpers and schema

**Files:**
- Create: `lib/trip-time.ts`, `supabase/migrations/0001_init.sql`, `lib/data/types.ts`
- Test: `tests/lib/trip-time.test.ts`

**Interfaces:**
- Produces: `TRIP = {start: '2027-12-10', end: '2027-12-26', leaveDenver: '2027-12-09'}`; `japanDate(d: Date): string` (YYYY-MM-DD in Asia/Tokyo); `isTripActive(now: Date): boolean` (true from 2027-12-09T00:00-07:00 to 2027-12-27T00:00+09:00); `defaultTab(now: Date): '/today'|'/plan'`; `formatStopTime(hhmm: string): string` (returns as stored, never converted).
- Schema tables (all with `id uuid pk default gen_random_uuid()`, `slug text unique` for seeded rows, `updated_at timestamptz`, `updated_by uuid`): `members(user_id uuid pk, email text unique, name text)`, `days(date date unique, city text, base text, title text, energy text)`, `places(name, category text check in ('food','drink','sight','shopping','show','experience','hotel','transport'), city, neighborhood, lat double precision, lng double precision, url, hours_checked_on date, heights boolean default false, needs_booking boolean, booking_opens_on date, est_cost_jpy int, notes)`, `stops(day_id fk, place_id fk null, title, start_time text check (start_time ~ '^\d{2}:\d{2}$' or start_time is null), duration_min int, position int, notes, user_edited boolean default false)`, `bookings(slug, place_id fk null, stop_id fk null, title, status text check in ('idea','open','booked','cancelled'), opens_on date, confirmation text, pay text check in ('cash','points'), program text, points int, cost_jpy int, cost_usd numeric(10,2), notes)`, `hearts(place_id fk, user_id uuid, primary key(place_id,user_id))`, `quests(slug, title, points int check in (1,3,5), day_id fk, done_at timestamptz)`.
- RLS on every table: `using (public.is_member()) with check (public.is_member())`, where `is_member()` is `security definer` and returns `exists(select 1 from members where user_id = auth.uid())`. Hearts insert/delete additionally require `user_id = auth.uid()`.

- [ ] **Step 1: Write failing tests**

```ts
test('Denver evening Dec 12 is already Dec 13 in Japan', () => {
  expect(japanDate(new Date('2027-12-12T18:00:00-07:00'))).toBe('2027-12-13');
});
test('trip active window', () => {
  expect(isTripActive(new Date('2027-12-08T23:59:00-07:00'))).toBe(false);
  expect(isTripActive(new Date('2027-12-09T00:01:00-07:00'))).toBe(true);
  expect(isTripActive(new Date('2027-12-27T00:01:00+09:00'))).toBe(false);
});
test('default tab', () => {
  expect(defaultTab(new Date('2026-12-14T12:00:00-07:00'))).toBe('/plan');
  expect(defaultTab(new Date('2027-12-15T09:00:00+09:00'))).toBe('/today');
});
test('stop times are never converted', () => { expect(formatStopTime('07:00')).toBe('07:00'); });
```

- [ ] **Step 2: Run** `npx vitest run tests/lib/trip-time.test.ts` → FAIL.
- [ ] **Step 3: Implement** with `Intl.DateTimeFormat('en-CA', {timeZone: 'Asia/Tokyo'})`; write the migration as specified above.
- [ ] **Step 4: Run** → PASS. Apply the migration to the Supabase project (`supabase db push` or the SQL editor) and confirm with `select tablename, rowsecurity from pg_tables where schemaname='public'` that every table shows `rowsecurity = true`.
- [ ] **Step 5: Commit** `git commit -m "Add Japan-time helpers and schema with RLS"`

### Task 3: Sign-in with emailed code, two accounts only

**Files:**
- Create: `lib/auth/allowed.ts`, `lib/supabase/server.ts`, `lib/supabase/browser.ts`, `middleware.ts`, `app/(auth)/login/page.tsx`, `app/(auth)/login/actions.ts`, `scripts/invite.ts`
- Test: `tests/lib/allowed.test.ts`, `tests/app/login-actions.test.ts`

**Interfaces:**
- Consumes: `members` table (Task 2).
- Produces: `isAllowedEmail(email: string, allowList = process.env.ALLOWED_EMAILS): boolean` (case and whitespace insensitive, comma-separated list); server actions `requestCode(email: string): Promise<{ok: true}>` (always the same result) and `verifyCode(email: string, code: string): Promise<{ok: boolean}>`; `createServerClient()` / `createBrowserClient()`.

- [ ] **Step 1: Write failing tests**

```ts
test('allow list ignores case and spaces', () => {
  expect(isAllowedEmail(' Trent@Example.com ', 'trent@example.com, lindsey@example.com')).toBe(true);
  expect(isAllowedEmail('stranger@example.com', 'trent@example.com')).toBe(false);
});
test('stranger gets the same answer but no code is sent', async () => {
  const send = vi.fn();
  expect(await requestCode('stranger@example.com', {send})).toEqual({ok: true});
  expect(send).not.toHaveBeenCalled();
});
test('member gets a code with shouldCreateUser false', async () => {
  const send = vi.fn().mockResolvedValue({error: null});
  await requestCode('trent@example.com', {send});
  expect(send).toHaveBeenCalledWith({email: 'trent@example.com', options: {shouldCreateUser: false}});
});
```

- [ ] **Step 2: Run** `npx vitest run tests/lib/allowed.test.ts tests/app/login-actions.test.ts` → FAIL.
- [ ] **Step 3: Implement.** `requestCode` takes an injectable `{send}` defaulting to `supabase.auth.signInWithOtp`. Login page: email field, then a 6-digit code field (`inputmode="numeric" autocomplete="one-time-code"`), on a GlassPanel. Middleware redirects unauthenticated requests to `/login`, except `/login`, `/manifest.webmanifest`, `/icons/*`, `/map/*`. In Supabase: disable public sign-ups, and set the email template to send `{{ .Token }}`. `scripts/invite.ts` creates both users with the admin API and inserts them into `members`.
- [ ] **Step 4: Run** → PASS. Manual check on the deployed preview: a non-member email shows "Check your email" and no email arrives; Trent receives a code and lands on `/plan`.
- [ ] **Step 5: Commit** `git commit -m "Add code sign-in limited to two members"`

### Task 4: Import the existing trip

**Files:**
- Create: `scripts/extract-legacy.ts`, `seed/legacy.json`, `seed/transform.ts`, `scripts/seed.ts`
- Test: `tests/seed/transform.test.ts`

**Interfaces:**
- Consumes: schema (Task 2).
- Produces: `transform(legacy: Legacy): {days: DayRow[]; stops: StopRow[]; bookings: BookingRow[]; quests: QuestRow[]}`; `seed.ts` upserts on `slug` with `ignoreDuplicates` for rows where `user_edited = true`.
- Source: `/mnt/project-files/honeymoon-site/index.html`, arrays `DAYS` (keys `k, dow, title, base, stop, energy, sleep, items[[time, text, place, tags]]`), `LEGS`, `BOOK` (`[slug, opensDate, opensLabel, title, notes]`), `QUESTS` (`[slug, title, points, dayKey]`). `extract-legacy.ts` evaluates the page's script in `node:vm` with a stub DOM and writes those arrays to JSON.

- [ ] **Step 1: Write failing tests**

```ts
const t = transform(legacy);
test('17 days, Dec 10 to Dec 26, each with a city', () => {
  expect(t.days).toHaveLength(17);
  expect(t.days[0].date).toBe('2027-12-10'); expect(t.days.at(-1)!.date).toBe('2027-12-26');
  expect(t.days.every(d => d.city)).toBe(true);
});
test('stop times keep HH:MM or null', () => {
  expect(t.stops.every(s => s.start_time === null || /^\d{2}:\d{2}$/.test(s.start_time))).toBe(true);
});
test('slugs are unique and stable', () => {
  const slugs = [...t.days, ...t.stops, ...t.bookings, ...t.quests].map(r => r.slug);
  expect(new Set(slugs).size).toBe(slugs.length);
  expect(transform(legacy).stops.map(s => s.slug)).toEqual(t.stops.map(s => s.slug));
});
test('quest points are 1, 3 or 5', () => { expect(t.quests.every(q => [1,3,5].includes(q.points))).toBe(true); });
test('nothing is marked booked', () => { expect(t.bookings.every(b => b.status !== 'booked')).toBe(true); });
```

- [ ] **Step 2: Run** `npx vitest run tests/seed` → FAIL.
- [ ] **Step 3: Implement.** Map legacy time strings: `"7:00"` → `"07:00"`, `"~17:00"` → `"17:00"`, labels like `"Landing"` → `null` with the label kept in `title`. Stop slug = `${dayKey}-${index}`.
- [ ] **Step 4: Run** → PASS. Run `npx tsx scripts/seed.ts` twice against the project; `select count(*) from stops` returns the same number both times.
- [ ] **Step 5: Commit** `git commit -m "Import trip from legacy site"`

### Task 5: Live data on the tabs and the 3D map background

**Files:**
- Create: `lib/data/queries.ts`, `components/map/TripMap.tsx`, `public/map/asakusa/{bld,lm,tree,seg,wat,lu}.json` (copied from `/mnt/project-files/honeymoon-site/mockups/data/`), fill the six tab pages
- Test: `tests/lib/queries.test.ts`, `e2e/smoke.spec.ts`

**Interfaces:**
- Consumes: `createServerClient()` (Task 3), `TABS` (Task 1), `japanDate()` (Task 2).
- Produces: `getDays(): Promise<DayRow[]>` ordered by date; `getDay(date: string): Promise<{day: DayRow; stops: StopRow[]} | null>` with stops ordered by `position`; `<TripMap area="asakusa" />` (client component, dynamic import, ssr false; style and layers ported from mockup v2's `style()`).

- [ ] **Step 1: Write failing tests**: `getDay('2027-12-11')` against a mocked client returns stops sorted by position; Playwright smoke (signed-in storage state): `/plan` lists 17 day chips, tapping "Sat 11" shows "Senso-ji", and the map canvas exists with the credits text visible.
- [ ] **Step 2: Run** `npx vitest run tests/lib/queries.test.ts` and `npx playwright test e2e/smoke.spec.ts --trace off` → FAIL.
- [ ] **Step 3: Implement.** Today shows today's Japan date stops if the trip is active, else a countdown and the next booking to open. Plan shows day chips and the day's stops. Food & Drink and Do list places by category (empty states until Step 2 work). Budget and More are placeholders with a heading. Map sits behind all tabs at the layout level so it doesn't reload when switching tabs.
- [ ] **Step 4: Run** → PASS. Lighthouse mobile on `/today`: LCP under 2.0 s.
- [ ] **Step 5: Commit, push, deploy.** `git push -u origin main`; Vercel builds; production URL loads the sign-in screen.

---

## Later steps (each gets its own plan when this one ships)

2. **Planning:** drag-to-reorder day board with walk/train time between stops; the 10-hour day warning and closed-day check; Food & Drink and Do with filters, hearts, booking flags and the heights flag; Shopping wishlist; Suggested panel for open slots (2–3 options with cash or points cost and budget impact); Budget with cash-only total against $8–10k, separate points tally, daily USD/JPY from Frankfurter locked per spend; .ics export and a private calendar feed with no confirmation numbers.
3. **3D maps:** tile build pipeline from Overture per area (≤ 3 MB each); the whole-Japan terrain layer from AWS elevation tiles; every detailed area in the spec's table; landmark styling config.
4. **Live:** geolocation dot and heading; Find each other with opt-in sharing (latest position only); auto check-ins; Open-Meteo weather and the rainy-day swap list; service worker for offline views and a queue for spends, notes and photos; Web Push reminders via Vercel Schedules; daily Supabase keep-alive.
5. **Fun and memories:** Quests stamp book and team milestones; photo proof; Memories pinned by photo metadata, location or tap (resized to ~300 KB, originals stay in Photos); trip book with PDF export.
6. **Smart extras:** Ask from saved places and menu translation (Claude API, $5 a month cap); Gmail import from Trent's inbox with review; phrase cards with audio.
