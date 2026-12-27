'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '../context/AuthContext';
import { useKelmeStore } from '../context/KelmeStoreContext';
import { CATEGORIES, SHOP_CONFIG } from '../data/storeConfig';
import { CategoryKey } from '../types/store';
import Dialog, { CloseButton } from './Dialog';
import { AccountIcon, ArrowIcon, CartIcon, MenuIcon, SearchIcon } from './icons';
import LangSwitch from './LangSwitch';

const Logo = ({ width }: { width: number }) => (
  <Image src="/kelme-logo.svg" alt="KELME" width={width} height={Math.round((width * 27) / 229)} unoptimized loading="eager" />
);

function Announcements() {
  const { t } = useKelmeStore();
  const messages = t.announcements;
  const [index, setIndex] = useState(0);
  const move = (by: number) => setIndex((i) => (i + by + messages.length) % messages.length);

  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % messages.length), 5000);
    return () => clearInterval(timer);
  }, [messages.length]);

  const arrow = 'p-1 text-white/80 hover:text-white transition-colors cursor-pointer';
  return (
    <aside className="bg-black text-white w-full py-2 px-4 flex items-center justify-center gap-4 md:gap-10">
      <button type="button" onClick={() => move(-1)} className={arrow} aria-label={t.previous}>
        <ArrowIcon dir="prev" size={12} />
      </button>
      <p
        key={`${messages[index]}`}
        className="max-w-[35rem] flex-1 text-center kelme-heading kelme-announcement-animate text-[11px] lg:text-[13px] tracking-[-0.03em]"
      >
        {messages[index]}
      </p>
      <button type="button" onClick={() => move(1)} className={arrow} aria-label={t.next}>
        <ArrowIcon dir="next" size={12} />
      </button>
    </aside>
  );
}

export default function KelmeHeader() {
  const { lang, t, cartCount, setPanel } = useKelmeStore();
  const { user } = useAuth();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const nav = [
    { href: '/collections/all', label: t.all },
    ...(Object.keys(CATEGORIES) as CategoryKey[]).map((k) => ({
      href: `/collections/${k}`,
      label: CATEGORIES[k][lang],
    })),
    { href: '/collections/sale', label: t.sale },
    { href: '/team', label: t.teamNav },
  ];
  const icon = 'relative grid place-items-center w-10 h-10 hover:opacity-70 transition-opacity cursor-pointer';

  return (
    <>
      {/* Only a shortcut: the server checks every admin request itself. */}
      {user?.isAdmin && (
        <Link href="/admin" className="block bg-[#b8121a] text-white text-center text-[13px] font-semibold px-4 py-2.5 hover:underline">
          {t.adminPanel} →
        </Link>
      )}
      <header className="sticky top-0 z-40 bg-white border-b border-[#deddde]">
        <div className="w-full px-3 sm:px-6 xl:px-10 h-[68px] sm:h-[76px] flex items-center justify-between gap-4 xl:gap-8">
          <div className="flex-1 xl:flex-none flex items-center">
            <button type="button" onClick={() => setMenuOpen(true)} className={`xl:hidden ${icon}`} aria-label={t.menu}>
              <MenuIcon />
            </button>
            <Link href="/" className="hidden xl:block shrink-0" aria-label={`KELME – ${t.home}`}>
              <Logo width={140} />
            </Link>
          </div>

          <Link href="/" className="xl:hidden shrink-0" aria-label={`KELME – ${t.home}`}>
            <Logo width={110} />
          </Link>
          <nav className="hidden xl:flex items-center gap-4 2xl:gap-8" aria-label={t.mainNav}>
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href ? 'page' : undefined}
                className={`kelme-heading kelme-nav-underline text-[14px] 2xl:text-[15px] py-2 whitespace-nowrap ${
                  pathname === item.href ? 'is-active' : ''
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex-1 xl:flex-none flex items-center justify-end sm:gap-1">
            <div className="hidden md:block mr-2">
              <LangSwitch />
            </div>
            <Link href="/account" className={`max-sm:hidden ${icon}`} aria-label={t.account} title={user?.email || t.account}>
              <AccountIcon />
            </Link>
            <button type="button" onClick={() => setPanel('search')} className={icon} aria-label={t.search}>
              <SearchIcon />
            </button>
            <button type="button" onClick={() => setPanel('cart')} className={icon} aria-label={`${t.cart} (${cartCount})`}>
              <CartIcon />
              {cartCount > 0 && (
                <span
                  key={cartCount}
                  className="kelme-badge-bounce absolute top-0 right-0 min-w-[18px] h-[18px] px-1 rounded-full bg-[#d5131b] text-white text-[10px] font-bold grid place-items-center"
                >
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <Announcements />

      {menuOpen && (
        <Dialog label={t.menu} place="left" onClose={() => setMenuOpen(false)}>
          <div className="min-h-full flex flex-col justify-between gap-6 p-6">
            <div>
              <div className="flex items-center justify-between border-b border-[#deddde] pb-4">
                <Logo width={110} />
                <CloseButton label={t.close} onClick={() => setMenuOpen(false)} />
              </div>
              <nav aria-label={t.mainNav} className="flex flex-col divide-y divide-[#deddde]/60" onClick={() => setMenuOpen(false)}>
                {[...nav, { href: '/account', label: t.account }].map((item) => (
                  <Link key={item.href} href={item.href} className="kelme-heading text-[16px] py-3.5">
                    {item.label}
                  </Link>
                ))}
                <a href={SHOP_CONFIG.academyUrl} target="_blank" rel="noopener noreferrer" className="kelme-heading text-[16px] py-3.5">
                  {t.academy}
                </a>
              </nav>
            </div>
            <div className="flex items-center justify-between pt-5 border-t border-[#deddde] text-sm">
              {t.language}
              <LangSwitch full />
            </div>
          </div>
        </Dialog>
      )}
    </>
  );
}
