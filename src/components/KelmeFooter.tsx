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
  const { lang, setLang, selectedCountry, setSelectedCountry } = useKelmeStore();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const [footerCountryOpen, setFooterCountryOpen] = useState(false);
  const [footerLangOpen, setFooterLangOpen] = useState(false);

  const t = UI_STRINGS[lang];
  const footerInfoLinks = FOOTER_INFO_LINKS_BY_LANG[lang];
  const currentLangOption =
    LANGUAGES_OPTIONS.find((o) => o.code === lang) || LANGUAGES_OPTIONS[0];

  const getCountryName = (c: (typeof COUNTRIES_LIST)[0]) =>
    lang === 'ka' ? c.nameKa : c.name;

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
          {/* Localization Selectors */}
          <div className="flex items-center justify-center gap-6">
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setFooterCountryOpen((v) => !v);
                  setFooterLangOpen(false);
                }}
                className="kelme-heading text-[12px] text-[#231f20]/65 hover:text-[#231f20] transition-colors flex items-center gap-2 cursor-pointer"
              >
                <img
                  src={selectedCountry.code === 'GE' ? 'https://flagcdn.com/w40/ge.png' : 'https://flagcdn.com/w40/es.png'}
                  alt={getCountryName(selectedCountry as any)}
                  width={20}
                  height={15}
                  className="w-5 h-[15px] object-cover"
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

              {footerCountryOpen && (
                <div className="kelme-mega-menu-enter absolute left-0 bottom-full mb-2 bg-white border border-[#d9d9d9] shadow-lg py-2 w-56 z-50">
                  {COUNTRIES_LIST.map((c) => (
                    <button
                      key={c.code}
                      type="button"
                      onClick={() => {
                        setSelectedCountry(c);
                        setFooterCountryOpen(false);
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

            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setFooterLangOpen((v) => !v);
                  setFooterCountryOpen(false);
                }}
                className="kelme-heading text-[12px] text-[#231f20]/65 hover:text-[#231f20] transition-colors flex items-center gap-1.5 cursor-pointer"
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

              {footerLangOpen && (
                <div className="kelme-mega-menu-enter absolute left-0 bottom-full mb-2 bg-white border border-[#d9d9d9] shadow-lg py-2 w-36 z-50">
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
                        setFooterLangOpen(false);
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
