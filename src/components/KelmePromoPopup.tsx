'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useKelmeStore } from '../context/KelmeStoreContext';

export default function KelmePromoPopup() {
  const { lang } = useKelmeStore();
  const [isOpen, setIsOpen] = useState(false);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  useEffect(() => {
    // Check if dismissed in this session
    try {
      const dismissed = sessionStorage.getItem('kelme_promo_dismissed');
      if (!dismissed) {
        const timer = setTimeout(() => {
          setIsOpen(true);
        }, 1500);
        return () => clearTimeout(timer);
      }
    } catch {
      // fallback
    }

    // Allow manual open via custom event
    const handleManualOpen = () => setIsOpen(true);
    window.addEventListener('kelme:open-promo', handleManualOpen);
    return () => window.removeEventListener('kelme:open-promo', handleManualOpen);
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    try {
      sessionStorage.setItem('kelme_promo_dismissed', 'true');
    } catch {
      // ignore
    }
  };

  const handleCopyCode = (code: string) => {
    try {
      navigator.clipboard.writeText(code);
      setCopiedCode(code);
      setTimeout(() => setCopiedCode(null), 2500);
    } catch {
      // ignore
    }
  };

  if (!isOpen) return null;

  const isKa = lang === 'ka';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs transition-opacity duration-300"
      onClick={handleClose}
      aria-modal="true"
      role="dialog"
    >
      {/* Modal Card */}
      <div
        className="relative w-full max-w-[440px] rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-neutral-900 text-white transform transition-all duration-300 scale-100 animate-in fade-in zoom-in-95"
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundImage:
            'url("https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/70 pointer-events-none" />

        {/* Content Container */}
        <div className="relative z-10 p-6 sm:p-8 flex flex-col justify-between min-h-[480px]">
          {/* Top Row: Date & Close Button */}
          <div className="flex items-center justify-between">
            <span className="kelme-heading text-[12px] sm:text-[13px] tracking-widest text-white/95 uppercase font-bold drop-shadow-md">
              {isKa ? '30 ოქტომბერი – 6 ნოემბერი' : 'OCTOBER 30 – NOVEMBER 6'}
            </span>
            <button
              type="button"
              onClick={handleClose}
              className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/35 active:scale-95 transition-all text-white flex items-center justify-center text-sm font-bold cursor-pointer"
              aria-label="დახურვა"
            >
              ✕
            </button>
          </div>

          {/* Bottom Offer Block */}
          <div className="flex flex-col gap-3.5 mt-auto">
            {/* Tiered Orders Notice */}
            <div className="kelme-heading text-xs sm:text-sm tracking-wide text-white/90 font-bold uppercase drop-shadow-sm">
              {isKa
                ? '₾500, ₾1000, ₾1500 შეკვეთებზე'
                : 'ON ₾500, ₾1000, ₾1500 ORDERS'}
            </div>

            {/* Giant Title */}
            <h2 className="kelme-heading text-4xl sm:text-5xl font-black tracking-tight text-white uppercase drop-shadow-lg leading-none">
              {isKa ? 'ფასდაკლება' : 'DISCOUNT'}
            </h2>

            {/* Promo Codes */}
            <div className="flex flex-col gap-1">
              <div
                onClick={() => handleCopyCode('150GEL')}
                className="kelme-heading text-xs sm:text-[13px] font-bold tracking-wider text-white/95 bg-black/40 hover:bg-black/60 border border-white/20 rounded-md py-1.5 px-3 cursor-pointer transition-all flex items-center justify-between"
                title={isKa ? 'დააკლიკე კოდის დასაკოპირებლად' : 'Click to copy promo code'}
              >
                <span>
                  {isKa
                    ? 'პრომო კოდი: 150GEL | 300GEL | 500GEL'
                    : 'PROMO CODE: 150GEL | 300GEL | 500GEL'}
                </span>
                <span className="text-[10px] text-amber-300 font-normal">
                  {copiedCode
                    ? isKa
                      ? '✓ კოპირებულია!'
                      : '✓ Copied!'
                    : isKa
                    ? '📋 კოპირება'
                    : '📋 Copy'}
                </span>
              </div>
            </div>

            {/* CTA Button */}
            <div className="pt-2">
              <Link
                href="/collections/zapatillas-futbol-sala"
                onClick={handleClose}
                className="inline-block w-full text-center bg-[#1c222b] hover:bg-[#2b3543] active:scale-[0.98] text-white font-semibold py-3 px-5 rounded-lg text-sm tracking-wide transition-all shadow-xl border border-white/10"
              >
                {isKa ? 'სრული კოლექცია' : 'Complete Collection'}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
