'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { useKelmeStore } from '../../context/KelmeStoreContext';
import { ALL_STORE_PRODUCTS, UI_STRINGS } from '../../data/kelmeOfficialData';
import KelmeProductCard from '../../components/KelmeProductCard';

export default function SearchClient({ initialQuery = '' }: { initialQuery?: string }) {
  const { lang } = useKelmeStore();
  const [query, setQuery] = useState(initialQuery);
  const t = UI_STRINGS[lang];

  const trimmed = query.trim().toLowerCase();

  const results = useMemo(() => {
    if (!trimmed) return ALL_STORE_PRODUCTS;
    return ALL_STORE_PRODUCTS.filter(
      (p) =>
        p.title.toLowerCase().includes(trimmed) ||
        p.titleKa.toLowerCase().includes(trimmed) ||
        p.category.toLowerCase().includes(trimmed) ||
        p.handle.toLowerCase().includes(trimmed)
    );
  }, [trimmed]);

  return (
    <div className="w-full pb-20">
      {/* Search Header */}
      <div className="bg-neutral-50 border-b border-[#deddde] py-12 px-4 sm:px-6">
        <div className="max-w-2xl mx-auto flex flex-col items-center gap-6 text-center">
          <h1 className="kelme-heading text-[26px] sm:text-[34px] text-black">
            {trimmed
              ? lang === 'ka'
                ? `ძიების შედეგები: "${trimmed}"`
                : `Search results for "${trimmed}"`
              : lang === 'ka'
              ? 'მოძებნეთ პროდუქცია'
              : 'Search our store'}
          </h1>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="w-full relative flex items-center"
          >
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full bg-white border-2 border-black px-5 py-3 text-sm sm:text-base text-black rounded-none outline-none focus:ring-1 focus:ring-black"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-4 text-black/50 hover:text-black text-sm"
              >
                ✕
              </button>
            )}
          </form>

          <p className="text-xs uppercase font-semibold text-black/60 tracking-wider">
            {results.length}{' '}
            {lang === 'ka'
              ? results.length === 1
                ? 'პროდუქტი ნაპოვნია'
                : 'პროდუქტი ნაპოვნია'
              : results.length === 1
              ? 'product found'
              : 'products found'}
          </p>
        </div>
      </div>

      {/* Main Results Grid */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 mt-10">
        {results.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {results.map((product) => (
              <KelmeProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="py-16 text-center flex flex-col items-center gap-4">
            <p className="text-base text-black/70">
              {lang === 'ka'
                ? `შედეგები ვერ მოიძებნა "${query}"-ისთვის. სცადეთ სხვა საძიებო სიტყვა.`
                : `No results found for "${query}". Check your spelling or use different keywords.`}
            </p>
            <Link href="/" className="kelme-pill-btn mt-2">
              {t.continueShopping}
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
