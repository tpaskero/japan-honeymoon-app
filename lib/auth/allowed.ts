export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

/** True only when the email is on the comma-separated ALLOWED_EMAILS list. */
export function isAllowedEmail(email: string, allowList: string | undefined = process.env.ALLOWED_EMAILS): boolean {
  const e = normalizeEmail(email);
  if (!e || !allowList) return false;
  return allowList.split(',').map(normalizeEmail).filter(Boolean).includes(e);
}
