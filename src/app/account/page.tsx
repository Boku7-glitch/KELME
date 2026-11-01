'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useKelmeStore } from '../../context/KelmeStoreContext';

export default function AccountDashboardPage() {
  const { user, setUser, logout, lang } = useKelmeStore();
  const [activeTab, setActiveTab] = useState<'orders' | 'profile'>('orders');
  const [marketingEmail, setMarketingEmail] = useState(true);
  const [isEditingContact, setIsEditingContact] = useState(false);
  const [contactEmail, setContactEmail] = useState('sababokuchava2009@gmail.com');
  const [addresses, setAddresses] = useState<string[]>([]);
  const [isAddingAddress, setIsAddingAddress] = useState(false);
  const [newAddress, setNewAddress] = useState('');
  const router = useRouter();

  const isKa = lang === 'ka';

  // Ensure default user email matching Shopify customer account screenshot
  useEffect(() => {
    if (!user) {
      setUser({
        email: 'sababokuchava2009@gmail.com',
        name: 'Saba Bokuchava',
      });
      setContactEmail('sababokuchava2009@gmail.com');
    } else {
      setContactEmail(user.email);
    }
  }, [user, setUser]);

  const handleSignOut = () => {
    logout();
    router.push('/account/login');
  };

  const handleSaveContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (contactEmail.trim()) {
      setUser({
        ...(user || {}),
        email: contactEmail.trim(),
      });
      setIsEditingContact(false);
    }
  };

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (newAddress.trim()) {
      setAddresses([...addresses, newAddress.trim()]);
      setNewAddress('');
      setIsAddingAddress(false);
    }
  };

  const displayEmail = user?.email || contactEmail;

  return (
    <div className="w-full max-w-[1100px] mx-auto px-6 py-8 sm:py-12">
      <div className="grid grid-cols-1 md:grid-cols-[180px_1fr] gap-10 lg:gap-16 items-start">
        {/* Left Navigation: Orders & Profile */}
        <nav className="flex md:flex-col gap-6 md:gap-4 text-[15px] border-b md:border-b-0 pb-4 md:pb-0 border-neutral-200">
          <button
            type="button"
            onClick={() => setActiveTab('orders')}
            className={`text-left transition-colors cursor-pointer ${
              activeTab === 'orders'
                ? 'font-bold text-black'
                : 'text-neutral-500 hover:text-black font-normal'
            }`}
          >
            {isKa ? 'შეკვეთები' : 'Orders'}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('profile')}
            className={`text-left transition-colors cursor-pointer ${
              activeTab === 'profile'
                ? 'font-bold text-black'
                : 'text-neutral-500 hover:text-black font-normal'
            }`}
          >
            {isKa ? 'პროფილი' : 'Profile'}
          </button>
        </nav>

        {/* Right Content Area */}
        <div className="w-full max-w-[640px]">
          {/* =========================================================
              VIEW 1: ORDERS (Matches media_1793566006564_2876d1d2.png)
             ========================================================= */}
          {activeTab === 'orders' && (
            <div className="flex flex-col gap-8">
              {/* Welcome Ready to shop Card */}
              <div className="w-full rounded-[20px] border border-[#e1e3e5] bg-white p-6 sm:p-8 shadow-[0_1px_3px_rgba(0,0,0,0.04)] relative overflow-hidden">
                <div className="flex items-start justify-between gap-4 mb-8">
                  <div>
                    <h2 className="kelme-heading text-[22px] sm:text-[24px] text-black font-bold leading-tight">
                      {isKa ? 'მოგესალმებით' : 'Welcome'}
                    </h2>
                    <p className="text-[15px] text-neutral-500 mt-0.5">
                      {isKa ? 'მზად ხართ საყიდლებისთვის?' : 'Ready to shop?'}
                    </p>
                  </div>

                  <Link
                    href="/collections/zapatillas-futbol-sala"
                    className="inline-flex items-center justify-center rounded-full bg-[#005bd3] hover:bg-[#004bb3] text-white text-[13px] font-semibold px-5 py-2.5 transition-colors shadow-xs"
                  >
                    {isKa ? 'მაღაზიაში გადასვლა' : 'Shop now'}
                  </Link>
                </div>

                {/* 5 Product Images Row Peeking at Bottom */}
                <div className="flex items-end justify-between gap-2 sm:gap-4 pt-4 -mb-6 sm:-mb-8 overflow-hidden select-none">
                  {/* 1. Black/White Kelme Sneaker */}
                  <div className="w-[18%] aspect-square flex items-end justify-center transform -rotate-12 translate-y-3">
                    <img
                      src="https://kelme.com/cdn/shop/files/55031-1126_1.jpg?v=1763143195&width=300"
                      alt="Kelme Sneaker"
                      className="w-full h-auto object-contain drop-shadow-sm"
                    />
                  </div>

                  {/* 2. Red Athletic Shirt */}
                  <div className="w-[20%] aspect-square flex items-end justify-center transform translate-y-2">
                    <img
                      src="https://kelme.com/cdn/shop/files/HOME_KIT_1.jpg?v=1763143195&width=300"
                      alt="Kelme Red Shirt"
                      className="w-full h-auto object-contain drop-shadow-sm"
                    />
                  </div>

                  {/* 3. Black Jacket with Green Stripes */}
                  <div className="w-[22%] aspect-square flex items-end justify-center transform translate-y-2">
                    <img
                      src="https://kelme.com/cdn/shop/files/Ignite_Post_Blanca.png?v=1763143195&width=300"
                      alt="Kelme Training Jacket"
                      className="w-full h-auto object-contain drop-shadow-sm"
                    />
                  </div>

                  {/* 4. Retro Yellow/Orange Trainer */}
                  <div className="w-[19%] aspect-square flex items-end justify-center transform rotate-6 translate-y-3">
                    <img
                      src="https://kelme.com/cdn/shop/files/55986-9933_1.jpg?v=1767614076&width=300"
                      alt="Kelme Precision"
                      className="w-full h-auto object-contain drop-shadow-sm"
                    />
                  </div>

                  {/* 5. Black Track Top with Stripe */}
                  <div className="w-[18%] aspect-square flex items-end justify-center transform rotate-12 translate-y-4">
                    <img
                      src="https://kelme.com/cdn/shop/files/55144-4021_1.jpg?v=1763142753&width=300"
                      alt="Kelme Final Elastic"
                      className="w-full h-auto object-contain drop-shadow-sm"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* =========================================================
              VIEW 2: PROFILE (Matches media_1793566026565_7585127b.png)
             ========================================================= */}
          {activeTab === 'profile' && (
            <div className="flex flex-col gap-6">
              {/* Section 1: Contact */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-[15px] font-bold text-black">
                    {isKa ? 'კონტაქტი' : 'Contact'}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setIsEditingContact((v) => !v)}
                    className="text-[13px] font-medium text-[#005bd3] hover:underline cursor-pointer"
                  >
                    {isEditingContact ? (isKa ? 'გაუქმება' : 'Cancel') : (isKa ? 'რედაქტირება' : 'Edit')}
                  </button>
                </div>

                <div className="rounded-[16px] border border-[#e1e3e5] bg-white px-5 py-3.5 flex items-center justify-between">
                  {isEditingContact ? (
                    <form onSubmit={handleSaveContact} className="flex items-center gap-3 w-full">
                      <input
                        type="email"
                        required
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        className="flex-1 text-sm text-black border border-neutral-300 rounded px-2.5 py-1 outline-none focus:border-black"
                      />
                      <button
                        type="submit"
                        className="text-xs bg-[#005bd3] text-white px-3 py-1.5 rounded font-semibold hover:bg-[#004bb3]"
                      >
                        {isKa ? 'შენახვა' : 'Save'}
                      </button>
                    </form>
                  ) : (
                    <>
                      <span className="text-[13px] text-neutral-400">
                        Email
                      </span>
                      <span className="text-[13px] text-black font-normal">
                        {displayEmail}
                      </span>
                    </>
                  )}
                </div>
              </div>

              {/* Section 2: Addresses */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-[15px] font-bold text-black">
                    {isKa ? 'მისამართები' : 'Addresses'}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setIsAddingAddress((v) => !v)}
                    className="text-[13px] font-medium text-[#005bd3] hover:underline cursor-pointer"
                  >
                    {isAddingAddress ? (isKa ? 'გაუქმება' : 'Cancel') : (isKa ? 'დამატება' : 'Add')}
                  </button>
                </div>

                {isAddingAddress ? (
                  <form onSubmit={handleAddAddress} className="rounded-[16px] border border-[#e1e3e5] bg-white p-4 flex flex-col gap-3">
                    <input
                      type="text"
                      required
                      placeholder={isKa ? 'შეიყვანეთ მისამართი (ქალაქი, ქუჩა...)' : 'Enter address (City, Street...)'}
                      value={newAddress}
                      onChange={(e) => setNewAddress(e.target.value)}
                      className="text-sm text-black border border-neutral-300 rounded px-3 py-2 outline-none focus:border-black"
                    />
                    <div className="flex justify-end gap-2">
                      <button
                        type="submit"
                        className="text-xs bg-[#005bd3] text-white px-4 py-1.5 rounded font-semibold hover:bg-[#004bb3]"
                      >
                        {isKa ? 'დამატება' : 'Add Address'}
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="rounded-[16px] border border-[#e1e3e5] bg-white px-5 py-3.5 flex items-center gap-3.5 text-neutral-600">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-neutral-500 shrink-0"
                    >
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>

                    <span className="text-[13px] text-neutral-600">
                      {addresses.length > 0
                        ? addresses.join(', ')
                        : isKa
                        ? 'მისამართი არ არის დამატებული'
                        : 'No addresses added'}
                    </span>
                  </div>
                )}
              </div>

              {/* Section 3: Marketing Preferences */}
              <div className="flex flex-col gap-2">
                <h3 className="text-[15px] font-bold text-black">
                  {isKa ? 'მარკეტინგული პარამეტრები' : 'Marketing preferences'}
                </h3>

                <div className="rounded-[16px] border border-[#e1e3e5] bg-white px-5 py-3.5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-neutral-500 shrink-0"
                    >
                      <rect width="20" height="16" x="2" y="4" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                    <span className="text-[13px] text-black font-normal">
                      Email
                    </span>
                  </div>

                  {/* Modern Toggle Switch with Checkmark */}
                  <button
                    type="button"
                    onClick={() => setMarketingEmail((v) => !v)}
                    role="switch"
                    aria-checked={marketingEmail}
                    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full transition-colors duration-200 ease-in-out focus:outline-none ${
                      marketingEmail ? 'bg-[#005bd3]' : 'bg-neutral-300'
                    }`}
                  >
                    <span
                      className={`pointer-events-none flex items-center justify-center h-5 w-5 rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out mt-0.5 ${
                        marketingEmail ? 'translate-x-[22px]' : 'translate-x-0.5'
                      }`}
                    >
                      {marketingEmail && (
                        <svg
                          width="10"
                          height="10"
                          viewBox="0 0 12 12"
                          fill="none"
                          className="text-[#005bd3]"
                        >
                          <path
                            d="M10 3L4.5 8.5L2 6"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      )}
                    </span>
                  </button>
                </div>
              </div>

              {/* Bottom Buttons: Sign Out & Sign out of all devices */}
              <div className="flex items-center gap-4 pt-4">
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="rounded-lg border border-[#babfc3] bg-white px-4 py-2 text-[13px] font-medium text-black hover:bg-neutral-50 transition-colors shadow-xs cursor-pointer"
                >
                  {isKa ? 'გამოსვლა' : 'Sign out'}
                </button>

                <button
                  type="button"
                  onClick={handleSignOut}
                  className="text-[13px] font-medium text-[#005bd3] hover:underline cursor-pointer"
                >
                  {isKa ? 'ყველა მოწყობილობიდან გამოსვლა' : 'Sign out of all devices'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
