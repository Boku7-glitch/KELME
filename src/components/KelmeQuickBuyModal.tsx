'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useKelmeStore } from '../context/KelmeStoreContext';
import { productHref, productTitle } from '../lib/catalog';
import { Product } from '../types/store';
import Dialog, { CloseButton } from './Dialog';
import Price from './Price';
import SizePicker from './SizePicker';

export default function KelmeQuickBuyModal({ product }: { product: Product }) {
  const { lang, t, addToCart, setQuickBuy, setPanel } = useKelmeStore();
  const [size, setSize] = useState<string | null>(null);
  const [missing, setMissing] = useState(false);
  const title = productTitle(product, lang);
  const close = () => setQuickBuy(null);

  return (
    <Dialog label={title} onClose={close} className="max-w-lg">
      <div className="relative p-6 sm:p-8 flex flex-col gap-6">
        <CloseButton label={t.close} onClick={close} className="absolute top-2 right-2 z-10" />
        <div className="flex gap-5 items-center pr-6">
          <Image src={product.img} alt="" width={128} height={128} className="w-28 h-28 sm:w-32 sm:h-32 object-contain shrink-0" />
          <div className="flex flex-col gap-2">
            <h2 className="text-[16px] font-bold leading-snug">{title}</h2>
            <Price product={product} />
            <Link href={productHref(product)} onClick={close} className="text-[13px] underline text-neutral-700 hover:text-black">
              {t.fullDetails}
            </Link>
          </div>
        </div>
        <SizePicker product={product} size={size} onChange={setSize} missing={missing} />
        <button
          type="button"
          className="kelme-pill-btn w-full"
          onClick={() => {
            if (!size) return setMissing(true);
            addToCart(product, size);
            close();
            setPanel('cart');
          }}
        >
          {t.addToCart}
        </button>
      </div>
    </Dialog>
  );
}
