import { NextResponse, type NextRequest } from 'next/server';
import { createServerClient } from '@/lib/supabase/server';
import { isAllowedEmail } from '@/lib/auth/allowed';
import { defaultTab } from '@/lib/trip-time';

/** Backup for sign-in links: trades the link's one-time code for a session. */
export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get('code');
  const fail = NextResponse.redirect(new URL('/login?link=expired', request.url));
  if (!code) return fail;
  const supabase = await createServerClient();
  const { data, error } = await supabase.auth.exchangeCodeForSession(code);
  if (error || !isAllowedEmail(data.user?.email ?? '')) {
    await supabase.auth.signOut();
    return fail;
  }
  return NextResponse.redirect(new URL(defaultTab(new Date()), request.url));
}
