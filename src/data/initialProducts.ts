import { Product } from '../types/store';
import raw from './products.json';

// The starting catalog. `npm run seed` copies it into Firestore; after that Firestore is the real
// source and this list is only shown when Firebase is not set up yet.
// To change it from Excel: tools/update_stock.py writes products.json.
export const INITIAL_PRODUCTS: Product[] = (raw as unknown as Product[]).map((p) => ({
  ...p,
  img: p.img.startsWith('/') ? p.img : `/${p.img}`,
}));
