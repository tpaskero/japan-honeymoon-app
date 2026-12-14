import { NextResponse, type NextRequest } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import { supabaseEnv } from '@/lib/supabase/env';
import { isPublicPath } from '@/lib/auth/paths';
import { isAllowedEmail } from '@/lib/auth/allowed';
import { defaultTab } from '@/lib/trip-time';

export async function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;
  // A sign-in link lands on the Site URL with ?code=…; hand it to the callback.
  if (searchParams.has('code') && pathname !== '/auth/callback') {
    const to = new URL('/auth/callback', request.url);
    to.searchParams.set('code', searchParams.get('code')!);
    return NextResponse.redirect(to);
  }
  const env = supabaseEnv();
  if (!env) {
    // Database not connected yet: only the sign-in page (which explains this) is reachable.
    return isPublicPath(pathname) ? NextResponse.next() : NextResponse.redirect(new URL('/login', request.url));
  }

  let response = NextResponse.next({ request });
  const supabase = createServerClient(env.url, env.key, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (list) => {
        list.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        list.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });

  // Refreshes the session and checks the token's signature.
  const { data } = await supabase.auth.getClaims();
  const email = typeof data?.claims?.email === 'string' ? data.claims.email : '';
  const signedIn = email !== '' && isAllowedEmail(email);

  if (!signedIn && !isPublicPath(pathname)) {
    const to = NextResponse.redirect(new URL('/login', request.url));
    response.cookies.getAll().forEach((c) => to.cookies.set(c));
    return to;
  }
  if (signedIn && (pathname === '/login' || pathname === '/')) return NextResponse.redirect(new URL(defaultTab(new Date()), request.url));
  return response;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|icons/|map/|apple-icon.png|manifest.webmanifest).*)'],
};
