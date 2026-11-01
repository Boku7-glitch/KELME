'use client';

import React from 'react';
import Link from 'next/link';
import { useKelmeStore } from '../context/KelmeStoreContext';
import { UI_STRINGS } from '../data/kelmeOfficialData';

export default function KelmeCartDrawer() {
  const {
    lang,
    cart,
    isCartOpen,
    setIsCartOpen,
    updateCartQty,
    removeFromCart,
    cartSubtotal,
    formatMoney,
    selectedCountry,
    setIsCheckoutOpen,
  } = useKelmeStore();

  if (!isCartOpen) return null;

  const t = UI_STRINGS[lang];
  const freeShippingThresholdEur = 50;
  const freeShippingThreshold = freeShippingThresholdEur * selectedCountry.rate;
  const currentTotal = cartSubtotal * selectedCountry.rate;
  const progressPercent = Math.min(100, Math.round((currentTotal / freeShippingThreshold) * 100));
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - currentTotal);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="kelme-overlay-fade fixed inset-0 bg-black/50"
        onClick={() => setIsCartOpen(false)}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div className="kelme-drawer-right relative z-10 w-full max-w-[440px] bg-white h-full flex flex-col justify-between p-6 sm:p-8 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#deddde] pb-5">
          <p className="kelme-heading text-[22px] text-[#231f20]">
            {t.cartTitle}
          </p>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            className="p-1.5 text-[#231f20] opacity-60 hover:opacity-100 transition-opacity cursor-pointer text-xl"
            aria-label="Close cart"
          >
            ✕
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center gap-6 px-4">
            <svg
              width="60"
              height="60"
              viewBox="0 0 48 48"
              fill="none"
              className="text-black/20"
            >
              <path
                d="M40 12H30V8C30 5.8 28.2 4 26 4H22C19.8 4 18 5.8 18 8V12H8V44H40V12ZM38 42H10V14H38V42ZM20 8C20 6.897 20.897 6 22 6H26C27.103 6 28 6.897 28 8V12H20V8Z"
                fill="currentColor"
              />
            </svg>
            <p className="kelme-heading text-[20px] text-[#231f20]">
              {t.cartEmpty}
            </p>
            <button
              type="button"
              onClick={() => setIsCartOpen(false)}
              className="kelme-pill-btn w-full"
            >
              {t.continueShopping}
            </button>
          </div>
        ) : (
          <>
            {/* Free Shipping Progress */}
            <div className="py-4 border-b border-[#deddde]/70">
              <p className="text-[13px] text-[#231f20] mb-2 font-medium">
                {remainingForFreeShipping > 0 ? (
                  lang === 'ka' ? (
                    <>
                      კიდევ <span className="font-bold text-[#ed1c24]">{remainingForFreeShipping.toFixed(2)} {selectedCountry.symbol}</span> უფასო მიტანამდე!
                    </>
                  ) : (
                    <>
                      Add <span className="font-bold text-[#ed1c24]">{remainingForFreeShipping.toFixed(2)} {selectedCountry.symbol}</span> more for FREE shipping!
                    </>
                  )
                ) : (
                  <span className="text-emerald-600 font-semibold">{t.freeShippingQualify}</span>
                )}
              </p>
              <div className="w-full bg-[#f0f0f0] h-2 rounded-full overflow-hidden">
                <div
                  className="bg-[#231f20] h-full transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto py-5 flex flex-col gap-5 divide-y divide-[#deddde]/50">
              {cart.map((item, idx) => {
                const title = lang === 'ka' ? item.product.titleKa : item.product.title;
                return (
                  <div
                    key={`${item.product.id}-${item.size}-${idx}`}
                    className="flex gap-4 items-center pt-4 first:pt-0"
                  >
                    <Link
                      href={`/products/${item.product.handle}`}
                      onClick={() => setIsCartOpen(false)}
                      className="shrink-0"
                    >
                      <img
                        src={item.product.primaryImg}
                        alt={title}
                        className="w-20 h-20 object-contain bg-neutral-50 rounded"
                      />
                    </Link>
                    <div className="flex-1 min-w-0 flex flex-col gap-1">
                      <Link
                        href={`/products/${item.product.handle}`}
                        onClick={() => setIsCartOpen(false)}
                        className="text-[13px] font-bold text-[#231f20] hover:opacity-75 transition-opacity line-clamp-2"
                      >
                        {title}
                      </Link>
                      <p className="text-[12px] text-black/60">
                        {t.sizeLabel} {item.size}
                      </p>
                      <p className="text-[14px] text-[#ed1c24] font-bold">
                        {formatMoney(item.product.salePrice)}
                      </p>

                      {/* Quantity Controller & Delete */}
                      <div className="flex items-center gap-3 mt-1">
                        <div className="inline-flex items-center border border-[#deddde] rounded">
                          <button
                            type="button"
                            onClick={() => updateCartQty(idx, -1)}
                            className="px-2.5 py-1 text-sm text-[#231f20] hover:bg-neutral-100 transition-colors"
                          >
                            -
                          </button>
                          <span className="px-2 text-xs font-semibold">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateCartQty(idx, 1)}
                            className="px-2.5 py-1 text-sm text-[#231f20] hover:bg-neutral-100 transition-colors"
                          >
                            +
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(idx)}
                          className="text-[11px] text-black/50 hover:text-[#ed1c24] underline transition-colors cursor-pointer"
                        >
                          {lang === 'ka' ? 'წაშლა' : 'Remove'}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Footer Summary & Checkout */}
            <div className="border-t border-[#deddde] pt-5 flex flex-col gap-3">
              <div className="flex items-center justify-between text-[16px]">
                <span className="font-semibold text-[#231f20]">{t.totalLabel}</span>
                <span className="kelme-heading text-[20px] text-[#ed1c24]">
                  {formatMoney(cartSubtotal)}
                </span>
              </div>
              <p className="text-[11px] text-black/50 text-center">
                {t.shippingNote}
              </p>
              <button
                type="button"
                onClick={() => {
                  setIsCartOpen(false);
                  setIsCheckoutOpen(true);
                }}
                className="kelme-pill-btn w-full text-center justify-center font-bold text-[14px] uppercase tracking-wider py-3.5"
              >
                {t.checkoutBtn}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
