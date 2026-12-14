'use server';
import { redirect } from 'next/navigation';
import { createServerClient } from '@/lib/supabase/server';
import { requestCodeFor, verifyCodeFor } from '@/lib/auth/code';
import { defaultTab } from '@/lib/trip-time';
import { canSendOwnCode, sendOwnCode } from '@/lib/auth/sendCode';

export async function requestCode(email: string): Promise<{ ok: true }> {
  if (canSendOwnCode()) return requestCodeFor(String(email), { send: sendOwnCode });
  const supabase = await createServerClient();
  return requestCodeFor(String(email), { send: (args) => supabase.auth.signInWithOtp(args) });
}

export async function verifyCode(email: string, code: string): Promise<{ ok: boolean }> {
  const supabase = await createServerClient();
  const result = await verifyCodeFor(String(email), String(code), { verify: (args) => supabase.auth.verifyOtp(args) });
  if (result.ok) redirect(defaultTab(new Date()));
  return result;
}
