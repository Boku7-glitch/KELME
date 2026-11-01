'use client';

import React from 'react';
import Link from 'next/link';

export default function KelmeAccountHeader() {
  return (
    <header className="w-full bg-white border-b border-neutral-200/80 px-6 sm:px-12 h-16 sm:h-20 flex items-center justify-between">
      {/* Kelme Logo + Paw */}
      <Link href="/" className="inline-block hover:opacity-80 transition-opacity" aria-label="Kelme Home">
        <img
          src="/kelme-logo.svg"
          alt="KELME"
          width={130}
          height={18}
          className="h-5 sm:h-6 w-auto block"
        />
      </Link>

      {/* User Circular Outline Avatar */}
      <Link
        href="/account"
        className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-neutral-300 flex items-center justify-center text-neutral-600 hover:text-black hover:border-black transition-colors"
        aria-label="Account Profile"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      </Link>
    </header>
  );
}
