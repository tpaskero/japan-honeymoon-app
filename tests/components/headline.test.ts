vi.mock('server-only', () => ({}));
vi.mock('@/lib/supabase/server', () => ({ createServerClient: vi.fn() }));
import { headline } from '@/components/plan/DayBoard';

test('rest of the text follows the headline without repeating it', () => {
  expect(headline('Bed', 'Bed. Staying up helps.')).toEqual({ head: 'Bed', rest: 'Staying up helps.' });
  expect(headline('Long thing…', 'Long thing that goes on')).toEqual({ head: 'Long thing that goes on', rest: '' });
  expect(headline('Solo', null)).toEqual({ head: 'Solo', rest: '' });
});
