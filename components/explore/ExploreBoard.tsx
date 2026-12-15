import { getDays, getPlaces, getMembers, getDayQueries } from '@/lib/data/queries';
import { createServerClient } from '@/lib/supabase/server';
import { japanDate } from '@/lib/trip-time';
import { SkyHead } from '@/components/print/SkyHead';
import { LiveRefresh } from '@/components/plan/LiveRefresh';
import { ExploreList } from './ExploreList';

const LIVE = ['places', 'hearts', 'stops'];

/** The Explore tab: every saved place to eat, drink, see and shop, by city. */
export async function ExploreBoard({ searchParams }: { searchParams: Promise<{ city?: string; near?: string }> }) {
  const { city: askedCity, near } = await searchParams;
  const db = await createServerClient();
  const [places, members, days, claims] = await Promise.all([getPlaces(db), getMembers(db), getDays(db), db.auth.getClaims()]);
  const me = (claims.data?.claims?.sub as string | undefined) ?? '';
  const cities = [...new Set(places.map((p) => p.city ?? 'Tokyo'))].sort((a, b) => ['Tokyo', 'Kyoto', 'Osaka'].indexOf(a) - ['Tokyo', 'Kyoto', 'Osaka'].indexOf(b));
  const nearDay = near ? days.find((d) => d.date === near) : undefined;
  const todayDay = days.find((d) => d.date === japanDate(new Date()));
  const city = cities.find((c) => c === askedCity) ?? cities.find((c) => nearDay?.city.includes(c)) ?? cities.find((c) => todayDay?.city.includes(c)) ?? cities[0] ?? 'Tokyo';
  const nearQueries = nearDay ? await getDayQueries(nearDay.date, db) : [];

  return (
    <>
      <LiveRefresh tables={LIVE} />
      <SkyHead place="Explore" line={`${places.length} saved places`} slipPlace={city} />
      <ExploreList
        places={places}
        members={members}
        me={me}
        cities={cities}
        city={city}
        days={days.map((d) => ({ id: d.id, date: d.date, city: d.city, title: d.title }))}
        near={nearDay ? { date: nearDay.date, title: nearDay.title, city: nearDay.city, queries: nearQueries } : null}
      />
    </>
  );
}
