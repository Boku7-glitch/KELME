'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ApiError, useAuth } from '../context/AuthContext';
import { useKelmeStore } from '../context/KelmeStoreContext';
import { INFO_PAGES } from '../data/infoPages';
import { SHOP_CONFIG } from '../data/storeConfig';
import Field, { formValues } from './Field';
import LangSwitch from './LangSwitch';

const SOCIAL = [
  ['Facebook', SHOP_CONFIG.facebook],
  ['Instagram', SHOP_CONFIG.instagram],
  ['TikTok', SHOP_CONFIG.tiktok],
  ['Messenger', SHOP_CONFIG.messenger],
];

export default function KelmeFooter() {
  const { lang, t } = useKelmeStore();
  const { api } = useAuth();
  const [state, setState] = useState<'idle' | 'sending' | 'done'>('idle');
  const [error, setError] = useState('');

  const subscribe = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setState('sending');
    setError('');
    try {
      await api('/api/newsletter', { body: formValues(form) });
      form.reset();
      setState('done');
    } catch (err) {
      setError(err instanceof ApiError ? err.message : t.networkError);
      setState('idle');
    }
  };

  const heading = 'kelme-heading text-[16px] mb-4';
  const link = 'text-[15px] text-neutral-700 hover:text-black transition-colors py-1 inline-block';
  return (
    <footer id="footer" className="bg-[#fafafa] text-[#231f20] pt-14 pb-10 w-full border-t border-[#deddde]">
      <div className="px-5 md:px-8 lg:px-12 grid gap-10 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.3fr]">
        <section>
          <h2 className={heading}>{t.newsletter}</h2>
          <p className="text-[15px] text-neutral-700 mb-4">{t.newsletterText}</p>
          <form onSubmit={subscribe} className="relative flex flex-col gap-4 max-w-md">
            <Field label={t.email} name="email" type="email" required maxLength={120} autoComplete="email" />
            <div>
              <button type="submit" disabled={state === 'sending'} className="kelme-pill-btn">
                {state === 'sending' ? t.sending : t.subscribe}
              </button>
            </div>
            <p role="status" className={`text-sm min-h-5 ${error ? 'text-[#b8121a]' : 'text-emerald-700'}`}>
              {error || (state === 'done' ? t.subscribed : '')}
            </p>
          </form>
        </section>

        <nav aria-label={t.moreInfo}>
          <h2 className={heading}>{t.moreInfo}</h2>
          <ul>
            {Object.entries(INFO_PAGES).map(([slug, page]) => (
              <li key={slug}>
                <Link href={`/info/${slug}`} className={link}>
                  {page[lang].title}
                </Link>
              </li>
            ))}
            <li>
              <a href={SHOP_CONFIG.academyUrl} target="_blank" rel="noopener noreferrer" className={link}>
                {t.academy}
              </a>
            </li>
          </ul>
        </nav>

        <section>
          <h2 className={heading}>{t.visitTitle}</h2>
          <address className="not-italic text-[15px] text-neutral-700 flex flex-col gap-2">
            <span>{SHOP_CONFIG.address[lang]}</span>
            <span>{SHOP_CONFIG.hours[lang]}</span>
            {SHOP_CONFIG.phone && <a href={`tel:${SHOP_CONFIG.phone.replace(/\s/g, '')}`}>{SHOP_CONFIG.phone}</a>}
            {SHOP_CONFIG.email && <a href={`mailto:${SHOP_CONFIG.email}`}>{SHOP_CONFIG.email}</a>}
          </address>
          <ul className="flex flex-wrap gap-x-4 mt-3">
            {SOCIAL.map(([name, href]) => (
              <li key={name}>
                <a href={href} target="_blank" rel="noopener noreferrer" className={`${link} underline`}>
                  {name}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className={heading}>{t.aboutTitle}</h2>
          <p className="text-[15px] text-neutral-700 leading-relaxed">{t.aboutText}</p>
        </section>
      </div>

      <div className="mt-10 pt-6 mx-5 md:mx-8 lg:mx-12 border-t border-[#deddde] flex flex-wrap items-center justify-between gap-4">
        <p className="text-[13px] text-neutral-700">{t.copyright}</p>
        <LangSwitch full />
      </div>
    </footer>
  );
}
