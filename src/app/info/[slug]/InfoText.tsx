'use client';

import React from 'react';
import { useKelmeStore } from '../../../context/KelmeStoreContext';
import { INFO_PAGES } from '../../../data/infoPages';
import { SHOP_CONFIG } from '../../../data/storeConfig';

export default function InfoText({ slug }: { slug: string }) {
  const { lang, t } = useKelmeStore();
  const page = INFO_PAGES[slug][lang];
  return (
    <article className="max-w-2xl mx-auto px-5 py-12 lg:py-16 flex flex-col gap-4 leading-relaxed">
      <h1 className="kelme-heading text-[28px] sm:text-[36px] mb-2">{page.title}</h1>
      {page.body.map((p) => (
        <p key={p}>{p}</p>
      ))}
      <a href={SHOP_CONFIG.messenger} target="_blank" rel="noopener noreferrer" className="kelme-pill-btn self-start mt-4">
        {t.writeUs}
      </a>
    </article>
  );
}
