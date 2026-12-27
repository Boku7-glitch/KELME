'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useKelmeStore } from '../context/KelmeStoreContext';
import { SHOP_CONFIG } from '../data/storeConfig';
import { formatMoney, productHref, productTitle } from '../lib/catalog';
import { round2 } from '../lib/pricing';
import Dialog, { CloseButton } from './Dialog';
import { CartIcon } from './icons';
import Quantity from './Quantity';

export default function KelmeCartDrawer() {
  const { lang, t, cart, cartSubtotal, setQuantity, setPanel } = useKelmeStore();
  const close = () => setPanel(null);
  const { freeFrom } = SHOP_CONFIG.delivery;
  const missing = round2(Math.max(0, freeFrom - cartSubtotal));
  const problem = cart.some((r) => r.q > r.max);

  return (
    <Dialog label={t.cart} place="right" onClose={close}>
      <div className="min-h-full flex flex-col p-5 sm:p-8">
        <div className="flex items-center justify-between border-b border-[#deddde] pb-4">
          <h2 className="kelme-heading text-[22px]">{t.cart}</h2>
          <CloseButton label={t.close} onClick={close} />
        </div>

        {cart.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center gap-6">
            <span className="text-black/20">
              <CartIcon size={60} />
            </span>
            <p className="kelme-heading text-[20px]">{t.cartEmpty}</p>
            <button type="button" onClick={close} className="kelme-pill-btn w-full">
              {t.continueShopping}
            </button>
          </div>
        ) : (
          <>
            <div className="py-4 border-b border-[#deddde]/70 text-[13px] font-medium">
              <p className={missing > 0 ? '' : 'text-emerald-700'}>
                {missing > 0 ? t.toFreeShipping(formatMoney(missing)) : t.freeShipping}
              </p>
              <div className="mt-2 bg-neutral-200 h-1.5 rounded-full overflow-hidden" aria-hidden="true">
                <div className="bg-black h-full transition-all" style={{ width: `${Math.min(100, (cartSubtotal / freeFrom) * 100)}%` }} />
              </div>
            </div>

            <ul className="flex-1 py-2 divide-y divide-[#deddde]/70">
              {cart.map((row) => {
                const title = productTitle(row.product, lang);
                return (
                  <li key={`${row.id}-${row.size}`} className="flex gap-4 py-4">
                    <Image src={row.product.img} alt="" width={80} height={80} className="w-20 h-20 object-contain shrink-0" />
                    <div className="flex-1 min-w-0 flex flex-col gap-1.5 text-[13px]">
                      <Link href={productHref(row.product)} onClick={close} className="font-bold hover:opacity-70">
                        {title}
                      </Link>
                      <p className="text-neutral-700">
                        {t.size}: {row.size} · <span className="font-semibold text-black">{formatMoney(row.product.sale)}</span>
                      </p>
                      {row.q > row.max && (
                        <p className="text-[#b8121a] font-semibold">{row.max > 0 ? t.onlyLeft(row.max) : t.noStockLine}</p>
                      )}
                      <div className="flex items-center gap-3">
                        <Quantity value={row.q} max={row.max} onChange={(q) => setQuantity(row.id, row.size, q)} />
                        <button
                          type="button"
                          onClick={() => setQuantity(row.id, row.size, 0)}
                          aria-label={`${t.remove}: ${title}, ${row.size}`}
                          className="underline text-neutral-700 hover:text-[#b8121a] p-1 cursor-pointer"
                        >
                          {t.remove}
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="sticky bottom-0 -mx-5 sm:-mx-8 -mb-5 sm:-mb-8 px-5 sm:px-8 py-5 bg-white border-t border-[#deddde] flex flex-col gap-3">
              <p className="flex items-center justify-between">
                <span className="font-semibold">{t.subtotal}</span>
                <span className="kelme-heading text-[20px]">{formatMoney(cartSubtotal)}</span>
              </p>
              <button type="button" disabled={problem} onClick={() => setPanel('checkout')} className="kelme-pill-btn w-full">
                {t.checkout}
              </button>
            </div>
          </>
        )}
      </div>
    </Dialog>
  );
}
