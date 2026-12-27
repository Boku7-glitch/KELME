import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CATEGORIES } from '../../../data/storeConfig';
import { STRINGS } from '../../../data/strings';
import { COLLECTION_KEYS, CollectionKey, isCollectionKey } from '../../../lib/catalog';
import CollectionClient from './CollectionClient';

type Props = { params: Promise<{ category: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => COLLECTION_KEYS.map((category) => ({ category }));

function texts(key: CollectionKey) {
  const t = STRINGS.ka;
  if (key === 'all') return { title: t.all, description: t.allDesc };
  if (key === 'sale') return { title: t.sale, description: t.saleDesc };
  return { title: CATEGORIES[key].ka, description: CATEGORIES[key].descKa };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  if (!isCollectionKey(category)) return {};
  return { ...texts(category), alternates: { canonical: `/collections/${category}` } };
}

export default async function CollectionPage({ params }: Props) {
  const { category } = await params;
  if (!isCollectionKey(category)) notFound();
  return <CollectionClient key={category} category={category} />;
}
