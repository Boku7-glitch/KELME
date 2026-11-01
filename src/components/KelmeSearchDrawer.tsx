'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useKelmeStore } from '../context/KelmeStoreContext';
import { ALL_STORE_PRODUCTS, UI_STRINGS } from '../data/kelmeOfficialData';

const POPULAR_SEARCH_TERMS = [
  'Indoor Cup',
  'Precision',
  'Elite',
  'Goleiro',
  'Kids',
  'Running',
  'Final Elastic',
];

export default function KelmeSearchDrawer() {
  const { isSearchOpen, setIsSearchOpen, lang, formatMoney } = useKelmeStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const t = UI_STRINGS[lang];

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setQuery('');
    }
  }, [isSearchOpen]);

  if (!isSearchOpen) return null;

  const trimmed = query.trim().toLowerCase();
  const results = trimmed
    ? ALL_STORE_PRODUCTS.filter(
        (p) =>
          p.title.toLowerCase().includes(trimmed) ||
          p.titleKa.toLowerCase().includes(trimmed) ||
          p.category.toLowerCase().includes(trimmed) ||
          p.handle.toLowerCase().includes(trimmed)
      ).slice(0, 6)
    : [];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (trimmed) {
      setIsSearchOpen(false);
      router.push(`/search?q=${encodeURIComponent(trimmed)}`);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-start">
      {/* Backdrop */}
      <div
        className="kelme-overlay-fade fixed inset-0 bg-black/50"
        onClick={() => setIsSearchOpen(false)}
        aria-hidden="true"
      />

      {/* Search Header Panel */}
      <div className="kelme-mega-menu-enter relative z-10 w-full bg-white border-b border-[#deddde] shadow-xl py-6 px-4 sm:px-8 md:px-16">
        <div className="max-w-4xl mx-auto flex flex-col gap-5">
          {/* Top Row: Search Input + Close */}
          <form onSubmit={handleSearchSubmit} className="flex items-center gap-4">
            <div className="flex-1 relative flex items-center border-b-2 border-black pb-2">
              <svg
                width="22"
                height="22"
                viewBox="0 0 38 38"
                fill="none"
                className="text-black/60 shrink-0 mr-3"
              >
                <path
                  d="M14 28C17.506 28 20.703 26.702 23.159 24.573L36 37.414L37.414 36L24.573 23.159C26.702 20.703 28 17.506 28 14C28 6.268 21.732 0 14 0C6.268 0 0 6.268 0 14C0 21.732 6.268 28 14 28ZM14 2C20.617 2 26 7.383 26 14C26 20.617 20.617 26 14 26C7.383 26 2 20.617 2 14C2 7.383 7.383 2 14 2Z"
                  fill="currentColor"
                />
              </svg>
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="w-full text-[18px] sm:text-[22px] outline-none text-black placeholder:text-black/35 font-medium bg-transparent"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="text-sm text-black/40 hover:text-black cursor-pointer px-2"
                >
                  ✕
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setIsSearchOpen(false)}
              className="p-2 text-[#231f20] opacity-60 hover:opacity-100 transition-opacity cursor-pointer text-2xl"
              aria-label="Close search"
            >
              ✕
            </button>
          </form>

          {/* Quick Suggestions Tags */}
          <div className="flex items-center gap-2 flex-wrap text-xs text-black/60">
            <span className="font-semibold uppercase tracking-wider text-[11px] text-black">
              {lang === 'ka' ? 'პოპულარული:' : 'Popular:'}
            </span>
            {POPULAR_SEARCH_TERMS.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setQuery(term)}
                className="px-2.5 py-1 rounded-full bg-neutral-100 hover:bg-neutral-200 text-black/80 hover:text-black transition-colors cursor-pointer"
              >
                {term}
              </button>
            ))}
          </div>

          {/* Predictive Results Grid */}
          {trimmed && (
            <div className="pt-4 border-t border-neutral-100 max-h-[60vh] overflow-y-auto">
              {results.length > 0 ? (
                <div className="flex flex-col gap-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {results.map((product) => {
                      const title = lang === 'ka' ? product.titleKa : product.title;
                      return (
                        <Link
                          key={product.id}
                          href={`/products/${product.handle}`}
                          onClick={() => setIsSearchOpen(false)}
                          className="flex items-center gap-3 p-2 rounded hover:bg-neutral-50 transition-colors border border-transparent hover:border-neutral-200"
                        >
                          <img
                            src={product.primaryImg}
                            alt={title}
                            className="w-16 h-16 object-contain bg-white rounded shrink-0"
                          />
                          <div className="min-w-0 flex flex-col gap-0.5">
                            <p className="text-[13px] font-bold text-black line-clamp-1">
                              {title}
                            </p>
                            <span className="text-[12px] text-[#ed1c24] font-semibold">
                              {formatMoney(product.salePrice)}
                            </span>
                            <span className="text-[11px] text-black/40 uppercase">
                              {product.category}
                            </span>
                          </div>
                        </Link>
                      );
                    })}
                  </div>

                  <div className="pt-3 text-center">
                    <button
                      type="button"
                      onClick={handleSearchSubmit}
                      className="text-xs font-bold uppercase tracking-wider text-black hover:opacity-70 underline cursor-pointer"
                    >
                      {lang === 'ka'
                        ? `ყველა შედეგის ნახვა (${trimmed}) →`
                        : `View all results for "${trimmed}" →`}
                    </button>
                  </div>
                </div>
              ) : (
                <p className="py-8 text-center text-sm text-black/50">
                  {lang === 'ka'
                    ? `შედეგები ვერ მოიძებნა "${query}"-ისთვის`
                    : `No products found matching "${query}"`}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
