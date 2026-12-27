'use client';

import React, { useId, useState } from 'react';
import { useKelmeStore } from '../context/KelmeStoreContext';
import { SIZE_GUIDE } from '../data/storeConfig';
import { sortedSizes } from '../lib/catalog';
import { Product } from '../types/store';
import Dialog, { CloseButton } from './Dialog';

/** Nothing is chosen for the customer: a wrong size chosen by accident means a return. */
export default function SizePicker({
  product,
  size,
  onChange,
  missing,
}: {
  product: Product;
  size: string | null;
  onChange: (size: string) => void;
  /** True after "add to cart" was pressed without a size. */
  missing: boolean;
}) {
  const { t } = useKelmeStore();
  const [guide, setGuide] = useState(false);
  const name = useId();
  const left = size ? product.sizes[size] : 0;

  return (
    <fieldset className="flex flex-col gap-3">
      <div className="flex items-center justify-between text-[13px]">
        <legend className="float-left font-semibold">
          {t.sizeEu}
          {size && <span className="font-bold">: {size}</span>}
        </legend>
        <button type="button" onClick={() => setGuide(true)} className="underline text-neutral-700 hover:text-black py-1 cursor-pointer">
          {t.sizeGuide}
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {sortedSizes(product).map(([s, qty]) => (
          <label
            key={s}
            className={`relative min-w-[48px] h-11 px-3 border grid place-items-center text-[13px] font-bold transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-blue-600 ${
              qty === 0
                ? 'border-neutral-200 text-neutral-500 line-through bg-neutral-50'
                : size === s
                  ? 'border-black bg-black text-white cursor-pointer'
                  : 'border-neutral-400 hover:border-black cursor-pointer'
            }`}
          >
            <input
              type="radio"
              name={name}
              value={s}
              checked={size === s}
              disabled={qty === 0}
              onChange={() => onChange(s)}
              className="absolute inset-0 opacity-0 cursor-pointer disabled:cursor-not-allowed"
            />
            {s}
            {qty === 0 && <span className="sr-only"> – {t.soldOut}</span>}
          </label>
        ))}
      </div>
      <p role="status" className={`text-[13px] min-h-5 ${missing && !size ? 'text-[#b8121a] font-semibold' : 'text-neutral-700'}`}>
        {missing && !size ? t.chooseSize : size && left <= 2 ? t.onlyLeft(left) : ''}
      </p>

      {guide && (
        <Dialog label={t.sizeGuide} onClose={() => setGuide(false)} className="max-w-sm">
          <div className="p-6">
            <div className="flex items-center justify-between mb-3">
              <h2 className="kelme-heading text-lg">{t.sizeGuide}</h2>
              <CloseButton label={t.close} onClick={() => setGuide(false)} />
            </div>
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="bg-neutral-100">
                  <th scope="col" className="p-2">EU</th>
                  <th scope="col" className="p-2">{t.footLength}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200">
                {SIZE_GUIDE.map(([eu, cm]) => (
                  <tr key={eu}>
                    <th scope="row" className="p-2">{eu}</th>
                    <td className="p-2">{cm} cm</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Dialog>
      )}
    </fieldset>
  );
}
