const PUBLIC_EXACT = new Set(['/sw.js', '/login', '/auth/callback', '/manifest.webmanifest', '/apple-icon.png', '/favicon.ico', '/robots.txt']);
const PUBLIC_PREFIX = ['/dev-preview', '/icons/', '/map/', '/_next/'];

/** Paths anyone may load without signing in: the sign-in page and static app assets. */
export function isPublicPath(pathname: string): boolean {
  return PUBLIC_EXACT.has(pathname) || PUBLIC_PREFIX.some((p) => pathname.startsWith(p));
}
