import type { Metadata, Viewport } from 'next';
import { Shippori_Mincho_B1, Zen_Kaku_Gothic_New } from 'next/font/google';
import './globals.css';

const mincho = Shippori_Mincho_B1({ weight: ['600', '700'], subsets: ['latin'], variable: '--font-mincho', display: 'swap', preload: false });
const gothic = Zen_Kaku_Gothic_New({ weight: ['400', '500', '700'], subsets: ['latin'], variable: '--font-gothic', display: 'swap' });

export const metadata: Metadata = {
  title: 'Honeymoon',
  description: 'Trent and Lindsey in Japan, December 2027',
  appleWebApp: { capable: true, title: 'Honeymoon', statusBarStyle: 'black-translucent' },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#1c3d6e' },
    { media: '(prefers-color-scheme: dark)', color: '#060d1c' },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${mincho.variable} ${gothic.variable}`}>
      <body>{children}</body>
    </html>
  );
}
