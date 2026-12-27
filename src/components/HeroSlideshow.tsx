'use client';

import React, { useEffect, useState } from 'react';
import { getImageProps } from 'next/image';
import Link from 'next/link';
import { useKelmeStore } from '../context/KelmeStoreContext';
import { HERO_SLIDES } from '../data/content';
import { ArrowIcon } from './icons';

/** Loads only the picture the screen needs: the tall one on phones, the wide one elsewhere. */
function SlideImage({ slide, first }: { slide: (typeof HERO_SLIDES)[number]; first: boolean }) {
  const common = { alt: '', sizes: '100vw', fill: true as const };
  const { srcSet: desktop } = getImageProps({ ...common, src: slide.desktopImg }).props;
  const { srcSet: mobile, ...img } = getImageProps({ ...common, src: slide.mobileImg }).props;
  return (
    <picture>
      <source media="(min-width: 700px)" srcSet={desktop} sizes="100vw" />
      <source srcSet={mobile} sizes="100vw" />
      <img {...img} alt="" loading="eager" fetchPriority={first ? 'high' : 'auto'} className="object-cover object-center kelme-slide-active-img" />
    </picture>
  );
}

export default function HeroSlideshow() {
  const { lang, t } = useKelmeStore();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = HERO_SLIDES.length;
  const slide = HERO_SLIDES[index];

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % count), 4500);
    return () => clearInterval(timer);
    // `index` restarts the timer after a manual change.
  }, [paused, count, index]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="KELME"
      className="group/carousel relative w-full bg-black overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        key={slide.id}
        className={`relative min-h-[520px] sm:min-h-[620px] lg:min-h-[720px] flex justify-center px-6 py-20 ${slide.bottom ? 'items-end' : 'items-center'}`}
      >
        <SlideImage slide={slide} first={index === 0} />
        <div className="absolute inset-0 bg-black/20" style={{ backgroundImage: slide.gradient }} />
        <div className="relative z-10 max-w-2xl flex flex-col items-center text-center gap-5 kelme-slide-active-prose">
          <h2 className="kelme-heading text-white text-[28px] sm:text-[40px] lg:text-[52px] leading-[1.1] drop-shadow-md">{slide.title[lang]}</h2>
          {slide.subtitle[lang] && <p className="text-white text-[16px] sm:text-[20px] font-medium drop-shadow">{slide.subtitle[lang]}</p>}
          <Link
            href={slide.href}
            className="kelme-pill-btn kelme-pill-btn-hero"
            style={{ '--btn-bg': '#ffffff', '--btn-text': slide.buttonText, '--btn-outline': '#ffffff' } as React.CSSProperties}
          >
            {slide.button[lang]}
          </Link>
        </div>
      </div>

      <button type="button" onClick={() => setIndex((index - 1 + count) % count)} aria-label={t.previous} className="kelme-circle-btn kelme-circle-btn--prev max-sm:hidden! absolute left-6 top-1/2 z-20 cursor-pointer">
        <ArrowIcon dir="prev" />
      </button>
      <button type="button" onClick={() => setIndex((index + 1) % count)} aria-label={t.next} className="kelme-circle-btn kelme-circle-btn--next max-sm:hidden! absolute right-6 top-1/2 z-20 cursor-pointer">
        <ArrowIcon dir="next" />
      </button>
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex">
        {HERO_SLIDES.map((s, i) => (
          <button key={s.id} type="button" onClick={() => setIndex(i)} aria-label={s.title[lang]} aria-current={i === index} className="p-2.5 cursor-pointer">
            <span className={`block h-2 rounded-full transition-all ${i === index ? 'w-6 bg-white' : 'w-2 bg-white/60 hover:bg-white'}`} />
          </button>
        ))}
      </div>
    </section>
  );
}
