'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useKelmeStore } from '../context/KelmeStoreContext';
import {
  FOOTER_INFO_LINKS_BY_LANG,
  COUNTRIES_LIST,
  LANGUAGES_OPTIONS,
  UI_STRINGS,
} from '../data/kelmeOfficialData';

export default function KelmeFooter() {
  const { lang, setLang } = useKelmeStore();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const t = UI_STRINGS[lang];
  const footerInfoLinks = FOOTER_INFO_LINKS_BY_LANG[lang];

  return (
    <footer
      id="footer"
      className="bg-[#fafafa] text-[#231f20] pt-14 lg:pt-20 pb-12 w-full border-t border-[#deddde]"
    >
      <div className="w-full px-5 md:px-8 lg:px-12 flex flex-col gap-12">
        {/* Top 3-Column Block List */}
        <div className="flex flex-col lg:flex-row justify-between items-start gap-10 lg:gap-12">
          {/* Block 1: Newsletter */}
          <div className="flex-1 max-w-md flex flex-col gap-4 sm:gap-5 w-full">
            <p className="kelme-heading text-[16px] text-[#231f20]">
              {t.newsletterTitle}
            </p>
            <p className="text-[15px] sm:text-[16px] text-[#231f20]/70">
              {t.newsletterSubtitle}
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (newsletterEmail.trim()) {
                  setNewsletterSubscribed(true);
                  setNewsletterEmail('');
                }
              }}
              className="flex flex-col gap-4 w-full"
            >
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder={t.emailPlaceholder}
                className="w-full border border-[#d9d9d9] bg-white px-3.5 py-2.5 text-[15px] text-black placeholder:text-black/50 focus:outline-none focus:border-black rounded-none transition-colors"
              />
              <div>
                <button type="submit" className="kelme-pill-btn">
                  {t.subscribeBtn}
                </button>
              </div>
              {newsletterSubscribed && (
                <p className="kelme-mega-menu-enter text-[14px] text-[#307a07] font-medium">
                  {t.subscribeSuccess}
                </p>
              )}
            </form>
          </div>

          {/* Block 2: More information */}
          <div className="flex flex-col gap-4 sm:gap-5 min-w-[200px]">
            <p className="kelme-heading text-[16px] text-[#231f20]">
              {t.moreInfoTitle}
            </p>
            <ul className="flex flex-col gap-2.5">
              {footerInfoLinks.map((link) => (
                <li key={link.label}>
                  {link.href.startsWith('http') ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[15px] text-[#231f20]/65 hover:text-[#231f20] transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      className="text-[15px] text-[#231f20]/65 hover:text-[#231f20] transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Block 3: ABOUT KELME */}
          <div className="flex-1 max-w-lg flex flex-col gap-4 sm:gap-5">
            <p className="kelme-heading text-[16px] text-[#231f20]">
              {t.aboutKelmeTitle}
            </p>
            <p className="text-[15px] text-[#231f20]/70 leading-relaxed">
              {t.aboutKelmeBody}
            </p>
            <div className="pt-2">
              <a
                href="https://tfilisi-football-academy.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#5A31F4] text-white font-bold text-[13px] px-5 py-2.5 rounded-full hover:opacity-90 transition-opacity"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
                {t.followOnShop}
              </a>
            </div>
          </div>
        </div>

        {/* Footer Aside: Localization, Copyright, Payment Icons */}
        <div className="flex flex-col items-center justify-center text-center gap-6 pt-6 border-t border-[#deddde]/80">
          {/* Georgia Store Badge & Language Toggle */}
          <div className="flex items-center justify-center gap-4">
            <div className="flex items-center gap-2 py-1 px-3 bg-neutral-100 border border-neutral-300 rounded-sm">
              <img
                src="https://flagcdn.com/w40/ge.png"
                alt="Georgia"
                width={18}
                height={13}
                className="w-[18px] h-[13px] object-cover rounded-[1px]"
              />
              <span className="kelme-heading text-[11px] tracking-wider text-black font-semibold">
                საქართველო (GEL ₾)
              </span>
            </div>

            {/* KA / EN Toggle */}
            <div className="flex items-center border border-neutral-300 rounded-sm overflow-hidden p-0.5 bg-neutral-100">
              <button
                type="button"
                onClick={() => setLang('ka')}
                className={`px-3 py-1 text-[11px] font-bold tracking-wider transition-all cursor-pointer rounded-xs ${
                  lang === 'ka'
                    ? 'bg-black text-white shadow-xs'
                    : 'text-black/60 hover:text-black bg-transparent'
                }`}
              >
                ქართული
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-3 py-1 text-[11px] font-bold tracking-wider transition-all cursor-pointer rounded-xs ${
                  lang === 'en'
                    ? 'bg-black text-white shadow-xs'
                    : 'text-black/60 hover:text-black bg-transparent'
                }`}
              >
                English
              </button>
            </div>
          </div>

          {/* Copyright */}
          <p className="kelme-heading text-[12px] text-[#231f20]/65">
            {t.copyrightText}
          </p>

          {/* Payment Method Icons Row */}
          <div className="flex flex-wrap items-center justify-center gap-2 max-w-[30rem]">
            {/* Visa */}
            <svg width="38" height="24" viewBox="0 0 38 24" fill="none">
              <rect width="38" height="24" rx="3" fill="#1434CB" />
              <text x="19" y="15" textAnchor="middle" fill="#fff" fontSize="8" fontWeight="800">
                VISA
              </text>
            </svg>
            {/* Mastercard */}
            <svg width="38" height="24" viewBox="0 0 38 24" fill="none">
              <rect width="38" height="24" rx="3" fill="#232323" />
              <circle cx="15" cy="12" r="6.5" fill="#EB001B" />
              <circle cx="23" cy="12" r="6.5" fill="#F79E1B" fillOpacity="0.9" />
            </svg>
            {/* Apple Pay */}
            <svg width="38" height="24" viewBox="0 0 38 24" fill="none">
              <rect x=".5" y=".5" width="37" height="23" rx="2.5" fill="#fff" stroke="#e5e5e5" />
              <text x="19" y="15" textAnchor="middle" fill="#000" fontSize="7.5" fontWeight="700">
                Pay
              </text>
            </svg>
            {/* Google Pay */}
            <svg width="38" height="24" viewBox="0 0 38 24" fill="none">
              <rect x=".5" y=".5" width="37" height="23" rx="2.5" fill="#fff" stroke="#e5e5e5" />
              <text x="19" y="15" textAnchor="middle" fill="#4285F4" fontSize="7.5" fontWeight="700">
                G Pay
              </text>
            </svg>
            {/* PayPal */}
            <svg width="38" height="24" viewBox="0 0 38 24" fill="none">
              <rect x=".5" y=".5" width="37" height="23" rx="2.5" fill="#fff" stroke="#e5e5e5" />
              <text x="19" y="15" textAnchor="middle" fill="#003087" fontSize="7.5" fontWeight="800">
                PayPal
              </text>
            </svg>
          </div>
        </div>
      </div>
    </footer>
  );
}
