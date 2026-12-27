'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useKelmeStore } from '../context/KelmeStoreContext';
import { productHref, productTitle, searchProducts } from '../lib/catalog';
import Dialog, { CloseButton } from './Dialog';
import { SearchIcon } from './icons';
import Price from './Price';

const POPULAR = ['Heritage', 'Elite', 'Turf', 'Madrid', 'Valencia', 'Doha'];

export default function KelmeSearchDrawer() {
  const { products, lang, t, setPanel } = useKelmeStore();
  const [query, setQuery] = useState('');
  const input = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const close = () => setPanel(null);

  const q = query.trim();
  const found = q ? searchProducts(products, q) : [];

  useEffect(() => input.current?.focus(), []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!q) return;
    close();
    router.push(`/search?q=${encodeURIComponent(q)}`);
  };

  return (
    <Dialog label={t.search} place="top" onClose={close}>
      <div className="max-w-4xl mx-auto flex flex-col gap-5 py-6 px-4 sm:px-8">
        <form onSubmit={submit} role="search" className="flex items-center gap-3">
          <div className="flex-1 flex items-center gap-3 border-b-2 border-black pb-2">
            <SearchIcon />
            <input
              ref={input}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label={t.searchTitle}
              placeholder={t.searchPlaceholder}
              className="w-full text-[18px] sm:text-[22px] outline-none placeholder:text-neutral-500 bg-transparent"
            />
          </div>
          <CloseButton label={t.close} onClick={close} />
        </form>

        <div className="flex items-center gap-2 flex-wrap text-[13px]">
          <span className="font-semibold">{t.popular}</span>
          {POPULAR.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => setQuery(term)}
              className="px-3 py-1.5 rounded-full bg-neutral-100 hover:bg-neutral-200 cursor-pointer"
            >
              {term}
            </button>
          ))}
        </div>

        <p role="status" className={q ? 'text-sm text-neutral-700' : 'sr-only'}>
          {q && (found.length ? `${found.length} ${t.found}` : t.notFound)}
        </p>
        {found.length > 0 && (
          <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {found.slice(0, 6).map((p) => (
              <li key={p.id}>
                <Link href={productHref(p)} onClick={close} className="flex items-center gap-3 p-2 border border-transparent hover:border-neutral-300">
                  <Image src={p.img} alt="" width={64} height={64} className="w-16 h-16 object-contain shrink-0" />
                  <span className="flex flex-col gap-0.5 text-[13px]">
                    <span className="font-bold">{productTitle(p, lang)}</span>
                    <Price product={p} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
        {found.length > 6 && (
          <Link href={`/search?q=${encodeURIComponent(q)}`} onClick={close} className="self-center text-sm font-bold underline">
            {t.viewAll}
          </Link>
        )}
      </div>
    </Dialog>
  );
}
