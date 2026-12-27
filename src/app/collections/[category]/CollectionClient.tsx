'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Breadcrumbs from '../../../components/Breadcrumbs';
import { ProductGrid } from '../../../components/KelmeProductCard';
import { useKelmeStore } from '../../../context/KelmeStoreContext';
import { COLLECTION_BANNER } from '../../../data/content';
import { CATEGORIES } from '../../../data/storeConfig';
import { CollectionKey, productsIn } from '../../../lib/catalog';

type Sort = 'featured' | 'asc' | 'desc';

export default function CollectionClient({ category }: { category: CollectionKey }) {
  const { products, lang, t } = useKelmeStore();
  const [sort, setSort] = useState<Sort>('featured');
  const [size, setSize] = useState<string | null>(null);

  const c = category === 'all' || category === 'sale' ? null : CATEGORIES[category];
  const title = c ? c[lang] : category === 'all' ? t.all : t.sale;
  const description = c ? (lang === 'ka' ? c.descKa : c.descEn) : category === 'all' ? t.allDesc : t.saleDesc;

  const inCollection = productsIn(products, category);
  // Only sizes that can really be bought.
  const sizes = [...new Set(inCollection.flatMap((p) => Object.keys(p.sizes).filter((s) => p.sizes[s] > 0)))].sort(
    (a, b) => Number(a) - Number(b)
  );
  const shown = size ? inCollection.filter((p) => p.sizes[size] > 0) : [...inCollection];
  if (sort !== 'featured') shown.sort((a, b) => (sort === 'asc' ? a.sale - b.sale : b.sale - a.sale));

  return (
    <div className="pb-20">
      <div className="relative h-[240px] sm:h-[320px] bg-black overflow-hidden flex items-center justify-center">
        <Image src={COLLECTION_BANNER} alt="" fill sizes="100vw" loading="eager" className="object-cover opacity-60" />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 px-6 text-center text-white flex flex-col items-center gap-3">
          <Breadcrumbs light items={[{ label: title }]} />
          <h1 className="kelme-heading text-[28px] sm:text-[42px] leading-none">{title}</h1>
          <p className="text-[15px]">{description}</p>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 mt-8 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-[#deddde] pb-6">
          <div className="flex flex-col gap-3">
            <p className="text-sm font-semibold" role="status">
              {shown.length} {t.products}
            </p>
            <div role="group" aria-label={t.size} className="flex flex-wrap items-center gap-1.5">
              {[null, ...sizes].map((s) => (
                <button
                  key={s ?? 'all'}
                  type="button"
                  aria-pressed={size === s}
                  onClick={() => setSize(s)}
                  className={`text-[13px] min-w-9 h-9 px-2.5 border cursor-pointer transition-colors ${
                    size === s ? 'border-black bg-black text-white' : 'border-neutral-300 hover:border-black'
                  }`}
                >
                  {s ?? t.allSizes}
                </button>
              ))}
            </div>
          </div>
          <label className="flex items-center gap-3 text-[13px] font-semibold shrink-0">
            {t.sortBy}
            <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="border border-neutral-400 bg-white px-3 py-2 cursor-pointer">
              <option value="featured">{t.sortFeatured}</option>
              <option value="asc">{t.sortAsc}</option>
              <option value="desc">{t.sortDesc}</option>
            </select>
          </label>
        </div>
        {shown.length ? <ProductGrid products={shown} /> : <p className="py-20 text-center font-bold">{t.noProducts}</p>}
      </div>
    </div>
  );
}
