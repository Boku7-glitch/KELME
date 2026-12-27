import type { Metadata } from 'next';
import './globals.css';
import KelmeShell from '../components/KelmeShell';
import Providers from '../components/Providers';
import { getProducts } from '../lib/server/products';
import { siteUrl } from '../lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: { default: 'KELME საქართველო – ფეხსაცმელი ფეხბურთისა და სპორტისთვის', template: '%s | KELME საქართველო' },
  description:
    'KELME-ს ფეხსაცმელი თბილისში: ფეხბურთი, სპორტი, ყოველდღიური და საბავშვო მოდელები. დაჯავშნე ონლაინ და აიღე ისთ ფოინთში ან მიიღე მისამართზე.',
  icons: { icon: '/favicon.svg' },
  openGraph: { siteName: 'KELME საქართველო', locale: 'ka_GE', type: 'website', images: ['/img/55147-3.jpg'] },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ka" data-scroll-behavior="smooth" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-white text-black">
        <Providers products={await getProducts()}>
          <KelmeShell>{children}</KelmeShell>
        </Providers>
      </body>
    </html>
  );
}
