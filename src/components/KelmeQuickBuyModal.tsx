'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useKelmeStore } from '../context/KelmeStoreContext';
import { UI_STRINGS } from '../data/kelmeOfficialData';

export default function KelmeQuickBuyModal() {
  const { quickBuyProduct, closeQuickBuy, addToCart, lang, formatMoney } = useKelmeStore();
  const [selectedSize, setSelectedSize] = useState<string>('42');

  useEffect(() => {
    if (quickBuyProduct) {
      setSelectedSize(quickBuyProduct.sizes[2] || quickBuyProduct.sizes[0] || '42');
    }
  }, [quickBuyProduct]);

  if (!quickBuyProduct) return null;

  const t = UI_STRINGS[lang];
  const title = lang === 'ka' ? quickBuyProduct.titleKa : quickBuyProduct.title;

  const handleAdd = () => {
    addToCart(quickBuyProduct, selectedSize);
    closeQuickBuy();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="kelme-overlay-fade fixed inset-0 bg-black/50"
        onClick={closeQuickBuy}
        aria-hidden="true"
      />

      {/* Modal Dialog */}
      <div className="kelme-mega-menu-enter relative z-10 w-full max-w-lg bg-white rounded-none p-6 sm:p-8 shadow-2xl border border-neutral-200">
        <button
          type="button"
          onClick={closeQuickBuy}
          className="absolute top-4 right-4 text-black/50 hover:text-black transition-colors cursor-pointer text-xl p-1"
          aria-label="Close"
        >
          ✕
        </button>

        <div className="flex flex-col sm:flex-row gap-6 items-center">
          {/* Product Image */}
          <div className="w-36 h-36 shrink-0 bg-neutral-50 flex items-center justify-center p-2 border border-neutral-100">
            <img
              src={quickBuyProduct.primaryImg}
              alt={title}
              className="w-full h-full object-contain"
            />
          </div>

          {/* Details */}
          <div className="flex-1 min-w-0 flex flex-col gap-2 text-center sm:text-left">
            {quickBuyProduct.badge && (
              <span className="self-center sm:self-start bg-[#ed1c24] text-white kelme-heading text-[11px] px-2 py-0.5">
                {quickBuyProduct.badge}
              </span>
            )}
            <h3 className="text-[16px] font-bold text-black leading-snug">
              {title}
            </h3>
            <div className="flex items-center justify-center sm:justify-start gap-2.5">
              <span className="text-[#ed1c24] text-[18px] font-bold">
                {formatMoney(quickBuyProduct.salePrice)}
              </span>
              {quickBuyProduct.regularPrice > quickBuyProduct.salePrice && (
                <span className="text-black/50 line-through text-[15px]">
                  {formatMoney(quickBuyProduct.regularPrice)}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Size Selection */}
        <div className="mt-6 pt-5 border-t border-neutral-200 flex flex-col gap-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-black uppercase tracking-wider">
              {t.sizeEuLabel} <span className="font-bold text-black">{selectedSize}</span>
            </span>
            <Link
              href={`/products/${quickBuyProduct.handle}`}
              onClick={closeQuickBuy}
              className="text-black/60 hover:text-black underline text-xs"
            >
              {lang === 'ka' ? 'სრული აღწერა →' : 'View full details →'}
            </Link>
          </div>

          <div className="flex flex-wrap gap-2">
            {quickBuyProduct.sizes.map((sz) => (
              <button
                key={sz}
                type="button"
                onClick={() => setSelectedSize(sz)}
                className={`min-w-[44px] h-10 px-3 border text-xs font-semibold uppercase transition-all cursor-pointer ${
                  selectedSize === sz
                    ? 'border-black bg-black text-white'
                    : 'border-neutral-300 bg-white text-black hover:border-black'
                }`}
              >
                {sz}
              </button>
            ))}
          </div>
        </div>

        {/* Action Button */}
        <div className="mt-6 flex gap-3">
          <button
            type="button"
            onClick={handleAdd}
            className="kelme-pill-btn w-full py-3 text-center justify-center font-bold text-sm tracking-wider uppercase"
          >
            {t.addToCartBtn}
          </button>
        </div>
      </div>
    </div>
  );
}
