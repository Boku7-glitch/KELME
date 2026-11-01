'use client';

import React, { useState } from 'react';
import { useKelmeStore } from '../context/KelmeStoreContext';
import { COUNTRIES_LIST } from '../data/kelmeOfficialData';

export default function KelmeAccountFooter() {
  const { lang, selectedCountry, setSelectedCountry } = useKelmeStore();
  const [countryOpen, setCountryOpen] = useState(false);
  const [policyModal, setPolicyModal] = useState<string | null>(null);

  const isKa = lang === 'ka';

  const policies: Record<string, { title: string; content: string }> = {
    refund: {
      title: isKa ? 'თანხის დაბრუნების პოლიტიკა' : 'Refund policy',
      content: isKa
        ? 'პროდუქციის დაბრუნება ან ზომის გადაცვლა შესაძლებელია შეძენიდან 14 კალენდარული დღის განმავლობაში, თუ შენარჩუნებულია სასაქონლო იერსახე, ყუთი და იარლიყი.'
        : 'You may return unworn items in their original packaging within 14 days of delivery for a full refund or size exchange.',
    },
    shipping: {
      title: isKa ? 'მიწოდების პირობები' : 'Shipping policy',
      content: isKa
        ? 'მიწოდება თბილისში ხორციელდება 24 საათში. რეგიონებში — 2-3 სამუშაო დღეში. 150₾-ზე მეტ შეკვეთებზე მიტანა უფასოა.'
        : 'Standard shipping takes 1-3 business days. Free shipping applies to all orders exceeding €50 / 150 GEL.',
    },
    privacy: {
      title: isKa ? 'კონფიდენციალურობის პოლიტიკა' : 'Privacy policy',
      content: isKa
        ? 'KELME იცავს თქვენს პერსონალურ მონაცემებს და იყენებს მათ მხოლოდ შეკვეთის დამუშავებისა და მიწოდების მიზნით.'
        : 'KELME respects your privacy. Your information is securely processed only for order fulfillment and delivery.',
    },
    terms: {
      title: isKa ? 'მომსახურების პირობები' : 'Terms of service',
      content: isKa
        ? 'ვებსაიტით სარგებლობით თქვენ ეთანხმებით KELME-ს ოფიციალურ სავაჭრო წესებსა და პირობებს.'
        : 'By using this site, you agree to official KELME terms and conditions regarding purchases and warranties.',
    },
    legal: {
      title: isKa ? 'იურიდიული ცნობა' : 'Legal notice',
      content: isKa
        ? 'KELME ოფიციალური ონლაინ მაღაზია საქართველოში. ყველა უფლება დაცულია.'
        : 'Official KELME store in Georgia. All rights reserved.',
    },
    contact: {
      title: isKa ? 'საკონტაქტო ინფორმაცია' : 'Contact information',
      content: isKa
        ? 'ელ-ფოსტა: info@kelme.ge | ტელეფონი: +995 599 00 00 00 | მისამართი: თბილისი, საქართველო.'
        : 'Email: support@kelme.ge | Phone: +995 599 00 00 00 | Address: Tbilisi, Georgia.',
    },
  };

  return (
    <>
      <footer className="w-full max-w-[1100px] mx-auto px-6 py-12 mt-auto">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-[#005bd3]">
          {/* Country Selector */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setCountryOpen((v) => !v)}
              className="flex items-center gap-1 hover:underline cursor-pointer font-medium"
            >
              <span>{isKa ? selectedCountry.name : selectedCountry.name}</span>
              <svg width="10" height="6" viewBox="0 0 10 6" fill="none" className="ml-0.5">
                <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>

            {countryOpen && (
              <div className="absolute left-0 bottom-full mb-2 bg-white border border-neutral-200 rounded-lg shadow-lg py-1 w-48 z-50 text-black">
                {COUNTRIES_LIST.map((c) => (
                  <button
                    key={c.code}
                    type="button"
                    onClick={() => {
                      setSelectedCountry(c);
                      setCountryOpen(false);
                    }}
                    className="w-full px-4 py-2 text-left text-xs hover:bg-neutral-50 flex items-center gap-2"
                  >
                    <img src={c.flag} alt={c.name} className="w-4 h-3 object-cover" />
                    <span>{c.name} ({c.currency})</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setPolicyModal('refund')}
            className="hover:underline cursor-pointer"
          >
            {isKa ? 'თანხის დაბრუნების პოლიტიკა' : 'Refund policy'}
          </button>

          <button
            type="button"
            onClick={() => setPolicyModal('shipping')}
            className="hover:underline cursor-pointer"
          >
            {isKa ? 'მიწოდება' : 'Shipping'}
          </button>

          <button
            type="button"
            onClick={() => setPolicyModal('privacy')}
            className="hover:underline cursor-pointer"
          >
            {isKa ? 'კონფიდენციალურობა' : 'Privacy policy'}
          </button>

          <button
            type="button"
            onClick={() => setPolicyModal('terms')}
            className="hover:underline cursor-pointer"
          >
            {isKa ? 'მომსახურების პირობები' : 'Terms of service'}
          </button>

          <button
            type="button"
            onClick={() => setPolicyModal('legal')}
            className="hover:underline cursor-pointer"
          >
            {isKa ? 'იურიდიული ცნობა' : 'Legal notice'}
          </button>

          <button
            type="button"
            onClick={() => setPolicyModal('contact')}
            className="hover:underline cursor-pointer"
          >
            {isKa ? 'საკონტაქტო ინფორმაცია' : 'Contact information'}
          </button>
        </div>
      </footer>

      {/* Policy Modal */}
      {policyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="kelme-overlay-fade fixed inset-0 bg-black/40"
            onClick={() => setPolicyModal(null)}
          />
          <div className="kelme-mega-menu-enter relative z-10 w-full max-w-lg bg-white rounded-2xl p-6 sm:p-8 shadow-xl">
            <div className="flex items-center justify-between border-b pb-3 mb-4">
              <h3 className="kelme-heading text-lg font-bold text-black">
                {policies[policyModal]?.title}
              </h3>
              <button
                type="button"
                onClick={() => setPolicyModal(null)}
                className="text-neutral-500 hover:text-black text-xl"
              >
                ✕
              </button>
            </div>
            <p className="text-sm text-neutral-700 leading-relaxed">
              {policies[policyModal]?.content}
            </p>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setPolicyModal(null)}
                className="px-5 py-2 rounded-lg bg-black text-white text-xs font-semibold hover:bg-neutral-800"
              >
                {isKa ? 'დახურვა' : 'Close'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
