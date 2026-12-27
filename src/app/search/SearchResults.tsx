'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import Field, { formValues } from '../../components/Field';
import { ProductGrid } from '../../components/KelmeProductCard';
import { useKelmeStore } from '../../context/KelmeStoreContext';
import { searchProducts } from '../../lib/catalog';

export default function SearchResults({ query }: { query: string }) {
  const { products, t } = useKelmeStore();
  const router = useRouter();
  const found = query.trim() ? searchProducts(products, query) : products;

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 py-10 flex flex-col gap-8">
      <h1 className="kelme-heading text-[28px] sm:text-[36px]">{t.searchTitle}</h1>
      <form
        key={query}
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          router.push(`/search?q=${encodeURIComponent(formValues(e.currentTarget).q)}`);
        }}
        className="flex items-end gap-3 max-w-xl"
      >
        <div className="flex-1">
          <Field label={t.searchPlaceholder} name="q" type="search" defaultValue={query} />
        </div>
        <button type="submit" className="kelme-pill-btn">
          {t.search}
        </button>
      </form>
      <p role="status">{found.length ? `${found.length} ${t.found}` : t.notFound}</p>
      <ProductGrid products={found} />
    </div>
  );
}
