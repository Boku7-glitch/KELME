'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useKelmeStore } from '../context/KelmeStoreContext';
import { PROMO } from '../data/storeConfig';
import { formatMoney } from '../lib/catalog';
import { isPromoActive } from '../lib/pricing';
import Dialog, { CloseButton } from './Dialog';

const SEEN = 'kelme_promo_dismissed';

/** Opens once per visit, and only while the promotion in storeConfig.ts is running. */
export default function KelmePromoPopup() {
  const { lang, t, panel, quickBuy } = useKelmeStore();
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState('');

  useEffect(() => {
    if (!isPromoActive()) return;
    try {
      if (sessionStorage.getItem(SEEN)) return;
    } catch {
      return;
    }
    const timer = setTimeout(() => setOpen(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  // Never on top of the cart or the checkout.
  if (!open || panel || quickBuy) return null;

  const close = () => {
    setOpen(false);
    try {
      sessionStorage.setItem(SEEN, '1');
    } catch {
      // private mode
    }
  };
  const copy = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(code);
    } catch {
      // the code is visible, so it can be typed by hand
    }
  };

  return (
    <Dialog label={t.sale} onClose={close} className="max-w-[440px] rounded-2xl">
      <div className="bg-neutral-900 text-white p-6 sm:p-8 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <p className="kelme-heading text-[13px]">{PROMO.label[lang]}</p>
          <CloseButton label={t.close} onClick={close} />
        </div>
        <Image src="/cut/55147-3.webp" alt="" width={360} height={172} className="w-full h-auto" />
        <h2 className="kelme-heading text-4xl sm:text-5xl leading-none">{t.sale}</h2>
        <ul className="flex flex-col gap-2">
          {PROMO.codes.map((c) => (
            <li key={c.code} className="flex items-center justify-between gap-3 border border-white/25 rounded-md px-3 py-2 text-sm">
              <span>
                <strong>{c.code}</strong> – {formatMoney(c.minSubtotal)}+ {t.promoOrders}: −{formatMoney(c.amount)}
              </span>
              <button type="button" onClick={() => copy(c.code)} className="underline text-amber-300 py-1 cursor-pointer">
                {copied === c.code ? t.copied : t.copy}
              </button>
            </li>
          ))}
        </ul>
        <Link href="/collections/all" onClick={close} className="text-center bg-white text-black font-semibold py-3 rounded-lg hover:bg-neutral-200">
          {t.all}
        </Link>
      </div>
    </Dialog>
  );
}
