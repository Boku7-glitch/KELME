'use client';

import React, { useRef } from 'react';
import { useKelmeStore } from '../context/KelmeStoreContext';
import { ArrowIcon } from './icons';

/** A sideways-scrolling row. Swipe on phones, arrows on desktop. */
export default function Carousel({ label, columns, children }: { label: string; columns: string; children: React.ReactNode }) {
  const { t } = useKelmeStore();
  const row = useRef<HTMLDivElement>(null);
  const move = (by: 1 | -1) => row.current?.scrollBy({ left: by * row.current.clientWidth * 0.75, behavior: 'smooth' });

  return (
    <div className="relative group/carousel" role="group" aria-label={label}>
      <div ref={row} tabIndex={0} className={`grid grid-flow-col ${columns} gap-5 lg:gap-6 overflow-x-auto snap-x snap-mandatory no-scrollbar *:snap-start`}>
        {children}
      </div>
      <button type="button" onClick={() => move(-1)} aria-label={t.previous} className="kelme-circle-btn kelme-circle-btn--prev max-md:hidden! absolute left-4 top-[35%] z-20 cursor-pointer">
        <ArrowIcon dir="prev" />
      </button>
      <button type="button" onClick={() => move(1)} aria-label={t.next} className="kelme-circle-btn kelme-circle-btn--next max-md:hidden! absolute right-4 top-[35%] z-20 cursor-pointer">
        <ArrowIcon dir="next" />
      </button>
    </div>
  );
}
