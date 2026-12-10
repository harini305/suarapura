import localFont from 'next/font/local';
import './globals.css';
import './sections.css';

const marcellus = localFont({
  src: [{ path: './fonts/marcellus-latin-400-normal.woff2', weight: '400', style: 'normal' }],
  variable: '--font-display',
  display: 'swap',
});
const mulish = localFont({
  src: [
    { path: './fonts/mulish-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: './fonts/mulish-latin-600-normal.woff2', weight: '600', style: 'normal' },
  ],
  variable: '--font-text',
  display: 'swap',
});

export const metadata = {
  title: 'Suarapura Resort & Spa · Boutique cliff-top resort in Sebatu, Ubud, Bali',
  description:
    'A boutique resort built upon a dramatic cliff above the rice terraces of Sebatu, 15 km from Ubud. Japanese modern suites, an infinity pool, spa, yoga shala and restaurant.',
  icons: { icon: '/brand/favicon.svg' },
};

export const viewport = { themeColor: '#2A1E16' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${marcellus.variable} ${mulish.variable}`}>
      <head>
        <link rel="preload" as="image" href="/img/hero-pool.webp" fetchPriority="high" />
      </head>
      <body>{children}</body>
    </html>
  );
}
