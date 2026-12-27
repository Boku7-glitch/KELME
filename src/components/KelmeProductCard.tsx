'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useKelmeStore } from '../context/KelmeStoreContext';
import { productHref, productTitle, totalStock } from '../lib/catalog';
import { Product } from '../types/store';
import Price, { SaleBadge } from './Price';

export default function KelmeProductCard({ product, eager = false }: { product: Product; eager?: boolean }) {
  const { lang, t, setQuickBuy } = useKelmeStore();
  const title = productTitle(product, lang);
  const soldOut = totalStock(product) === 0;

  return (
    <article className="group/card kelme-card-revealed flex flex-col gap-3">
      <div className="relative aspect-square w-full bg-white overflow-hidden border border-neutral-200/70 hover:shadow-md transition-shadow duration-300">
        <SaleBadge product={product} />
        {/* The title below is the real link; this one is skipped by keyboards and screen readers. */}
        <Link href={productHref(product)} className="relative block w-full h-full" tabIndex={-1} aria-hidden="true">
          <Image
            src={product.img}
            alt=""
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 72vw"
            loading={eager ? 'eager' : 'lazy'}
            className={`object-contain transition-transform duration-300 group-hover/card:scale-105 ${soldOut ? 'opacity-50' : ''}`}
          />
        </Link>
        {soldOut ? (
          <span className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-white border border-black text-xs font-semibold px-3 py-1.5 whitespace-nowrap">
            {t.soldOut}
          </span>
        ) : (
          <button
            type="button"
            onClick={() => setQuickBuy(product)}
            aria-label={`${t.quickAdd}: ${title}`}
            className="kelme-quick-add-btn absolute bottom-3 left-1/2 z-10 cursor-pointer"
          >
            <svg aria-hidden="true" fill="none" width="14" height="14" viewBox="0 0 12 12">
              <path d="M6 0v12M0 6h12" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>
        )}
      </div>
      <div className="flex flex-col items-center text-center gap-1 px-1">
        <h3 className="text-[14px] sm:text-[15px] leading-snug font-normal">
          <Link href={productHref(product)} className="hover:opacity-70 transition-opacity">
            {title}
          </Link>
        </h3>
        <Price product={product} />
      </div>
    </article>
  );
}

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-8 sm:gap-x-6 lg:gap-x-8">
      {products.map((p, i) => (
        <KelmeProductCard key={p.id} product={p} eager={i < 4} />
      ))}
    </div>
  );
}
