'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { useKelmeStore } from '../../../context/KelmeStoreContext';
import {
  COLLECTIONS_META,
  getProductsByCategory,
  UI_STRINGS,
} from '../../../data/kelmeOfficialData';
import KelmeProductCard from '../../../components/KelmeProductCard';

export default function CollectionClient({ category }: { category: string }) {
  const { lang } = useKelmeStore();
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'name-asc'>('featured');
  const [selectedSizeFilter, setSelectedSizeFilter] = useState<string | null>(null);

  const t = UI_STRINGS[lang];

  const meta = COLLECTIONS_META[category] || {
    title: category.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
    titleKa: category.replace(/-/g, ' '),
    description: 'Explore our latest official Kelme footwear, sportswear, and equipment collection.',
    descriptionKa: 'აღმოაჩინეთ Kelme-ს უახლესი ოფიციალური სპორტული ფეხსაცმელი, ტანსაცმელი და ეკიპირება.',
    bannerImg: 'https://kelme.com/cdn/shop/files/Banner_Vuelta_al_Deporte.png?v=1790064671&width=3200',
    category: 'Footwear',
  };

  const rawProducts = useMemo(() => getProductsByCategory(category), [category]);

  const allAvailableSizes = useMemo(() => {
    const set = new Set<string>();
    rawProducts.forEach((p) => p.sizes?.forEach((s) => set.add(s)));
    return Array.from(set).sort((a, b) => parseInt(a, 10) - parseInt(b, 10));
  }, [rawProducts]);

  const filteredProducts = useMemo(() => {
    if (!selectedSizeFilter) return rawProducts;
    return rawProducts.filter((p) => p.sizes.includes(selectedSizeFilter));
  }, [rawProducts, selectedSizeFilter]);

  const sortedProducts = useMemo(() => {
    const list = [...filteredProducts];
    if (sortBy === 'price-asc') {
      return list.sort((a, b) => a.salePrice - b.salePrice);
    }
    if (sortBy === 'price-desc') {
      return list.sort((a, b) => b.salePrice - a.salePrice);
    }
    if (sortBy === 'name-asc') {
      const getTitle = (p: typeof list[0]) => (lang === 'ka' ? p.titleKa : p.title);
      return list.sort((a, b) => getTitle(a).localeCompare(getTitle(b)));
    }
    return list;
  }, [filteredProducts, sortBy, lang]);

  const pageTitle = lang === 'ka' ? meta.titleKa : meta.title;
  const pageDesc = lang === 'ka' ? meta.descriptionKa : meta.description;

  return (
    <div className="w-full pb-20">
      {/* Category Banner */}
      <div className="relative w-full h-[260px] sm:h-[340px] lg:h-[400px] bg-black overflow-hidden flex items-center justify-center">
        <img
          src={meta.bannerImg}
          alt={pageTitle}
          className="w-full h-full object-cover object-center opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white flex flex-col items-center gap-3">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 text-xs text-white/70 uppercase tracking-widest mb-1">
            <Link href="/" className="hover:text-white transition-colors">
              {lang === 'ka' ? 'მთავარი' : 'Home'}
            </Link>
            <span>/</span>
            <span>{lang === 'ka' ? 'კოლექციები' : 'Collections'}</span>
            <span>/</span>
            <span className="text-white font-semibold">{pageTitle}</span>
          </nav>

          <h1 className="kelme-heading text-[28px] sm:text-[38px] lg:text-[46px] tracking-tight leading-none text-white drop-shadow">
            {pageTitle}
          </h1>

          {pageDesc && (
            <p className="max-w-2xl text-[14px] sm:text-[16px] text-white/90 leading-relaxed font-normal">
              {pageDesc}
            </p>
          )}
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 mt-8 sm:mt-12 flex flex-col gap-8">
        {/* Toolbar: Count, Size Filter Chips & Sort Select */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#deddde] pb-6">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="text-sm font-semibold text-black uppercase tracking-wider">
              {sortedProducts.length}{' '}
              {lang === 'ka'
                ? sortedProducts.length === 1
                  ? 'პროდუქტი'
                  : 'პროდუქტი'
                : sortedProducts.length === 1
                ? 'Product'
                : 'Products'}
            </span>

            {/* Quick Size Filter Chips */}
            {allAvailableSizes.length > 0 && (
              <div className="hidden sm:flex items-center gap-1.5 ml-4">
                <span className="text-xs text-black/50 uppercase font-medium">
                  {lang === 'ka' ? 'ზომა:' : 'Size:'}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedSizeFilter(null)}
                  className={`text-xs px-2.5 py-1 border transition-colors cursor-pointer ${
                    selectedSizeFilter === null
                      ? 'border-black bg-black text-white'
                      : 'border-neutral-200 bg-white text-black hover:border-black'
                  }`}
                >
                  {lang === 'ka' ? 'ყველა' : 'All'}
                </button>
                {allAvailableSizes.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() =>
                      setSelectedSizeFilter(selectedSizeFilter === sz ? null : sz)
                    }
                    className={`text-xs px-2.5 py-1 border transition-colors cursor-pointer ${
                      selectedSizeFilter === sz
                        ? 'border-black bg-black text-white'
                        : 'border-neutral-200 bg-white text-black hover:border-black'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Sort Selector */}
          <div className="flex items-center gap-3 self-end md:self-auto">
            <label className="text-xs uppercase font-semibold text-black/60 tracking-wider">
              {lang === 'ka' ? 'დალაგება:' : 'Sort by:'}
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="text-xs uppercase font-semibold border border-[#d9d9d9] bg-white px-3 py-2 outline-none focus:border-black cursor-pointer tracking-wider"
            >
              <option value="featured">
                {lang === 'ka' ? 'რჩეული' : 'Featured'}
              </option>
              <option value="price-asc">
                {lang === 'ka' ? 'ფასი: დაბლიდან მაღლა' : 'Price: Low to High'}
              </option>
              <option value="price-desc">
                {lang === 'ka' ? 'ფასი: მაღლიდან დაბლა' : 'Price: High to Low'}
              </option>
              <option value="name-asc">
                {lang === 'ka' ? 'სახელი: A - Z' : 'Name: A - Z'}
              </option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        {sortedProducts.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {sortedProducts.map((product, idx) => (
              <KelmeProductCard
                key={product.id}
                product={product}
                revealed={true}
                animationDelay={`${Math.min(idx * 0.04, 0.4)}s`}
              />
            ))}
          </div>
        ) : (
          <div className="py-20 flex flex-col items-center justify-center text-center gap-4">
            <p className="text-lg font-bold text-black">
              {lang === 'ka'
                ? 'ამ კატეგორიაში პროდუქტები ვერ მოიძებნა'
                : 'No products found in this category'}
            </p>
            <Link href="/" className="kelme-pill-btn">
              {t.continueShopping}
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
