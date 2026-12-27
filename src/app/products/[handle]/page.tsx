import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CATEGORIES } from '../../../data/storeConfig';
import { productHandle, productHref, productTitle, totalStock } from '../../../lib/catalog';
import { getProducts } from '../../../lib/server/products';
import { siteUrl } from '../../../lib/site';
import ProductDetailClient from './ProductDetailClient';

type Props = { params: Promise<{ handle: string }> };

const find = async ({ params }: Props) => {
  const { handle } = await params;
  return (await getProducts()).find((p) => productHandle(p) === handle);
};

export const generateStaticParams = async () => (await getProducts()).map((p) => ({ handle: productHandle(p) }));

export async function generateMetadata(props: Props): Promise<Metadata> {
  const p = await find(props);
  if (!p) return {};
  const title = `KELME ${productTitle(p, 'ka')}`;
  const description = `${title}. ${CATEGORIES[p.cat].descKa}. ფასი ${p.sale} ₾. კოდი ${p.id}.`;
  return {
    title,
    description,
    alternates: { canonical: productHref(p) },
    openGraph: { title, description, url: productHref(p), images: [p.img] },
  };
}

export default async function ProductPage(props: Props) {
  const p = await find(props);
  if (!p) notFound();

  // Lets Google show the price and the stock in the search results.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `KELME ${productTitle(p, 'ka')}`,
    image: siteUrl() + p.img,
    sku: p.id,
    brand: { '@type': 'Brand', name: 'KELME' },
    offers: {
      '@type': 'Offer',
      url: siteUrl() + productHref(p),
      priceCurrency: 'GEL',
      price: p.sale,
      availability: `https://schema.org/${totalStock(p) > 0 ? 'InStock' : 'OutOfStock'}`,
    },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <ProductDetailClient key={p.id} product={p} />
    </>
  );
}
