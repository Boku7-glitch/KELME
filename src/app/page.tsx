'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useKelmeStore } from '../context/KelmeStoreContext';
import {
  HERO_SLIDES,
  FEATURED_COLLECTION_1,
  KELME_PROMO_VIDEO_MP4,
  MEDIA_GRID_ITEMS,
  FEATURED_COLLECTION_2,
  COLLECTION_CARDS,
  JUDGEME_SUMMARY,
  BLOG_POSTS,
  UI_STRINGS,
} from '../data/kelmeOfficialData';
import KelmeProductCard from '../components/KelmeProductCard';

export default function KelmeOfficialPage() {
  const { lang } = useKelmeStore();
  const t = UI_STRINGS[lang];

  // Carousel & section refs
  const [heroIdx, setHeroIdx] = useState(0);
  const [fc1Revealed, setFc1Revealed] = useState(false);
  const [mediaGridRevealed, setMediaGridRevealed] = useState(false);
  const [fc2Revealed, setFc2Revealed] = useState(false);
  const [showAiSummary, setShowAiSummary] = useState(false);

  const fc1Ref = useRef<HTMLDivElement>(null);
  const fc2Ref = useRef<HTMLDivElement>(null);
  const colListRef = useRef<HTMLDivElement>(null);
  const fc1SectionRef = useRef<HTMLElement>(null);
  const mediaGridSectionRef = useRef<HTMLElement>(null);
  const fc2SectionRef = useRef<HTMLElement>(null);

  // Auto-rotate hero slideshow every 4.5s
  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  // IntersectionObserver for scroll-reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          if (entry.target === fc1SectionRef.current) setFc1Revealed(true);
          if (entry.target === mediaGridSectionRef.current) setMediaGridRevealed(true);
          if (entry.target === fc2SectionRef.current) setFc2Revealed(true);
        });
      },
      { rootMargin: '-80px 0px 0px 0px', threshold: 0.1 }
    );

    if (fc1SectionRef.current) observer.observe(fc1SectionRef.current);
    if (mediaGridSectionRef.current) observer.observe(mediaGridSectionRef.current);
    if (fc2SectionRef.current) observer.observe(fc2SectionRef.current);

    return () => observer.disconnect();
  }, []);

  const scrollContainer = (
    ref: React.RefObject<HTMLDivElement | null>,
    dir: 'prev' | 'next'
  ) => {
    if (!ref.current) return;
    const amount = ref.current.clientWidth * 0.75;
    ref.current.scrollBy({
      left: dir === 'next' ? amount : -amount,
      behavior: 'smooth',
    });
  };

  return (
    <div>
      {/* =====================================================================
          SECTION 1: FULL-WIDTH HERO SLIDESHOW (shopify-section--slideshow)
         ===================================================================== */}
      <section className="relative w-full bg-black overflow-hidden">
        <div className="relative w-full">
          {HERO_SLIDES.map((slide, idx) => {
            const isSelected = idx === heroIdx;
            if (!isSelected) return null;
            const slideTitle = lang === 'ka' ? slide.titleKa : slide.title;
            const slideSubtitle =
              lang === 'ka' ? slide.subtitleKa : slide.subtitle;
            const slideButtonText =
              lang === 'ka' ? slide.buttonTextKa : slide.buttonText;

            return (
              <div
                key={slide.id}
                className="relative w-full min-h-[520px] sm:min-h-[620px] lg:min-h-[720px] flex items-center justify-center"
              >
                {/* Desktop & Mobile Background Images */}
                <picture className="absolute inset-0 w-full h-full">
                  <source
                    media="(max-width: 699px)"
                    srcSet={slide.mobileImg}
                    width={800}
                    height={1000}
                  />
                  <img
                    src={slide.desktopImg}
                    alt={slideTitle}
                    fetchPriority="high"
                    loading="eager"
                    className="w-full h-full object-cover object-center kelme-slide-active-img"
                  />
                </picture>

                {/* Theme Overlay Gradient */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{ background: slide.gradient }}
                />

                {/* Slide Text Content & CTA Pill Button */}
                <div
                  className={`relative z-10 w-full max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-16 py-16 flex flex-col items-center justify-center text-center ${
                    slide.align === 'bottom-center'
                      ? 'min-h-[520px] sm:min-h-[620px] lg:min-h-[720px] justify-end pb-20'
                      : ''
                  }`}
                >
                  <div className="max-w-2xl flex flex-col items-center gap-4 sm:gap-6 kelme-slide-active-prose">
                    <h1 className="kelme-heading text-white text-[28px] sm:text-[40px] lg:text-[52px] leading-[1.05] tracking-tight drop-shadow-md">
                      {slideTitle}
                    </h1>

                    {slideSubtitle && (
                      <p className="text-white/90 text-[16px] sm:text-[18px] lg:text-[20px] font-medium drop-shadow">
                        {slideSubtitle}
                      </p>
                    )}

                    <div className="pt-2 kelme-slide-active-btn">
                      <Link
                        href={slide.buttonHref}
                        className="kelme-pill-btn kelme-pill-btn-hero hover:scale-105 active:scale-95 transition-all duration-200"
                        style={
                          {
                            '--btn-bg': slide.buttonBg,
                            '--btn-text': slide.buttonTextColor,
                            '--btn-outline': slide.buttonBg,
                          } as React.CSSProperties
                        }
                      >
                        {slideButtonText}
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Slideshow Arrow Navigation */}
          <button
            type="button"
            onClick={() =>
              setHeroIdx(
                (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
              )
            }
            aria-label="Previous slide"
            className="kelme-circle-btn kelme-circle-btn--prev hidden sm:grid absolute left-6 top-1/2 -translate-y-1/2 z-20 cursor-pointer"
          >
            <svg
              aria-hidden="true"
              focusable="false"
              fill="none"
              width="16"
              viewBox="0 0 16 18"
            >
              <path
                d="M11 1 3 9l8 8"
                stroke="currentColor"
                strokeLinecap="square"
              />
            </svg>
          </button>

          <button
            type="button"
            onClick={() =>
              setHeroIdx((prev) => (prev + 1) % HERO_SLIDES.length)
            }
            aria-label="Next slide"
            className="kelme-circle-btn kelme-circle-btn--next hidden sm:grid absolute right-6 top-1/2 -translate-y-1/2 z-20 cursor-pointer"
          >
            <svg
              aria-hidden="true"
              focusable="false"
              fill="none"
              width="16"
              viewBox="0 0 16 18"
            >
              <path
                d="m5 17 8-8-8-8"
                stroke="currentColor"
                strokeLinecap="square"
              />
            </svg>
          </button>

          {/* Slide Indicator Dots */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3">
            {HERO_SLIDES.map((_, i) => {
              const active = i === heroIdx;
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => setHeroIdx(i)}
                  aria-label={`Slide ${i + 1}`}
                  className="p-1 cursor-pointer"
                >
                  {active ? (
                    <svg
                      className="kelme-dot-circle is-active text-white"
                      width="16"
                      height="16"
                      viewBox="0 0 8 8"
                    >
                      <circle
                        cx="50%"
                        cy="50%"
                        fill="none"
                        strokeWidth="1.5"
                        r="3.25"
                        stroke="currentColor"
                        strokeOpacity="0.25"
                      />
                      <circle
                        className="progress-ring"
                        cx="50%"
                        cy="50%"
                        fill="none"
                        strokeWidth="1.5"
                        r="3.25"
                        stroke="currentColor"
                        strokeLinecap="round"
                      />
                    </svg>
                  ) : (
                    <span className="w-1.5 h-1.5 rounded-full bg-white/40 hover:bg-white/75 transition-colors block" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2: FEATURED COLLECTION 1 ("ALL OUR FUTSAL" - Back to Sport)
         ===================================================================== */}
      <section
        id="featured-1"
        ref={fc1SectionRef}
        className="py-14 lg:py-24 w-full"
      >
        <div className="w-full px-5 md:px-8 lg:px-12 flex flex-col gap-8 lg:gap-12">
          <div className="flex items-center justify-between">
            <h2 className="kelme-heading text-[24px] sm:text-[28px] lg:text-[31px] text-black">
              {t.allOurFutsal}
            </h2>
            <Link
              href="/collections/zapatillas-futbol-sala"
              className="text-sm font-semibold text-black/70 hover:text-black underline uppercase tracking-wider"
            >
              {t.seeMore} →
            </Link>
          </div>

          {/* Product List Carousel */}
          <div className="relative group/carousel">
            <div
              ref={fc1Ref}
              className="grid grid-flow-col auto-cols-[72%] sm:auto-cols-[38%] lg:auto-cols-[calc((100%-72px)/4)] gap-5 lg:gap-6 overflow-x-auto snap-x snap-mandatory no-scrollbar"
            >
              {FEATURED_COLLECTION_1.map((product, idx) => (
                <div key={product.id} className="snap-start">
                  <KelmeProductCard
                    product={product}
                    revealed={fc1Revealed}
                    animationDelay={fc1Revealed ? `${0.15 + idx * 0.05}s` : undefined}
                  />
                </div>
              ))}
            </div>

            {/* Floating Navigation Arrows */}
            <button
              type="button"
              onClick={() => scrollContainer(fc1Ref, 'prev')}
              aria-label="Previous"
              className="kelme-circle-btn kelme-circle-btn--prev hidden md:grid absolute left-6 top-[40%] -translate-y-1/2 z-20 cursor-pointer"
            >
              <svg
                aria-hidden="true"
                focusable="false"
                fill="none"
                width="16"
                viewBox="0 0 16 18"
              >
                <path
                  d="M11 1 3 9l8 8"
                  stroke="currentColor"
                  strokeLinecap="square"
                />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => scrollContainer(fc1Ref, 'next')}
              aria-label="Next"
              className="kelme-circle-btn kelme-circle-btn--next hidden md:grid absolute right-6 top-[40%] -translate-y-1/2 z-20 cursor-pointer"
            >
              <svg
                aria-hidden="true"
                focusable="false"
                fill="none"
                width="16"
                viewBox="0 0 16 18"
              >
                <path
                  d="m5 17 8-8-8-8"
                  stroke="currentColor"
                  strokeLinecap="square"
                />
              </svg>
            </button>
          </div>

          <div className="flex justify-center">
            <Link
              href="/collections/zapatillas-futbol-sala"
              className="kelme-pill-btn"
            >
              {t.seeMore}
            </Link>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3: FULL-WIDTH AUTOPLAY VIDEO (blocks_ciEzQH)
         ===================================================================== */}
      <section className="w-full overflow-hidden bg-[#f4f4f4]">
        <video
          className="w-full h-auto block"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
        >
          <source src={KELME_PROMO_VIDEO_MP4} type="video/mp4" />
        </video>
      </section>

      {/* =====================================================================
          SECTION 4: MEDIA GRID ("IGNITE - NUEVO LANZAMIENTO")
         ===================================================================== */}
      <section
        id="media-grid"
        ref={mediaGridSectionRef}
        className="py-14 lg:py-24 w-full"
      >
        <div className="w-full px-5 md:px-8 lg:px-[30px] flex flex-col gap-8 lg:gap-12">
          <div>
            <h2 className="kelme-heading text-[24px] sm:text-[28px] lg:text-[31px] text-black">
              {t.igniteHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-[30px]">
            {MEDIA_GRID_ITEMS.map((item, idx) => {
              const btnLabel =
                lang === 'ka' ? item.buttonTextKa : item.buttonText;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`group relative block h-[420px] sm:h-[480px] lg:h-[580px] overflow-hidden bg-black transition-opacity duration-500 ${
                    mediaGridRevealed ? 'opacity-100' : 'opacity-0'
                  }`}
                  style={{ transitionDelay: `${idx * 0.08}s` }}
                >
                  <img
                    src={item.img}
                    alt={btnLabel}
                    loading="lazy"
                    className="kelme-zoom-image w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/20 pointer-events-none" />
                  <div className="absolute inset-0 p-6 sm:p-8 flex items-end justify-center text-center">
                    <span
                      className="kelme-pill-btn kelme-pill-btn-hero"
                      style={
                        {
                          '--btn-bg': item.buttonBg,
                          '--btn-text': item.buttonTextColor,
                          '--btn-outline': item.buttonBg,
                        } as React.CSSProperties
                      }
                    >
                      {btnLabel}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 5: FEATURED COLLECTION 2 ("SPECTRAL & CLOUD")
         ===================================================================== */}
      <section
        id="featured-2"
        ref={fc2SectionRef}
        className="py-10 lg:py-20 w-full"
      >
        <div className="w-full px-5 md:px-8 lg:px-12 flex flex-col gap-8 lg:gap-12">
          <div className="flex items-center justify-between">
            <h2 className="kelme-heading text-[24px] sm:text-[28px] lg:text-[31px] text-black">
              {t.allOurFutsal}
            </h2>
            <Link
              href="/collections/zapatillas"
              className="text-sm font-semibold text-black/70 hover:text-black underline uppercase tracking-wider"
            >
              {t.seeMore} →
            </Link>
          </div>

          <div className="relative group/carousel">
            <div
              ref={fc2Ref}
              className="grid grid-flow-col auto-cols-[72%] sm:auto-cols-[38%] lg:auto-cols-[calc((100%-72px)/4)] gap-5 lg:gap-6 overflow-x-auto snap-x snap-mandatory no-scrollbar"
            >
              {FEATURED_COLLECTION_2.map((product, idx) => (
                <div key={product.id} className="snap-start">
                  <KelmeProductCard
                    product={product}
                    revealed={fc2Revealed}
                    animationDelay={fc2Revealed ? `${0.15 + idx * 0.05}s` : undefined}
                  />
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => scrollContainer(fc2Ref, 'prev')}
              aria-label="Previous"
              className="kelme-circle-btn kelme-circle-btn--prev hidden md:grid absolute left-6 top-[40%] -translate-y-1/2 z-20 cursor-pointer"
            >
              <svg
                aria-hidden="true"
                focusable="false"
                fill="none"
                width="16"
                viewBox="0 0 16 18"
              >
                <path
                  d="M11 1 3 9l8 8"
                  stroke="currentColor"
                  strokeLinecap="square"
                />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => scrollContainer(fc2Ref, 'next')}
              aria-label="Next"
              className="kelme-circle-btn kelme-circle-btn--next hidden md:grid absolute right-6 top-[40%] -translate-y-1/2 z-20 cursor-pointer"
            >
              <svg
                aria-hidden="true"
                focusable="false"
                fill="none"
                width="16"
                viewBox="0 0 16 18"
              >
                <path
                  d="m5 17 8-8-8-8"
                  stroke="currentColor"
                  strokeLinecap="square"
                />
              </svg>
            </button>
          </div>

          <div className="flex justify-center">
            <Link href="/collections/zapatillas" className="kelme-pill-btn">
              {t.seeMore}
            </Link>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 6: COLLECTION LIST CAROUSEL (Men's, Women's, Kids, etc.)
         ===================================================================== */}
      <section id="collections" className="py-10 lg:py-16 w-full">
        <div className="w-full px-5 md:px-8 lg:px-12">
          <div className="relative group/carousel">
            <div
              ref={colListRef}
              className="grid grid-flow-col auto-cols-[84vw] sm:auto-cols-[62vw] lg:auto-cols-[calc((100%-60px)/3)] gap-6 lg:gap-[30px] overflow-x-auto snap-x snap-mandatory no-scrollbar"
            >
              {COLLECTION_CARDS.map((card) => {
                const cardTitle = lang === 'ka' ? card.titleKa : card.title;
                return (
                  <Link
                    key={card.id}
                    href={card.href}
                    className="group relative aspect-square w-full overflow-hidden snap-center block bg-neutral-100"
                  >
                    <img
                      src={card.img}
                      alt={cardTitle}
                      loading="lazy"
                      className="kelme-zoom-image w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 p-6 sm:p-8 flex items-end justify-start">
                      <span className="kelme-pill-btn kelme-pill-btn-hero">
                        {cardTitle}
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => scrollContainer(colListRef, 'prev')}
              aria-label="Previous"
              className="kelme-circle-btn kelme-circle-btn--prev hidden md:grid absolute left-6 top-1/2 -translate-y-1/2 z-20 cursor-pointer"
            >
              <svg
                aria-hidden="true"
                focusable="false"
                fill="none"
                width="16"
                viewBox="0 0 16 18"
              >
                <path
                  d="M11 1 3 9l8 8"
                  stroke="currentColor"
                  strokeLinecap="square"
                />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => scrollContainer(colListRef, 'next')}
              aria-label="Next"
              className="kelme-circle-btn kelme-circle-btn--next hidden md:grid absolute right-6 top-1/2 -translate-y-1/2 z-20 cursor-pointer"
            >
              <svg
                aria-hidden="true"
                focusable="false"
                fill="none"
                width="16"
                viewBox="0 0 16 18"
              >
                <path
                  d="m5 17 8-8-8-8"
                  stroke="currentColor"
                  strokeLinecap="square"
                />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 7: JUDGE.ME STORE SUMMARY & MEDALS (bordered-section)
         ===================================================================== */}
      <section className="py-12 lg:py-16 border-t border-[#d9d9d9] w-full">
        <div className="max-w-[1100px] mx-auto px-5 md:px-8">
          <div className="bg-[#f9f9f9] rounded-xl p-6 sm:p-10 flex flex-col items-center text-center gap-6">
            <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="flex flex-col items-center justify-center gap-2">
                <div className="text-[44px] font-bold leading-none text-black">
                  {JUDGEME_SUMMARY.averageRating}
                </div>
                <div className="flex items-center gap-1">
                  {[0, 1, 2, 3, 4].map((s) => (
                    <svg
                      key={s}
                      width="18"
                      height="17"
                      viewBox="0 0 12 11"
                      fill="#000000"
                    >
                      <path d="M6 0v8.635L2.292 11 3.48 6.87 0 4.202l4.443-.187L6 0Zm0 0v8.635L9.708 11 8.52 6.87 12 4.202l-4.443-.187L6 0Z" />
                    </svg>
                  ))}
                </div>
                <p className="text-[14px] text-[#787878]">
                  {t.basedOnReviews('3,585')}
                </p>
              </div>

              {/* Histogram */}
              <div className="flex flex-col gap-2 w-full max-w-sm mx-auto">
                {JUDGEME_SUMMARY.histogram.map((row) => (
                  <div
                    key={row.rating}
                    className="flex items-center gap-3 text-[13px]"
                  >
                    <span className="w-8 text-right font-medium">
                      {row.rating} ★
                    </span>
                    <div className="flex-1 h-2.5 bg-black/10 overflow-hidden">
                      <div
                        className="h-full bg-black transition-all duration-700"
                        style={{ width: `${row.percentage}%` }}
                      />
                    </div>
                    <span className="w-10 text-left text-[#787878]">
                      {row.percentage}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Keywords */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              {(lang === 'ka'
                ? JUDGEME_SUMMARY.keywordsKa
                : JUDGEME_SUMMARY.keywords
              ).map((kw) => (
                <span
                  key={kw}
                  className="px-3 py-1 bg-white border border-black/10 rounded-full text-[13px] text-black flex items-center gap-1.5"
                >
                  <span className="text-black font-bold">✓</span> {kw}
                </span>
              ))}
            </div>

            {/* AI Summary Toggle Button */}
            <div>
              <button
                type="button"
                onClick={() => setShowAiSummary((v) => !v)}
                className="px-5 py-2.5 rounded-lg bg-black text-white text-[14px] font-bold hover:opacity-85 transition-opacity cursor-pointer"
              >
                {t.aiSummaryBtn}
              </button>
            </div>

            {showAiSummary && (
              <p className="kelme-mega-menu-enter max-w-2xl text-[15px] text-[#333333] leading-relaxed bg-white p-5 rounded-lg border border-black/10">
                {lang === 'ka'
                  ? JUDGEME_SUMMARY.aiSummaryTextKa
                  : JUDGEME_SUMMARY.aiSummaryText}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 8: BLOG POSTS (bordered-section — 3-Column News Grid)
         ===================================================================== */}
      <section
        id="blog"
        className="py-14 lg:py-24 border-t border-[#d9d9d9] w-full"
      >
        <div className="max-w-[1260px] mx-auto px-5 md:px-8 lg:px-12 flex flex-col gap-10 lg:gap-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {BLOG_POSTS.map((post) => {
              const postCategory =
                lang === 'ka' ? post.categoryKa : post.category;
              const postTitle = lang === 'ka' ? post.titleKa : post.title;
              const postExcerpt =
                lang === 'ka' ? post.excerptKa : post.excerpt;
              return (
                <article
                  key={post.id}
                  className="group flex flex-col gap-5 items-start"
                >
                  <a
                    href={post.href}
                    className="w-full aspect-square overflow-hidden block bg-neutral-100"
                  >
                    <img
                      src={post.img}
                      alt={postTitle}
                      loading="lazy"
                      className="kelme-zoom-image w-full h-full object-cover"
                    />
                  </a>
                  <div className="flex flex-col items-start gap-3">
                    <span className="kelme-heading text-[11px] text-black/65">
                      {postCategory}
                    </span>
                    <h3 className="kelme-heading text-[19px] lg:text-[22px] leading-tight text-black">
                      <a
                        href={post.href}
                        className="hover:opacity-75 transition-opacity"
                      >
                        {postTitle}
                      </a>
                    </h3>
                    <p className="text-[15px] sm:text-[16px] text-black/80 leading-relaxed">
                      {postExcerpt}
                    </p>
                    <a
                      href={post.href}
                      className="kelme-link-underline text-[15px] sm:text-[16px] text-black"
                    >
                      {t.readMore}
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="flex justify-center">
            <Link
              href="/collections/zapatillas-futbol-sala"
              className="kelme-pill-btn"
            >
              {t.seeMore}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
