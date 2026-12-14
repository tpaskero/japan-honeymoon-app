vi.mock('server-only', () => ({}));
vi.mock('@/lib/supabase/server', () => ({ createServerClient: vi.fn() }));
import { getDay } from '@/lib/data/queries';

function fakeClient(tables: Record<string, any[]>) {
  return {
    from(table: string) {
      let rows = [...(tables[table] ?? [])];
      const q: any = {
        select: () => q,
        eq: (col: string, v: unknown) => ((rows = rows.filter((r) => r[col] === v)), q),
        order: (col: string) => ((rows = rows.toSorted((a, b) => (a[col] < b[col] ? -1 : 1))), q),
        maybeSingle: async () => ({ data: rows[0] ?? null, error: null }),
        then: (res: any) => res({ data: rows, error: null }),
      };
      return q;
    },
  } as any;
}

test('getDay returns the day and its stops in position order', async () => {
  const c = fakeClient({
    days: [{ id: 'd1', date: '2027-12-11', title: 'Old Tokyo' }],
    stops: [
      { id: 's2', day_id: 'd1', position: 1, title: 'Breakfast' },
      { id: 's1', day_id: 'd1', position: 0, title: 'Senso-ji' },
      { id: 'x', day_id: 'd2', position: 0, title: 'Other day' },
    ],
  });
  const r = await getDay('2027-12-11', c);
  expect(r!.day.title).toBe('Old Tokyo');
  expect(r!.stops.map((s) => s.title)).toEqual(['Senso-ji', 'Breakfast']);
});

test('getDay returns null for a date outside the trip', async () => {
  expect(await getDay('2027-12-30', fakeClient({ days: [] }))).toBeNull();
});
