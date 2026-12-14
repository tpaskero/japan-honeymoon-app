import 'server-only';
import { cookies } from 'next/headers';
import { createServerClient as create } from '@supabase/ssr';
import { supabaseEnv } from './env';

export async function createServerClient() {
  const env = supabaseEnv();
  if (!env) throw new Error('Supabase is not connected yet');
  const store = await cookies();
  return create(env.url, env.key, {
    cookies: {
      getAll: () => store.getAll(),
      setAll: (list) => {
        try {
          list.forEach(({ name, value, options }) => store.set(name, value, options));
        } catch {
          // Called from a Server Component; the proxy refreshes cookies instead.
        }
      },
    },
  });
}
