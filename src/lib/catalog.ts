import { CATEGORIES } from '../data/storeConfig';
import { CategoryKey, Product } from '../types/store';

export type Lang = 'ka' | 'en';

export type CollectionKey = CategoryKey | 'all' | 'sale';
export const COLLECTION_KEYS: CollectionKey[] = ['all', 'football', 'sport', 'casual', 'kids', 'sale'];

export const isCollectionKey = (v: string): v is CollectionKey =>
  (COLLECTION_KEYS as string[]).includes(v);

const COLOR_EN: Record<string, string> = {
  'შავი': 'black',
  'თეთრი': 'white',
  'ლურჯი': 'blue',
  'მუქი ლურჯი': 'navy',
  'ნაცრისფერი': 'grey',
  'წითელი': 'red',
  'მწვანე': 'green',
  'ლაიმისფერი': 'lime',
  'ნარინჯისფერი': 'orange',
  'ბეჟი': 'beige',
  'ოქროსფერი': 'gold',
  'ვერცხლისფერი': 'silver',
  'ბორდოსფერი': 'burgundy',
  'იისფერი': 'mauve',
  'ხაკისფერი': 'khaki',
};

export function colorName(color: string, lang: Lang): string {
  const parts = color
    .replace(/\(.*?\)/g, '')
    .split('/')
    .map((s) => s.trim())
    .filter(Boolean);
  return parts.map((p) => (lang === 'en' ? COLOR_EN[p] || p : p)).join(' / ');
}

export const productTitle = (p: Pick<Product, 'model' | 'color'>, lang: Lang) =>
  `${p.model} – ${colorName(p.color, lang)}`;

export const productHandle = (p: Pick<Product, 'id' | 'model'>) =>
  `${p.model.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}-${p.id}`;

export const productHref = (p: Pick<Product, 'id' | 'model'>) => `/products/${productHandle(p)}`;

/** Sizes smallest first ("40.5" would otherwise come after "45"). */
export const sortedSizes = (p: Pick<Product, 'sizes'>): [string, number][] =>
  Object.entries(p.sizes).sort((a, b) => Number(a[0]) - Number(b[0]));

export const totalStock = (p: Pick<Product, 'sizes'>) =>
  Object.values(p.sizes).reduce((sum, q) => sum + q, 0);

export const formatMoney = (n: number) =>
  `${Number.isInteger(n) ? n : n.toFixed(2)} ₾`;

export function productsIn(products: Product[], key: CollectionKey): Product[] {
  if (key === 'all') return products;
  if (key === 'sale') return products.filter((p) => p.sale < p.price).sort((a, b) => b.disc - a.disc);
  return products.filter((p) => p.cat === key);
}

export function searchProducts(products: Product[], query: string): Product[] {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return products.filter((p) => {
    const text = [
      p.id,
      p.model,
      p.color,
      colorName(p.color, 'en'),
      CATEGORIES[p.cat].ka,
      CATEGORIES[p.cat].en,
    ]
      .join(' ')
      .toLowerCase();
    return words.every((w) => text.includes(w));
  });
}
