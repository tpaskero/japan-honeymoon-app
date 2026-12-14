import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Honeymoon',
    short_name: 'Honeymoon',
    description: 'Trent and Lindsey in Japan, December 2027',
    start_url: '/',
    display: 'standalone',
    background_color: '#f5f5f7',
    theme_color: '#e5402b',
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
