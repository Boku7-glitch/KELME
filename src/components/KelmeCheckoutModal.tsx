'use client';

import React, { useState } from 'react';
import { useKelmeStore } from '../context/KelmeStoreContext';
import { UI_STRINGS } from '../data/kelmeOfficialData';

export default function KelmeCheckoutModal() {
  const {
    isCheckoutOpen,
    setIsCheckoutOpen,
    cart,
    cartSubtotal,
    clearCart,
    lang,
    formatMoney,
    selectedCountry,
  } = useKelmeStore();

  const [checkoutPlaced, setCheckoutPlaced] = useState(false);
  const [placedOrderId, setPlacedOrderId] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    city: '',
    address: '',
    paymentMethod: 'card' as 'card' | 'cash',
    notes: '',
  });

  if (!isCheckoutOpen) return null;

  const t = UI_STRINGS[lang];

  const handleClose = () => {
    setIsCheckoutOpen(false);
    if (checkoutPlaced) {
      setCheckoutPlaced(false);
      setPlacedOrderId('');
      setForm({
        fullName: '',
        phone: '',
        city: '',
        address: '',
        paymentMethod: 'card',
        notes: '',
      });
    }
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.phone.trim() || !form.address.trim()) {
      alert(lang === 'ka' ? 'გთხოვთ შეავსოთ სავალდებულო ველები!' : 'Please fill all required fields!');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      const orderId = `KELME-${selectedCountry.code}-${Math.floor(100000 + Math.random() * 900000)}`;
      setPlacedOrderId(orderId);
      setCheckoutPlaced(true);
      setIsSubmitting(false);
      clearCart();
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="kelme-overlay-fade fixed inset-0 bg-black/50"
        onClick={handleClose}
        aria-hidden="true"
      />

      {/* Modal Dialog */}
      <div className="kelme-mega-menu-enter relative z-10 w-full max-w-2xl bg-white max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-neutral-200">
        <div className="flex items-center justify-between border-b border-neutral-200 pb-4 mb-6">
          <div className="flex items-center gap-3">
            <span className="w-3 h-3 rounded-full bg-[#ed1c24]" />
            <h2 className="kelme-heading text-[20px] sm:text-[22px] text-black">
              {checkoutPlaced ? t.orderSuccessTitle : t.checkoutTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="text-black/50 hover:text-black transition-colors cursor-pointer text-xl p-1"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        {checkoutPlaced ? (
          <div className="flex flex-col items-center text-center py-8 gap-5">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-3xl font-bold">
              ✓
            </div>
            <p className="text-[16px] text-black/80 max-w-md">
              {t.orderSuccessText}
            </p>
            <div className="p-4 bg-neutral-100 rounded-lg border border-neutral-200 w-full max-w-md">
              <span className="text-xs uppercase text-black/50 block font-semibold mb-1">
                {t.orderIdLabel}
              </span>
              <span className="kelme-heading text-[22px] text-[#ed1c24] font-bold tracking-wider">
                {placedOrderId}
              </span>
            </div>
            <button
              type="button"
              onClick={handleClose}
              className="kelme-pill-btn mt-4 px-8 py-3 text-sm font-bold uppercase tracking-wider"
            >
              {t.backToShopBtn}
            </button>
          </div>
        ) : (
          <form onSubmit={handlePlaceOrder} className="flex flex-col gap-6">
            {/* Customer Details */}
            <div className="flex flex-col gap-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-black/70">
                {t.customerInfo}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-black mb-1">
                    {lang === 'ka' ? 'სახელი და გვარი *' : 'Full Name *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    placeholder={t.fullNamePlaceholder}
                    className="w-full px-3.5 py-2.5 border border-neutral-300 text-sm rounded-none focus:outline-none focus:border-black"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-black mb-1">
                    {lang === 'ka' ? 'ტელეფონის ნომერი *' : 'Phone Number *'}
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder={t.phonePlaceholder}
                    className="w-full px-3.5 py-2.5 border border-neutral-300 text-sm rounded-none focus:outline-none focus:border-black"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-black mb-1">
                    {lang === 'ka' ? 'ქალაქი / რეგიონი *' : 'City / Region *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    placeholder={t.cityPlaceholder}
                    className="w-full px-3.5 py-2.5 border border-neutral-300 text-sm rounded-none focus:outline-none focus:border-black"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-black mb-1">
                    {lang === 'ka' ? 'მისამართი *' : 'Street Address *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    placeholder={t.addressPlaceholder}
                    className="w-full px-3.5 py-2.5 border border-neutral-300 text-sm rounded-none focus:outline-none focus:border-black"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-black mb-1">
                  {lang === 'ka' ? 'შეკვეთის კომენტარი' : 'Order Notes'}
                </label>
                <textarea
                  rows={2}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder={t.orderNotesPlaceholder}
                  className="w-full px-3.5 py-2 border border-neutral-300 text-sm rounded-none focus:outline-none focus:border-black resize-none"
                />
              </div>
            </div>

            {/* Payment Method */}
            <div className="flex flex-col gap-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-black/70">
                {t.paymentMethodTitle}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label
                  className={`flex items-start gap-3 p-3.5 border cursor-pointer transition-all ${
                    form.paymentMethod === 'card'
                      ? 'border-black bg-neutral-50 shadow-sm'
                      : 'border-neutral-200 hover:border-neutral-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={form.paymentMethod === 'card'}
                    onChange={() => setForm({ ...form, paymentMethod: 'card' })}
                    className="mt-0.5"
                  />
                  <div>
                    <span className="text-sm font-bold text-black block">
                      {lang === 'ka' ? 'საბანკო ბარათი' : 'Card Payment'}
                    </span>
                    <span className="text-xs text-black/60">
                      {t.payCardOption}
                    </span>
                  </div>
                </label>

                <label
                  className={`flex items-start gap-3 p-3.5 border cursor-pointer transition-all ${
                    form.paymentMethod === 'cash'
                      ? 'border-black bg-neutral-50 shadow-sm'
                      : 'border-neutral-200 hover:border-neutral-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={form.paymentMethod === 'cash'}
                    onChange={() => setForm({ ...form, paymentMethod: 'cash' })}
                    className="mt-0.5"
                  />
                  <div>
                    <span className="text-sm font-bold text-black block">
                      {lang === 'ka' ? 'კურიერთან გადახდა' : 'Cash / Courier'}
                    </span>
                    <span className="text-xs text-black/60">
                      {t.payCashOption}
                    </span>
                  </div>
                </label>
              </div>
            </div>

            {/* Order Items Preview */}
            <div className="border-t border-neutral-200 pt-4 flex flex-col gap-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-black/70">{t.totalLabel}</span>
                <span className="kelme-heading text-[20px] text-[#ed1c24] font-bold">
                  {formatMoney(cartSubtotal)}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs text-emerald-600 font-semibold">
                <span>{lang === 'ka' ? 'მიწოდება:' : 'Shipping:'}</span>
                <span>{lang === 'ka' ? 'უფასო' : 'FREE'}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting || cart.length === 0}
              className="kelme-pill-btn w-full py-4 text-center justify-center font-bold text-sm tracking-wider uppercase disabled:opacity-50"
            >
              {isSubmitting
                ? lang === 'ka'
                  ? 'მუშავდება...'
                  : 'Processing...'
                : `${t.completeOrderBtn} (${formatMoney(cartSubtotal)})`}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
