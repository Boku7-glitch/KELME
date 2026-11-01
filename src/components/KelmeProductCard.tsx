'use client';

import React from 'react';
import Link from 'next/link';
import { KelmeProductItem, UI_STRINGS } from '../data/kelmeOfficialData';
import { useKelmeStore } from '../context/KelmeStoreContext';

export function StarRating({ ratingStr }: { ratingStr: string }) {
  const num = parseFloat(ratingStr.replace(/[()]/g, '')) || 5.0;
  const fullStars = Math.floor(num);
  const hasHalf = num - fullStars >= 0.3;

  return (
    <div className="inline-flex items-center gap-1.5 mt-0.5">
      <div
        className="inline-flex items-center gap-0.5"
        role="img"
        aria-label={`${num} out of 5.0 stars`}
      >
        {[0, 1, 2, 3, 4].map((i) => {
          if (i < fullStars) {
            return (
              <svg
                key={i}
                aria-hidden="true"
                focusable="false"
                width="12"
                height="11"
                viewBox="0 0 12 11"
              >
                <path
                  d="M6 0v8.635L2.292 11 3.48 6.87 0 4.202l4.443-.187L6 0Zm0 0v8.635L9.708 11 8.52 6.87 12 4.202l-4.443-.187L6 0Z"
                  fill="#231f20"
                />
              </svg>
            );
          }
          if (i === fullStars && hasHalf) {
            return (
              <svg
                key={i}
                aria-hidden="true"
                focusable="false"
                width="12"
                height="11"
                viewBox="0 0 12 11"
              >
                <path
                  d="M6 0v8.635L2.292 11 3.48 6.87 0 4.202l4.443-.187L6 0Z"
                  fill="#231f20"
                />
                <path
                  d="M6 0v8.635L9.708 11 8.52 6.87 12 4.202l-4.443-.187L6 0Z"
                  fill="#231f20"
                  fillOpacity="0.35"
                />
              </svg>
            );
          }
          return (
            <svg
              key={i}
              aria-hidden="true"
              focusable="false"
              width="12"
              height="11"
              viewBox="0 0 12 11"
            >
              <path
                d="M6 0v8.635L2.292 11 3.48 6.87 0 4.202l4.443-.187L6 0Zm0 0v8.635L9.708 11 8.52 6.87 12 4.202l-4.443-.187L6 0Z"
                fill="#231f20"
                fillOpacity="0.25"
              />
            </svg>
          );
        })}
      </div>
      <span className="text-[12px] text-black/60 leading-none">{ratingStr}</span>
    </div>
  );
}

interface KelmeProductCardProps {
  product: KelmeProductItem;
  className?: string;
  revealed?: boolean;
  animationDelay?: string;
}

export default function KelmeProductCard({
  product,
  className = '',
  revealed = true,
  animationDelay,
}: KelmeProductCardProps) {
  const { lang, formatMoney, openQuickBuy } = useKelmeStore();
  const t = UI_STRINGS[lang];
  const title = lang === 'ka' ? product.titleKa : product.title;

  return (
    <div
      className={`group/card flex flex-col gap-4 transition-all duration-300 ease-out hover:-translate-y-1.5 ${
        revealed ? 'kelme-card-revealed' : 'kelme-card-hidden'
      } ${className}`}
      style={animationDelay ? { animationDelay } : undefined}
    >
      <div className="relative aspect-square w-full bg-white overflow-hidden border border-neutral-100/70 shadow-xs hover:shadow-md transition-shadow duration-300">
        {/* Red Sale Badge with subtle shimmer */}
        {product.badge && (
          <div className="absolute top-2 left-2 z-10 pointer-events-none">
            <span className="bg-[#ed1c24] text-white kelme-heading text-[11px] px-2 py-0.5 block leading-tight shadow-xs kelme-badge-pulse">
              {product.badge}
            </span>
          </div>
        )}

        {/* Primary + Secondary Hover Image navigating to PDP with smooth zoom */}
        <Link
          href={`/products/${product.handle}`}
          className="block w-full h-full relative cursor-pointer overflow-hidden"
          aria-label={title}
        >
          <img
            src={product.primaryImg}
            alt={title}
            loading="lazy"
            className="w-full h-full object-contain transition-all duration-300 ease-out group-hover/card:opacity-0 group-hover/card:scale-105"
          />
          <img
            src={product.secondaryImg || product.primaryImg}
            alt={title}
            loading="lazy"
            className="w-full h-full object-contain absolute inset-0 opacity-0 transition-all duration-300 ease-out group-hover/card:opacity-100 group-hover/card:scale-105"
          />
        </Link>

        {/* Quick-Add Plus Button (rotates 90deg and scales on hover) */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            openQuickBuy(product);
          }}
          aria-label={t.chooseOptionsAria}
          className="kelme-quick-add-btn absolute bottom-3 left-1/2 -translate-x-1/2 z-10 cursor-pointer hover:scale-110 active:scale-95 transition-all duration-200"
        >
          <svg
            aria-hidden="true"
            focusable="false"
            fill="none"
            width="12"
            height="12"
            viewBox="0 0 12 12"
          >
            <path
              d="M6 0v12M0 6h12"
              stroke="currentColor"
              strokeWidth="1.5"
            />
          </svg>
        </button>
      </div>

      {/* Product Card Info */}
      <div className="flex flex-col items-center text-center gap-1 px-1">
        <Link
          href={`/products/${product.handle}`}
          className="text-[14px] sm:text-[15px] leading-snug text-black hover:opacity-70 transition-opacity line-clamp-2 min-h-[40px] flex items-center justify-center font-normal"
        >
          {title}
        </Link>
        <div className="flex items-center justify-center gap-2 text-[15px] sm:text-[16px] mt-0.5">
          <span className="text-[#ed1c24] font-semibold">
            {formatMoney(product.salePrice)}
          </span>
          {product.regularPrice > product.salePrice && (
            <span className="text-black/50 line-through text-[14px]">
              {formatMoney(product.regularPrice)}
            </span>
          )}
        </div>
        <StarRating ratingStr={product.rating} />
      </div>
    </div>
  );
}
