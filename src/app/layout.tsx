import type { Metadata } from 'next';
import './globals.css';
import Providers from '../components/Providers';
import KelmeShell from '../components/KelmeShell';

export const metadata: Metadata = {
  title: 'KELME Georgia | Official Store of Sportswear, Footwear & Accessories',
  description:
    'Discover official Kelme store in Georgia. Premium futsal shoes, running shoes, football boots, sportswear, and official team kits.',
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link
          rel="preload"
          href="/fonts/cabin-latin-700-normal.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-full flex flex-col bg-white text-[#000000]">
        <Providers>
          <KelmeShell>{children}</KelmeShell>
        </Providers>
      </body>
    </html>
  );
}
