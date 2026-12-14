import { isAllowedEmail, normalizeEmail } from './allowed';

type Result = { error: unknown | null };
export type SendFn = (args: { email: string; options: { shouldCreateUser: false } }) => Promise<Result>;
export type VerifyFn = (args: { email: string; token: string; type: 'email' }) => Promise<Result>;

/**
 * Always answers {ok: true} so the form never reveals who is a member.
 * Only allowed emails get a code, and Supabase never creates a new account.
 */
export async function requestCodeFor(email: string, deps: { send: SendFn; allowList?: string }): Promise<{ ok: true }> {
  const e = normalizeEmail(email);
  if (isAllowedEmail(e, deps.allowList ?? process.env.ALLOWED_EMAILS)) {
    try {
      await deps.send({ email: e, options: { shouldCreateUser: false } });
    } catch {
      // Same answer either way.
    }
  }
  return { ok: true };
}

export async function verifyCodeFor(email: string, code: string, deps: { verify: VerifyFn; allowList?: string }): Promise<{ ok: boolean }> {
  const e = normalizeEmail(email);
  const token = code.replace(/\s+/g, '');
  if (!isAllowedEmail(e, deps.allowList ?? process.env.ALLOWED_EMAILS) || !/^\d{6,10}$/.test(token)) return { ok: false };
  try {
    const { error } = await deps.verify({ email: e, token, type: 'email' });
    return { ok: !error };
  } catch {
    return { ok: false };
  }
}
