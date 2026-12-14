/** Map centers for each city on the route ([lat, lng]); the 3D camera starts here before stops are found. */
export const CITY_CENTERS: Record<string, { lat: number; lng: number }> = {
  Tokyo: { lat: 35.7137, lng: 139.7985 },
  'Shibu Onsen': { lat: 36.7306, lng: 138.4478 },
  Kanazawa: { lat: 36.5613, lng: 136.6562 },
  Kyoto: { lat: 35.0037, lng: 135.7788 },
  Osaka: { lat: 34.6687, lng: 135.5013 },
  Hakone: { lat: 35.2324, lng: 139.1069 },
  Nara: { lat: 34.6851, lng: 135.8430 },
  Uji: { lat: 34.8893, lng: 135.8077 },
};

export function cityCenter(city: string | null | undefined): { lat: number; lng: number } {
  if (!city) return CITY_CENTERS.Tokyo;
  const hit = Object.keys(CITY_CENTERS).find((k) => city.toLowerCase().includes(k.toLowerCase()));
  return CITY_CENTERS[hit ?? 'Tokyo'];
}
