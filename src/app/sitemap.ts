import type { MetadataRoute } from 'next';
import { INFO_PAGES } from '../data/infoPages';
import { COLLECTION_KEYS, productHref } from '../lib/catalog';
import { getProducts } from '../lib/server/products';
import { siteUrl } from '../lib/site';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return [
    '/',
    '/team',
    ...COLLECTION_KEYS.map((k) => `/collections/${k}`),
    ...(await getProducts()).map(productHref),
    ...Object.keys(INFO_PAGES).map((s) => `/info/${s}`),
  ].map((path) => ({ url: siteUrl() + path }));
}
