'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Breadcrumbs from '../../../components/Breadcrumbs';
import { ProductGrid } from '../../../components/KelmeProductCard';
import Price, { SaleBadge } from '../../../components/Price';
import Quantity from '../../../components/Quantity';
import SizePicker from '../../../components/SizePicker';
import { useKelmeStore } from '../../../context/KelmeStoreContext';
import { CATEGORIES } from '../../../data/storeConfig';
import { colorName, productHref, productTitle, totalStock } from '../../../lib/catalog';
import { Product } from '../../../types/store';

const Details = ({ title, open, children }: { title: string; open?: boolean; children: React.ReactNode }) => (
  <details open={open} className="group py-4">
    <summary className="flex items-center justify-between font-bold text-sm cursor-pointer list-none [&::-webkit-details-marker]:hidden">
      {title}
      <span aria-hidden="true" className="text-lg leading-none group-open:rotate-45 transition-transform">+</span>
    </summary>
    <div className="pt-3 text-sm text-neutral-700 leading-relaxed flex flex-col gap-2">{children}</div>
  </details>
);

export default function ProductDetailClient({ product }: { product: Product }) {
  const { products, lang, t, addToCart, setPanel } = useKelmeStore();
  const [size, setSize] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [missing, setMissing] = useState(false);

  const title = productTitle(product, lang);
  const category = CATEGORIES[product.cat];
  const soldOut = totalStock(product) === 0;
  const others = products.filter((p) => p.model === product.model && p.id !== product.id);
  const related = products.filter((p) => p.cat === product.cat && p.model !== product.model && totalStock(p) > 0).slice(0, 4);

  const add = (next: 'cart' | 'checkout') => {
    if (!size) return setMissing(true);
    addToCart(product, size, quantity);
    setPanel(next);
  };

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 pb-20">
      <div className="py-5 border-b border-[#deddde]/60">
        <Breadcrumbs items={[{ label: category[lang], href: `/collections/${product.cat}` }, { label: title }]} />
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
        <div className="lg:sticky lg:top-28">
          <div className="relative aspect-square bg-white border border-neutral-200">
            <SaleBadge product={product} />
            <Image src={product.img} alt={`KELME ${title}`} fill sizes="(min-width: 1024px) 50vw, 100vw" loading="eager" fetchPriority="high" className="object-contain p-4 sm:p-8" />
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div>
            <p className="text-[13px] text-neutral-700">
              {category[lang]} · {t.code}: {product.id}
            </p>
            <h1 className="kelme-heading text-[24px] sm:text-[32px] leading-tight mt-1">{title}</h1>
          </div>
          <div className="flex items-center gap-4 py-3 border-y border-[#deddde]/70">
            <Price product={product} large />
            <span className={`text-[13px] font-semibold px-2.5 py-1 ${soldOut ? 'bg-neutral-100 text-neutral-700' : 'bg-emerald-50 text-emerald-800'}`}>
              {soldOut ? t.soldOut : t.inStock}
            </span>
          </div>

          {others.length > 0 && (
            <div>
              <h2 className="text-[13px] font-semibold mb-2">{t.otherColors}</h2>
              <ul className="flex flex-wrap gap-2">
                {others.map((p) => (
                  <li key={p.id}>
                    <Link href={productHref(p)} className="block border border-neutral-300 hover:border-black p-1" title={colorName(p.color, lang)}>
                      <Image src={p.img} alt={colorName(p.color, lang)} width={64} height={64} className="w-16 h-16 object-contain" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <SizePicker
            product={product}
            size={size}
            missing={missing}
            onChange={(s) => {
              setSize(s);
              setQuantity((q) => Math.min(q, product.sizes[s]));
            }}
          />

          <div className="flex items-center gap-3">
            <Quantity value={quantity} max={size ? product.sizes[size] : 1} onChange={setQuantity} />
            <button type="button" disabled={soldOut} onClick={() => add('cart')} className="kelme-pill-btn flex-1 min-h-11">
              {t.addToCart}
            </button>
          </div>
          <button
            type="button"
            disabled={soldOut}
            onClick={() => add('checkout')}
            className="w-full min-h-12 border-2 border-black font-bold rounded-full hover:bg-black hover:text-white transition-colors cursor-pointer disabled:opacity-40 disabled:pointer-events-none"
          >
            {t.buyNow}
          </button>

          <div className="divide-y divide-[#deddde] border-y border-[#deddde]">
            <Details title={t.details} open>
              <p>{lang === 'ka' ? category.descKa : category.descEn}</p>
              <p>
                {t.colorLabel}: {colorName(product.color, lang)}
              </p>
            </Details>
            <Details title={t.shippingReturns}>
              <p>{t.deliveryText}</p>
              <p>{t.shippingTime}</p>
              <p>{t.returns}</p>
            </Details>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16 pt-12 border-t border-[#deddde]">
          <h2 className="kelme-heading text-[22px] sm:text-[28px] mb-8">{t.related}</h2>
          <ProductGrid products={related} />
        </section>
      )}
    </div>
  );
}
