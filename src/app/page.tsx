'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Carousel from '../components/Carousel';
import HeroSlideshow from '../components/HeroSlideshow';
import KelmeProductCard from '../components/KelmeProductCard';
import PromoVideo from '../components/PromoVideo';
import { useKelmeStore } from '../context/KelmeStoreContext';
import { NEWS, TEAM_IMAGES } from '../data/content';
import { CATEGORIES, SHOP_CONFIG } from '../data/storeConfig';
import { productsIn } from '../lib/catalog';
import { CategoryKey } from '../types/store';

const H2 = 'kelme-heading text-[24px] sm:text-[28px] lg:text-[31px]';

function ProductRow({ title, category }: { title: string; category: CategoryKey }) {
  const { products, t } = useKelmeStore();
  return (
    <section className="py-12 lg:py-20 px-5 md:px-8 lg:px-12 flex flex-col gap-8">
      <h2 className={H2}>{title}</h2>
      <Carousel label={title} columns="auto-cols-[72%] sm:auto-cols-[38%] lg:auto-cols-[calc((100%-72px)/4)]">
        {productsIn(products, category).slice(0, 10).map((p) => (
          <KelmeProductCard key={p.id} product={p} />
        ))}
      </Carousel>
      <Link href={`/collections/${category}`} className="kelme-pill-btn self-center" aria-label={`${t.seeMore}: ${title}`}>
        {t.seeMore}
      </Link>
    </section>
  );
}

export default function HomePage() {
  const { lang, t } = useKelmeStore();
  const d = SHOP_CONFIG;

  return (
    <>
      <h1 className="sr-only">KELME საქართველო</h1>
      <HeroSlideshow />
      <ProductRow title={t.footballTitle} category="football" />
      <PromoVideo />

      <section className="py-12 lg:py-20 px-5 md:px-8 lg:px-12 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div>
            <h2 className={H2}>{t.teamTitle}</h2>
            <p className="mt-2 max-w-2xl text-neutral-700">{t.teamText}</p>
          </div>
          <Link href="/team" className="kelme-pill-btn shrink-0 self-start md:self-auto">
            {t.teamBtn}
          </Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {TEAM_IMAGES.map((src) => (
            <div key={src} className="group relative h-[260px] sm:h-[420px] lg:h-[520px] overflow-hidden bg-neutral-200">
              <Image src={src} alt="" fill sizes="(min-width: 1024px) 25vw, 50vw" className="kelme-zoom-image object-cover" />
            </div>
          ))}
        </div>
      </section>

      <ProductRow title={t.sportTitle} category="sport" />

      <section className="px-5 md:px-8 lg:px-12 pb-12 lg:pb-20 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
        {Object.entries(CATEGORIES).map(([key, c]) => (
          <Link key={key} href={`/collections/${key}`} className="group relative aspect-square overflow-hidden bg-neutral-100 border-b-4 p-4 sm:p-6 flex flex-col justify-between" style={{ borderColor: c.color }}>
            <span>
              <span className="kelme-heading block text-[18px] sm:text-[24px]">{c[lang]}</span>
              <span className="text-[13px] text-neutral-700 max-sm:hidden">{lang === 'ka' ? c.descKa : c.descEn}</span>
            </span>
            <Image src={`/cut/${c.heroProductId}.webp`} alt="" width={360} height={200} className="w-full h-auto transition-transform duration-500 group-hover:scale-105" />
          </Link>
        ))}
      </section>

      <section className="border-t border-[#d9d9d9] py-12 lg:py-16 px-5 md:px-8 lg:px-12">
        <h2 className={H2}>{t.visitTitle}</h2>
        <dl className="mt-6 grid md:grid-cols-3 gap-6 text-[15px]">
          {[
            [t.address, d.address[lang]],
            [t.hours, d.hours[lang]],
            [t.delivery, t.deliveryText],
          ].map(([term, text]) => (
            <div key={term} className="border-l-2 border-black pl-4">
              <dt className="font-bold">{term}</dt>
              <dd className="text-neutral-700 mt-1">{text}</dd>
            </div>
          ))}
        </dl>
        <a href={d.messenger} target="_blank" rel="noopener noreferrer" className="kelme-pill-btn mt-8">
          {t.writeUs}
        </a>
      </section>

      <section className="border-t border-[#d9d9d9] py-12 lg:py-20 px-5 md:px-8 lg:px-12 grid md:grid-cols-3 gap-8 lg:gap-10">
        {NEWS.map((post) => (
          <article key={post.id} className="flex flex-col gap-3">
            <div className="relative aspect-square overflow-hidden bg-neutral-100 mb-2">
              <Image src={post.img} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
            </div>
            <p className="kelme-heading text-[12px] text-neutral-700">{post.category[lang]}</p>
            <h2 className="kelme-heading text-[19px] lg:text-[22px] leading-tight">{post.title[lang]}</h2>
            <p className="text-neutral-800 leading-relaxed">{post.text[lang]}</p>
          </article>
        ))}
      </section>
    </>
  );
}
