'use client';

import React, { createContext, useContext, useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import { STRINGS, Strings } from '../data/strings';
import { Lang } from '../lib/catalog';
import { persisted } from '../lib/persisted';
import { round2 } from '../lib/pricing';
import { Product } from '../types/store';

interface CartItem {
  id: string;
  size: string;
  q: number;
}

export interface CartRow extends CartItem {
  product: Product;
  /** Pairs left in this size. */
  max: number;
}

type Panel = 'cart' | 'search' | 'checkout' | null;

interface StoreContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Strings;
  products: Product[];
  cart: CartRow[];
  cartCount: number;
  cartSubtotal: number;
  addToCart: (product: Product, size: string, q?: number) => void;
  setQuantity: (id: string, size: string, q: number) => void;
  clearCart: () => void;
  panel: Panel;
  setPanel: (panel: Panel) => void;
  quickBuy: Product | null;
  setQuickBuy: (product: Product | null) => void;
}

const langStore = persisted<Lang>('kelme_lang', 'ka', (v): v is Lang => v === 'ka' || v === 'en');

// The cart keeps only code, size and quantity. Names and prices always come from the catalog.
const EMPTY: CartItem[] = [];
const cartStore = persisted<CartItem[]>(
  'kelme_cart_v2',
  EMPTY,
  (v): v is CartItem[] =>
    Array.isArray(v) &&
    v.every(
      (i) => i && typeof i.id === 'string' && typeof i.size === 'string' && Number.isInteger(i.q) && i.q > 0
    )
);

const StoreContext = createContext<StoreContextType | null>(null);

export function KelmeStoreProvider({ products, children }: { products: Product[]; children: React.ReactNode }) {
  const lang = useSyncExternalStore(langStore.subscribe, langStore.get, langStore.getServer);
  const items = useSyncExternalStore(cartStore.subscribe, cartStore.get, cartStore.getServer);
  const [panel, setPanel] = useState<Panel>(null);
  const [quickBuy, setQuickBuy] = useState<Product | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    // Left over from the old version of the site.
    try {
      ['kelme_user', 'kelme_cart', 'kelme_user_orders', 'kelme_products_override'].forEach((k) =>
        localStorage.removeItem(k)
      );
    } catch {
      // storage is blocked
    }
  }, []);

  const value = useMemo<StoreContextType>(() => {
    const byId = new Map(products.map((p) => [p.id, p]));
    const cart = items.flatMap((i) => {
      const product = byId.get(i.id);
      return product ? [{ ...i, product, max: product.sizes[i.size] ?? 0 }] : [];
    });
    const setQuantity = (id: string, size: string, q: number) => {
      const max = byId.get(id)?.sizes[size] ?? 0;
      const next = Math.min(q, max, 20);
      cartStore.set(
        cartStore.get().flatMap((i) => {
          if (i.id !== id || i.size !== size) return [i];
          return next > 0 ? [{ ...i, q: next }] : [];
        })
      );
    };
    return {
      lang,
      setLang: langStore.set,
      t: STRINGS[lang],
      products,
      cart,
      cartCount: cart.reduce((n, i) => n + i.q, 0),
      cartSubtotal: round2(cart.reduce((sum, i) => sum + i.product.sale * i.q, 0)),
      addToCart: (product, size, q = 1) => {
        const current = cartStore.get();
        const found = current.find((i) => i.id === product.id && i.size === size);
        if (!found) cartStore.set([...current, { id: product.id, size, q: 0 }]);
        setQuantity(product.id, size, (found?.q ?? 0) + q);
      },
      setQuantity,
      clearCart: () => cartStore.set(EMPTY),
      panel,
      setPanel,
      quickBuy,
      setQuickBuy,
    };
  }, [products, items, lang, panel, quickBuy]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useKelmeStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useKelmeStore must be used within KelmeStoreProvider');
  return ctx;
}
