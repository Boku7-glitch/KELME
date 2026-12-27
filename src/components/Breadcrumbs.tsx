'use client';

import React from 'react';
import Link from 'next/link';
import { useKelmeStore } from '../context/KelmeStoreContext';

export default function Breadcrumbs({ items, light = false }: { items: { label: string; href?: string }[]; light?: boolean }) {
  const { t } = useKelmeStore();
  return (
    <nav aria-label="Breadcrumb" className={`text-[13px] ${light ? 'text-white' : 'text-neutral-700'}`}>
      <ol className="flex flex-wrap items-center gap-2">
        {[{ label: t.home, href: '/' }, ...items].map((item, i) => (
          <li key={item.label} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            {item.href ? (
              <Link href={item.href} className="hover:underline">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="font-semibold">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
