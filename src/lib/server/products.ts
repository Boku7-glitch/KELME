import 'server-only';
import { cache } from 'react';
import { revalidateTag, unstable_cache } from 'next/cache';
import { INITIAL_PRODUCTS } from '../../data/initialProducts';
import { Product } from '../../types/store';
import { adminDb, COLLECTIONS, isDatabaseReady } from './firebaseAdmin';
import { UserError } from './errors';
import { round2 } from '../pricing';

const TAG = 'products';
const col = () => adminDb().collection(COLLECTIONS.products);

/** Straight from Firestore, in catalog order. */
export async function readProducts(): Promise<Product[]> {
  const snap = await col().get();
  const order = new Map(INITIAL_PRODUCTS.map((p, i) => [p.id, i]));
  return snap.docs
    .map((d) => d.data() as Product)
    .sort((a, b) => (order.get(a.id) ?? 999) - (order.get(b.id) ?? 999) || a.id.localeCompare(b.id));
}

// All pages share one cached copy, so visitors don't use up the free Firestore reads.
const cachedProducts = unstable_cache(readProducts, ['products'], { tags: [TAG], revalidate: 300 });

/** The catalog for pages. Falls back to the built-in list while Firestore is not ready or empty. */
export const getProducts = cache(async (): Promise<Product[]> => {
  if (!isDatabaseReady()) return INITIAL_PRODUCTS;
  try {
    const list = await cachedProducts();
    return list.length ? list : INITIAL_PRODUCTS;
  } catch (e) {
    console.error('products:', e);
    return INITIAL_PRODUCTS;
  }
});

/** Call after any change to products, so the pages show it on the next visit. */
export const productsChanged = () => revalidateTag(TAG, { expire: 0 });

/** Adds the built-in products that are missing. Never touches the ones already in Firestore. */
export async function addMissingProducts(): Promise<number> {
  const existing = new Set((await col().select().get()).docs.map((d) => d.id));
  const missing = INITIAL_PRODUCTS.filter((p) => !existing.has(p.id));
  const batch = adminDb().batch();
  for (const p of missing) batch.create(col().doc(p.id), p);
  await batch.commit();
  return missing.length;
}

/** Adds or removes pairs. Uses a difference, so an order placed at the same moment isn't lost. */
export async function changeStock(id: string, size: string, delta: number): Promise<Product> {
  const ref = col().doc(id);
  return adminDb().runTransaction(async (tx) => {
    const product = (await tx.get(ref)).data() as Product | undefined;
    if (!product) throw new UserError('პროდუქტი ვერ მოიძებნა', 404);
    if (!(size in product.sizes)) throw new UserError('ასეთი ზომა არ არსებობს');
    const sizes = { ...product.sizes, [size]: Math.max(0, product.sizes[size] + delta) };
    tx.update(ref, { sizes });
    return { ...product, sizes };
  });
}

export async function changePrice(id: string, price: number, sale: number): Promise<Product> {
  if (!(price > 0 && price < 100000 && sale > 0 && sale <= price)) {
    throw new UserError('ფასი უნდა იყოს 0-ზე მეტი და ფასდაკლებული ფასი — არაუმეტეს სრული ფასისა');
  }
  const ref = col().doc(id);
  const snap = await ref.get();
  if (!snap.exists) throw new UserError('პროდუქტი ვერ მოიძებნა', 404);
  const patch = { price: round2(price), sale: round2(sale), disc: Math.round((1 - sale / price) * 100) };
  await ref.update(patch);
  return { ...(snap.data() as Product), ...patch };
}
