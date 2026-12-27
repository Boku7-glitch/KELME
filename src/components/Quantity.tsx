'use client';

import { useKelmeStore } from '../context/KelmeStoreContext';

export default function Quantity({
  value,
  min = 1,
  max,
  onChange,
}: {
  value: number;
  min?: number;
  max: number;
  onChange: (value: number) => void;
}) {
  const { t } = useKelmeStore();
  const btn = 'w-11 h-11 grid place-items-center text-lg hover:bg-neutral-100 disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed';
  return (
    <div role="group" aria-label={t.quantity} className="inline-flex items-center border border-neutral-400 shrink-0">
      <button type="button" className={btn} aria-label={t.less} disabled={value <= min} onClick={() => onChange(value - 1)}>
        −
      </button>
      <span className="min-w-8 text-center text-sm font-semibold" aria-live="polite">
        {value}
      </span>
      <button type="button" className={btn} aria-label={t.more} disabled={value >= max} onClick={() => onChange(value + 1)}>
        +
      </button>
    </div>
  );
}
