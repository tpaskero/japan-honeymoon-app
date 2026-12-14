/** Set in Vercel; baked into the page at build time. The key is limited to this site in Google Cloud. */
export const GOOGLE_MAPS_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ?? '';
export const GOOGLE_MAP_ID = process.env.NEXT_PUBLIC_GOOGLE_MAPS_MAP_ID ?? '';
export const hasGoogleMaps = GOOGLE_MAPS_KEY.length > 0;
