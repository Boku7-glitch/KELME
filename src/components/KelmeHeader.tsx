'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useKelmeStore } from '../context/KelmeStoreContext';
import {
  KELME_LOGO_URL,
  ANNOUNCEMENT_MESSAGES_BY_LANG,
  KELME_NAV_ITEMS_BY_LANG,
  COUNTRIES_LIST,
  LANGUAGES_OPTIONS,
} from '../data/kelmeOfficialData';

export default function KelmeHeader() {
  const {
    lang,
    setLang,
    selectedCountry,
    setSelectedCountry,
    cartCount,
    setIsCartOpen,
    setIsSearchOpen,
    user,
  } = useKelmeStore();

  const [announcementIdx, setAnnouncementIdx] = useState(0);
  const [activeNav, setActiveNav] = useState<string | null>(null);
  const [activeSubDropdown, setActiveSubDropdown] = useState<string | null>(null);
  const [countryPopoverOpen, setCountryPopoverOpen] = useState(false);
  const [langPopoverOpen, setLangPopoverOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileExpandedItem, setMobileExpandedItem] = useState<string | null>(null);

  const navItems = KELME_NAV_ITEMS_BY_LANG[lang];
  const announcementMessages = ANNOUNCEMENT_MESSAGES_BY_LANG[lang];
  const currentLangOption =
    LANGUAGES_OPTIONS.find((o) => o.code === lang) || LANGUAGES_OPTIONS[0];

  const getCountryName = (c: (typeof COUNTRIES_LIST)[0]) =>
    lang === 'ka' ? c.nameKa : c.name;

  // Auto-rotate announcement bar every 4s
  useEffect(() => {
    const timer = setInterval(() => {
      setAnnouncementIdx((prev) => (prev + 1) % announcementMessages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [announcementMessages.length]);

  return (
    <>
      {/* Sticky Main Header */}
      <header
        className="sticky top-0 z-40 bg-white border-b border-[#deddde]"
        onMouseLeave={() => {
          setActiveNav(null);
          setActiveSubDropdown(null);
        }}
      >
        <div className="w-full px-4 sm:px-6 lg:px-12 h-[68px] sm:h-[76px] lg:h-[84px] grid grid-cols-3 lg:grid-cols-[auto_1fr_auto] items-center">
          {/* Left: Mobile hamburger & Desktop Logo */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-1.5 -ml-1 text-black hover:opacity-70 transition-opacity cursor-pointer"
              aria-label="Open mobile menu"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 33 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <line y1="1" x2="33" y2="1" stroke="black" strokeWidth="2" />
                <line
                  y1="15.5714"
                  x2="33"
                  y2="15.5714"
                  stroke="black"
                  strokeWidth="2"
                />
                <line y1="31" x2="33" y2="31" stroke="black" strokeWidth="2" />
              </svg>
            </button>

            <Link
              href="/"
              className="hidden lg:inline-block shrink-0 mr-8"
              aria-label="Kelme Official"
            >
              <img
                src={KELME_LOGO_URL}
                alt="Kelme"
                width={140}
                height={17}
                className="w-[140px] h-auto block"
              />
            </Link>
          </div>

          {/* Center: Mobile Logo / Desktop Primary Navigation */}
          <div className="flex items-center justify-center">
            <Link
              href="/"
              className="lg:hidden inline-block shrink-0"
              aria-label="Kelme Official"
            >
              <img
                src={KELME_LOGO_URL}
                alt="Kelme"
                width={105}
                height={13}
                className="w-[105px] sm:w-[130px] h-auto block"
              />
            </Link>

            <nav
              className="hidden lg:flex items-center gap-7 xl:gap-9"
              aria-label="Primary navigation"
            >
              {navItems.map((item) => {
                const isOpen = activeNav === item.title;
                const useBottomBar = item.type !== 'dropdown';
                const isExternal = item.href.startsWith('http');

                return (
                  <div
                    key={item.title}
                    className="relative"
                    onMouseEnter={() => {
                      setActiveNav(item.title);
                      setActiveSubDropdown(null);
                    }}
                  >
                    {isExternal ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`kelme-heading text-[15px] text-[#231f20] py-2 block whitespace-nowrap ${
                          useBottomBar
                            ? `kelme-nav-underline ${isOpen ? 'is-active' : ''}`
                            : 'hover:opacity-70 transition-opacity'
                        }`}
                      >
                        {item.title}
                      </a>
                    ) : (
                      <Link
                        href={item.href}
                        className={`kelme-heading text-[15px] text-[#231f20] py-2 block whitespace-nowrap ${
                          useBottomBar
                            ? `kelme-nav-underline ${isOpen ? 'is-active' : ''}`
                            : 'hover:opacity-70 transition-opacity'
                        }`}
                      >
                        {item.title}
                      </Link>
                    )}

                    {/* Animated Dropdown menu for Kids & Official Products */}
                    {item.type === 'dropdown' && isOpen && item.groups && (
                      <div className="absolute left-0 top-full pt-2 z-50">
                        <ul className="kelme-dropdown-enter bg-white border-x border-b border-[#deddde] py-4 min-w-[245px] shadow-lg">
                          {item.groups.map((grp, grpIdx) => {
                            const subOpen = activeSubDropdown === grp.title;
                            return (
                              <li
                                key={grp.title}
                                className="relative kelme-mega-col-enter"
                                style={{ animationDelay: `${grpIdx * 0.06}s` }}
                                onMouseEnter={() => setActiveSubDropdown(grp.title)}
                              >
                                {grp.href.startsWith('http') ? (
                                  <a
                                    href={grp.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center justify-between gap-4 px-6 py-2.5 text-[14px] text-[#231f20] hover:text-[#231f20]/65 transition-colors"
                                  >
                                    <span>{grp.title}</span>
                                    <svg
                                      aria-hidden="true"
                                      focusable="false"
                                      fill="none"
                                      width="8"
                                      viewBox="0 0 16 18"
                                    >
                                      <path
                                        d="m5 17 8-8-8-8"
                                        stroke="currentColor"
                                        strokeLinecap="square"
                                      />
                                    </svg>
                                  </a>
                                ) : (
                                  <Link
                                    href={grp.href}
                                    onClick={() => setActiveNav(null)}
                                    className="flex items-center justify-between gap-4 px-6 py-2.5 text-[14px] text-[#231f20] hover:text-[#231f20]/65 transition-colors"
                                  >
                                    <span>{grp.title}</span>
                                    <svg
                                      aria-hidden="true"
                                      focusable="false"
                                      fill="none"
                                      width="8"
                                      viewBox="0 0 16 18"
                                    >
                                      <path
                                        d="m5 17 8-8-8-8"
                                        stroke="currentColor"
                                        strokeLinecap="square"
                                      />
                                    </svg>
                                  </Link>
                                )}

                                {subOpen && grp.links.length > 0 && (
                                  <ul className="kelme-mega-menu-enter absolute left-full -top-4 bg-white border border-[#deddde] py-4 min-w-[260px] shadow-lg">
                                    {grp.links.map((subLink, sIdx) => (
                                      <li
                                        key={subLink.label}
                                        className="kelme-mega-col-enter"
                                        style={{
                                          animationDelay: `${sIdx * 0.04}s`,
                                        }}
                                      >
                                        {subLink.href.startsWith('http') ? (
                                          <a
                                            href={subLink.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            onClick={() => setActiveNav(null)}
                                            className="block px-6 py-2 text-[14px] text-[#231f20] hover:text-[#231f20]/65 transition-colors"
                                          >
                                            {subLink.label}
                                          </a>
                                        ) : (
                                          <Link
                                            href={subLink.href}
                                            onClick={() => setActiveNav(null)}
                                            className="block px-6 py-2 text-[14px] text-[#231f20] hover:text-[#231f20]/65 transition-colors"
                                          >
                                            {subLink.label}
                                          </Link>
                                        )}
                                      </li>
                                    ))}
                                  </ul>
                                )}
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>
          </div>

          {/* Right: Country, Language, Account, Search, Cart */}
          <div className="flex items-center justify-end gap-3.5 sm:gap-5">
            <div className="hidden xl:flex items-center gap-5">
              {/* Country Selector */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setCountryPopoverOpen((v) => !v);
                    setLangPopoverOpen(false);
                  }}
                  className="kelme-heading text-[12px] text-[#231f20] hover:opacity-70 flex items-center gap-2 cursor-pointer transition-opacity"
                >
                  <img
                    src={selectedCountry.code === 'GE' ? 'https://flagcdn.com/w40/ge.png' : 'https://flagcdn.com/w40/es.png'}
                    alt={getCountryName(selectedCountry as any)}
                    width={20}
                    height={15}
                    className="w-5 h-[15px] object-cover rounded-[1px]"
                  />
                  <span>
                    {getCountryName(selectedCountry as any)} ({selectedCountry.currency})
                  </span>
                  <svg
                    aria-hidden="true"
                    focusable="false"
                    fill="none"
                    width="10"
                    viewBox="0 0 10 10"
                  >
                    <path
                      d="m1 3 4 4 4-4"
                      stroke="currentColor"
                      strokeLinecap="square"
                    />
                  </svg>
                </button>

                {countryPopoverOpen && (
                  <div className="kelme-mega-menu-enter absolute right-0 top-full mt-3 bg-white border border-[#d9d9d9] shadow-lg py-2 w-56 z-50">
                    {COUNTRIES_LIST.map((c) => (
                      <button
                        key={c.code}
                        type="button"
                        onClick={() => {
                          setSelectedCountry(c);
                          setCountryPopoverOpen(false);
                        }}
                        className="w-full px-4 py-2 text-left text-[14px] text-black/65 hover:text-black transition-colors flex items-center gap-2.5 cursor-pointer"
                      >
                        <img
                          src={c.flag}
                          alt={getCountryName(c)}
                          width={20}
                          height={15}
                          className="w-5 h-[15px] object-cover"
                        />
                        <span>
                          {getCountryName(c)} ({c.currency})
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Language Selector (EN / KA) */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setLangPopoverOpen((v) => !v);
                    setCountryPopoverOpen(false);
                  }}
                  className="kelme-heading text-[12px] text-[#231f20] hover:opacity-70 flex items-center gap-1.5 cursor-pointer transition-opacity"
                >
                  <span>{currentLangOption.label}</span>
                  <svg
                    aria-hidden="true"
                    focusable="false"
                    fill="none"
                    width="10"
                    viewBox="0 0 10 10"
                  >
                    <path
                      d="m1 3 4 4 4-4"
                      stroke="currentColor"
                      strokeLinecap="square"
                    />
                  </svg>
                </button>

                {langPopoverOpen && (
                  <div className="kelme-mega-menu-enter absolute right-0 top-full mt-3 bg-white border border-[#d9d9d9] shadow-lg py-2 w-36 z-50">
                    {LANGUAGES_OPTIONS.map((opt) => (
                      <button
                        key={opt.code}
                        type="button"
                        onClick={() => {
                          setLang(opt.code);
                          if (opt.code === 'ka' && selectedCountry.code === 'ES') {
                            const ge = COUNTRIES_LIST.find((c) => c.code === 'GE');
                            if (ge) setSelectedCountry(ge);
                          } else if (opt.code === 'en' && selectedCountry.code === 'GE') {
                            const es = COUNTRIES_LIST.find((c) => c.code === 'ES');
                            if (es) setSelectedCountry(es);
                          }
                          setLangPopoverOpen(false);
                          setActiveNav(null);
                        }}
                        className={`w-full px-4 py-2 text-left text-[14px] transition-colors cursor-pointer flex items-center justify-between ${
                          lang === opt.code
                            ? 'text-black font-bold bg-black/[0.03]'
                            : 'text-black/65 hover:text-black'
                        }`}
                      >
                        <span>{opt.label}</span>
                        {lang === opt.code && (
                          <span className="text-[11px]">✓</span>
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Account Icon (links to /account) */}
            <Link
              href={user ? '/account' : '/account'}
              className="hidden sm:inline-flex items-center justify-center hover:opacity-70 transition-opacity cursor-pointer p-1"
              aria-label="Account"
              title={user ? user.email : 'Account'}
            >
              <svg
                width="22"
                height="24"
                viewBox="0 0 38 40"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M24.089 20.747C27.6 18.909 30 15.238 30 11C30 4.925 25.075 0 19 0C12.925 0 8 4.925 8 11C8 15.238 10.4 18.909 13.911 20.747C5.89 23.09 0 30.809 0 40H38C38 30.809 32.11 23.09 24.089 20.747ZM10 11C10 6.037 14.037 2 19 2C23.963 2 28 6.037 28 11C28 15.963 23.963 20 19 20C14.037 20 10 15.963 10 11ZM19 22C27.735 22 34.953 29.013 35.896 38H2.104C3.047 29.013 10.265 22 19 22Z"
                  fill="black"
                />
              </svg>
            </Link>

            {/* Search Icon */}
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              className="inline-flex items-center justify-center hover:opacity-70 transition-opacity cursor-pointer p-1"
              aria-label="Search"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 38 38"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M14 28C17.506 28 20.703 26.702 23.159 24.573L36 37.414L37.414 36L24.573 23.159C26.702 20.703 28 17.506 28 14C28 6.268 21.732 0 14 0C6.268 0 0 6.268 0 14C0 21.732 6.268 28 14 28ZM14 2C20.617 2 26 7.383 26 14C26 20.617 20.617 26 14 26C7.383 26 2 20.617 2 14C2 7.383 7.383 2 14 2Z"
                  fill="black"
                />
              </svg>
            </button>

            {/* Cart Icon */}
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="relative inline-flex items-center justify-center hover:opacity-70 transition-opacity cursor-pointer p-1"
              aria-label="Cart"
            >
              <svg
                width="26"
                height="26"
                viewBox="0 0 48 48"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M40 12H30V8C30 5.8 28.2 4 26 4H22C19.8 4 18 5.8 18 8V12H8V44H40V12ZM38 42H10V14H38V42ZM20 8C20 6.897 20.897 6 22 6H26C27.103 6 28 6.897 28 8V12H20V8Z"
                  fill="black"
                />
              </svg>
              {cartCount > 0 && (
                <span
                  key={cartCount}
                  className="kelme-badge-bounce absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#ed1c24] text-white text-[10px] font-bold flex items-center justify-center shadow-xs"
                >
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Full-Width Staggered Mega Menu for Man & Women */}
        {navItems.map((item) => {
          if (item.type !== 'mega' || activeNav !== item.title || !item.columns)
            return null;
          return (
            <div
              key={item.title}
              className="kelme-mega-menu-enter hidden lg:flex w-full bg-white text-[#231f20] border-t border-[#deddde]/60 shadow-lg py-10 px-12 justify-center z-50 absolute left-0 top-full"
            >
              <ul className="flex flex-wrap gap-x-20 gap-y-8 max-w-[1360px] w-full justify-between">
                {item.columns.map((col, colIdx) => (
                  <li
                    key={col.title}
                    className="kelme-mega-col-enter flex flex-col items-start gap-4 max-w-[240px]"
                    style={{ animationDelay: `${colIdx * 0.06}s` }}
                  >
                    <Link
                      href={col.href}
                      onClick={() => setActiveNav(null)}
                      className="font-bold text-[16px] text-[#231f20] hover:opacity-70 transition-opacity"
                    >
                      {col.title}
                    </Link>
                    {col.links.length > 0 && (
                      <ul className="flex flex-col gap-2">
                        {col.links.map((lnk) => (
                          <li key={lnk.label}>
                            <Link
                              href={lnk.href}
                              onClick={() => setActiveNav(null)}
                              className="text-[14px] text-[#231f20]/65 hover:text-[#231f20] transition-colors"
                            >
                              {lnk.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </header>

      {/* Black Announcement Bar Carousel */}
      <aside className="bg-black text-white w-full py-2.5 px-4 md:px-12 flex items-center justify-center gap-4 md:gap-10 overflow-hidden">
        <button
          type="button"
          onClick={() =>
            setAnnouncementIdx(
              (prev) =>
                (prev - 1 + announcementMessages.length) %
                announcementMessages.length
            )
          }
          className="p-1 text-white/80 hover:text-white transition-colors cursor-pointer"
          aria-label="Previous announcement"
        >
          <svg
            aria-hidden="true"
            focusable="false"
            fill="none"
            width="10"
            viewBox="0 0 16 18"
          >
            <path
              d="M11 1 3 9l8 8"
              stroke="currentColor"
              strokeLinecap="square"
            />
          </svg>
        </button>

        <div className="max-w-[35rem] flex-1 text-center overflow-hidden">
          <p
            key={`${lang}-${announcementIdx}`}
            className="kelme-heading kelme-announcement-animate text-[11px] lg:text-[13px] tracking-[-0.03em] text-white"
          >
            {announcementMessages[announcementIdx]}
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            setAnnouncementIdx(
              (prev) => (prev + 1) % announcementMessages.length
            )
          }
          className="p-1 text-white/80 hover:text-white transition-colors cursor-pointer"
          aria-label="Next announcement"
        >
          <svg
            aria-hidden="true"
            focusable="false"
            fill="none"
            width="10"
            viewBox="0 0 16 18"
          >
            <path
              d="m5 17 8-8-8-8"
              stroke="currentColor"
              strokeLinecap="square"
            />
          </svg>
        </button>
      </aside>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="kelme-overlay-fade fixed inset-0 bg-black/50"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <div className="kelme-drawer-left relative z-10 w-full max-w-[340px] bg-white h-full flex flex-col justify-between p-6 shadow-2xl overflow-y-auto">
            <div className="flex flex-col gap-6">
              <div className="flex items-center justify-between border-b border-[#deddde] pb-4">
                <img
                  src={KELME_LOGO_URL}
                  alt="Kelme"
                  width={110}
                  height={14}
                  className="w-[110px] h-auto block"
                />
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1 text-black/60 hover:text-black cursor-pointer text-xl"
                  aria-label="Close menu"
                >
                  ✕
                </button>
              </div>

              {/* Mobile Navigation Links */}
              <nav className="flex flex-col divide-y divide-[#deddde]/60">
                {navItems.map((item) => {
                  const hasSub = (item.columns && item.columns.length > 0) || (item.groups && item.groups.length > 0);
                  const isExpanded = mobileExpandedItem === item.title;

                  return (
                    <div key={item.title} className="py-2.5">
                      <div className="flex items-center justify-between">
                        {item.href.startsWith('http') ? (
                          <a
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setMobileMenuOpen(false)}
                            className="kelme-heading text-[16px] text-black font-semibold"
                          >
                            {item.title}
                          </a>
                        ) : (
                          <Link
                            href={item.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className="kelme-heading text-[16px] text-black font-semibold"
                          >
                            {item.title}
                          </Link>
                        )}

                        {hasSub && (
                          <button
                            type="button"
                            onClick={() =>
                              setMobileExpandedItem(isExpanded ? null : item.title)
                            }
                            className="p-2 text-black/60"
                          >
                            {isExpanded ? '−' : '+'}
                          </button>
                        )}
                      </div>

                      {hasSub && isExpanded && (
                        <div className="pl-4 pt-2 flex flex-col gap-2">
                          {item.columns?.map((col) => (
                            <Link
                              key={col.title}
                              href={col.href}
                              onClick={() => setMobileMenuOpen(false)}
                              className="text-sm font-medium text-black/80 hover:text-black py-1"
                            >
                              {col.title}
                            </Link>
                          ))}
                          {item.groups?.map((grp) => (
                            <Link
                              key={grp.title}
                              href={grp.href}
                              onClick={() => setMobileMenuOpen(false)}
                              className="text-sm font-medium text-black/80 hover:text-black py-1"
                            >
                              {grp.title}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </nav>
            </div>

            {/* Mobile Footer Language & Country Switcher */}
            <div className="pt-6 border-t border-[#deddde] flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase font-semibold text-black/60">
                  {lang === 'ka' ? 'ენა' : 'Language'}:
                </span>
                <div className="flex gap-2">
                  {LANGUAGES_OPTIONS.map((opt) => (
                    <button
                      key={opt.code}
                      type="button"
                      onClick={() => setLang(opt.code)}
                      className={`text-xs px-2.5 py-1 border rounded ${
                        lang === opt.code
                          ? 'border-black bg-black text-white'
                          : 'border-neutral-300 bg-white text-black'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <Link
                href="/account"
                onClick={() => setMobileMenuOpen(false)}
                className="kelme-heading text-sm text-black py-2 hover:opacity-70 flex items-center gap-2"
              >
                <span>
                  {user
                    ? user.email
                    : lang === 'ka'
                    ? 'ანგარიში / პროფილი'
                    : 'Account / Profile'}
                </span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
