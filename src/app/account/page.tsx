'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useKelmeStore } from '../../context/KelmeStoreContext';

interface SavedOrder {
  id: string;
  date: string;
  total: number;
  status: string;
  itemsCount: number;
}

export default function AccountDashboardPage() {
  const { user, setUser, logout, lang, formatMoney } = useKelmeStore();
  const [activeTab, setActiveTab] = useState<'orders' | 'profile'>('orders');
  const [marketingEmail, setMarketingEmail] = useState(true);
  const [isEditingContact, setIsEditingContact] = useState(false);
  const [contactEmail, setContactEmail] = useState('sababokuchava2009@gmail.com');
  const [addresses, setAddresses] = useState<string[]>([]);
  const [isAddingAddress, setIsAddingAddress] = useState(false);
  const [newAddress, setNewAddress] = useState('');
  const [orders, setOrders] = useState<SavedOrder[]>([]);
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

    try {
      const savedOrders = localStorage.getItem('kelme_user_orders');
      if (savedOrders) {
        setOrders(JSON.parse(savedOrders));
      }
    } catch {
      // ignore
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
  const displayName = user?.name || displayEmail.split('@')[0];

  return (
    <div className="w-full max-w-[1100px] mx-auto px-6 py-8 sm:py-12">
      <div className="grid grid-cols-1 md:grid-cols-[180px_1fr] gap-10 lg:gap-16 items-start">
        {/* Left Navigation: Orders & Profile */}
        <nav className="flex md:flex-col gap-6 md:gap-3 text-[15px] border-b md:border-b-0 pb-4 md:pb-0 border-neutral-200">
          <button
            type="button"
            onClick={() => setActiveTab('orders')}
            className={`text-left py-1.5 transition-all duration-200 cursor-pointer flex items-center gap-2 ${
              activeTab === 'orders'
                ? 'font-bold text-black translate-x-1'
                : 'text-neutral-500 hover:text-black font-normal hover:translate-x-0.5'
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full transition-opacity ${
                activeTab === 'orders' ? 'bg-[#005bd3] opacity-100' : 'opacity-0'
              }`}
            />
            <span>{isKa ? 'შეკვეთები' : 'Orders'}</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('profile')}
            className={`text-left py-1.5 transition-all duration-200 cursor-pointer flex items-center gap-2 ${
              activeTab === 'profile'
                ? 'font-bold text-black translate-x-1'
                : 'text-neutral-500 hover:text-black font-normal hover:translate-x-0.5'
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full transition-opacity ${
                activeTab === 'profile' ? 'bg-[#005bd3] opacity-100' : 'opacity-0'
              }`}
            />
            <span>{isKa ? 'პროფილი' : 'Profile'}</span>
          </button>
        </nav>

        {/* Right Content Area */}
        <div className="w-full max-w-[640px]">
          {/* =========================================================
              VIEW 1: ORDERS (Clean, Modern & Fully Animated)
             ========================================================= */}
          {activeTab === 'orders' && (
            <div key="orders" className="kelme-tab-enter flex flex-col gap-8">
              {/* Ready to Shop Card */}
              <div className="w-full rounded-[20px] border border-[#e1e3e5] bg-gradient-to-br from-white via-neutral-50/40 to-neutral-100/30 p-6 sm:p-8 shadow-[0_2px_8px_rgba(0,0,0,0.04)] relative overflow-hidden transition-all duration-300 hover:shadow-[0_4px_16px_rgba(0,0,0,0.06)]">
                {/* Decorative subtle background circle */}
                <div className="absolute -right-12 -top-12 w-44 h-44 rounded-full bg-blue-50/50 pointer-events-none blur-2xl" />

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 relative z-10">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#005bd3] animate-pulse" />
                      <h2 className="kelme-heading text-[22px] sm:text-[24px] text-black font-bold leading-tight">
                        {isKa ? `მოგესალმებით, ${displayName}!` : `Welcome, ${displayName}!`}
                      </h2>
                    </div>
                    <p className="text-[14px] sm:text-[15px] text-neutral-600 max-w-sm leading-relaxed">
                      {isKa
                        ? 'მზად ხართ საყიდლებისთვის? აღმოაჩინეთ KELME-ს ოფიციალური სპორტული კოლექცია.'
                        : 'Ready to shop? Discover our official futsal footwear, running shoes, and kits.'}
                    </p>
                  </div>

                  <Link
                    href="/collections/zapatillas-futbol-sala"
                    className="group self-start sm:self-center inline-flex items-center justify-center gap-2 rounded-full bg-[#005bd3] hover:bg-[#004bb3] text-white text-[13px] font-semibold px-6 py-3 transition-all duration-200 hover:scale-[1.03] active:scale-[0.98] shadow-sm shrink-0"
                  >
                    <span>{isKa ? 'მაღაზიაში გადასვლა' : 'Shop now'}</span>
                    <span className="transform group-hover:translate-x-1 transition-transform duration-200">
                      →
                    </span>
                  </Link>
                </div>

                {/* 3 Value Pillars */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-6 mt-6 border-t border-neutral-200/60 text-xs text-neutral-600 relative z-10">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-neutral-100 flex items-center justify-center text-black font-bold text-[11px] shrink-0">
                      ✓
                    </span>
                    <span>{isKa ? '100% ორიგინალი' : '100% Authentic'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-neutral-100 flex items-center justify-center text-black font-bold text-[11px] shrink-0">
                      ⚡
                    </span>
                    <span>{isKa ? 'უფასო მიტანა 150₾-დან' : 'Free Shipping 50€+'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-neutral-100 flex items-center justify-center text-black font-bold text-[11px] shrink-0">
                      ↺
                    </span>
                    <span>{isKa ? '14-დღიანი დაბრუნება' : '14-Day Returns'}</span>
                  </div>
                </div>
              </div>

              {/* Order History Section */}
              <div className="flex flex-col gap-4">
                <h3 className="text-[16px] font-bold text-black">
                  {isKa ? 'შეკვეთების ისტორია' : 'Order history'}
                </h3>

                {orders.length > 0 ? (
                  <div className="flex flex-col gap-3">
                    {orders.map((ord) => (
                      <div
                        key={ord.id}
                        className="rounded-[16px] border border-[#e1e3e5] bg-white p-5 flex items-center justify-between shadow-xs hover:border-black/30 transition-colors"
                      >
                        <div className="flex flex-col gap-1">
                          <span className="kelme-heading text-sm font-bold text-black">
                            {ord.id}
                          </span>
                          <span className="text-xs text-neutral-500">
                            {ord.date} • {ord.itemsCount} {isKa ? 'პროდუქტი' : 'items'}
                          </span>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 font-medium">
                            {ord.status}
                          </span>
                          <span className="font-bold text-sm text-[#ed1c24]">
                            {formatMoney(ord.total)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="rounded-[20px] border border-dashed border-[#d0d3d6] bg-neutral-50/60 p-8 sm:p-10 flex flex-col items-center justify-center text-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-white border border-neutral-200 flex items-center justify-center text-neutral-400 mb-1">
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                      >
                        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                        <path d="M3 6h18" />
                        <path d="M16 10a4 4 0 0 1-8 0" />
                      </svg>
                    </div>

                    <h4 className="text-[15px] font-bold text-black">
                      {isKa ? 'შეკვეთები ჯერ არ გაქვთ' : 'No orders yet'}
                    </h4>

                    <p className="text-xs text-neutral-500 max-w-xs leading-relaxed">
                      {isKa
                        ? 'როდესაც განათავსებთ შეკვეთას, მისი სტატუსი და მიწოდების დეტალები აქ რეალურ დროში გამოჩნდება.'
                        : 'When you place an order, you will be able to track your delivery status and view invoices here.'}
                    </p>

                    <Link
                      href="/collections/zapatillas-futbol-sala"
                      className="mt-2 text-xs font-semibold text-[#005bd3] hover:underline"
                    >
                      {isKa ? 'კოლექციების დათვალიერება →' : 'Explore Collections →'}
                    </Link>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* =========================================================
              VIEW 2: PROFILE (Matches media_1793566026565_7585127b.png)
             ========================================================= */}
          {activeTab === 'profile' && (
            <div key="profile" className="kelme-tab-enter flex flex-col gap-6">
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

                <div className="rounded-[16px] border border-[#e1e3e5] bg-white px-5 py-3.5 flex items-center justify-between shadow-xs transition-all duration-200">
                  {isEditingContact ? (
                    <form onSubmit={handleSaveContact} className="flex items-center gap-3 w-full">
                      <input
                        type="email"
                        required
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        className="flex-1 text-sm text-black border border-neutral-300 rounded px-2.5 py-1.5 outline-none focus:border-black"
                      />
                      <button
                        type="submit"
                        className="text-xs bg-[#005bd3] hover:bg-[#004bb3] text-white px-4 py-1.5 rounded-lg font-semibold transition-colors"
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
                  <form onSubmit={handleAddAddress} className="rounded-[16px] border border-[#e1e3e5] bg-white p-4 flex flex-col gap-3 shadow-xs">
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
                        className="text-xs bg-[#005bd3] hover:bg-[#004bb3] text-white px-4 py-1.5 rounded font-semibold transition-colors"
                      >
                        {isKa ? 'დამატება' : 'Add Address'}
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="rounded-[16px] border border-[#e1e3e5] bg-white px-5 py-3.5 flex items-center gap-3.5 text-neutral-600 shadow-xs">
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

                <div className="rounded-[16px] border border-[#e1e3e5] bg-white px-5 py-3.5 flex items-center justify-between shadow-xs">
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

                  {/* Modern Toggle Switch with Checkmark & Spring Animation */}
                  <button
                    type="button"
                    onClick={() => setMarketingEmail((v) => !v)}
                    role="switch"
                    aria-checked={marketingEmail}
                    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full transition-colors duration-250 ease-out focus:outline-none ${
                      marketingEmail ? 'bg-[#005bd3]' : 'bg-neutral-300'
                    }`}
                  >
                    <span
                      className={`pointer-events-none flex items-center justify-center h-5 w-5 rounded-full bg-white shadow-sm ring-0 transition duration-250 ease-out mt-0.5 ${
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
                  className="rounded-lg border border-[#babfc3] bg-white px-4 py-2 text-[13px] font-medium text-black hover:bg-neutral-50 active:scale-95 transition-all shadow-xs cursor-pointer"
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
