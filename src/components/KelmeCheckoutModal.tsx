'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ApiError, useAuth } from '../context/AuthContext';
import { useKelmeStore } from '../context/KelmeStoreContext';
import { SHOP_CONFIG } from '../data/storeConfig';
import { formatMoney, productTitle } from '../lib/catalog';
import { checkPromo, isPromoActive, round2, shippingCost } from '../lib/pricing';
import { ShippingMethod, UserProfile } from '../types/store';
import Dialog, { CloseButton } from './Dialog';
import Field, { formValues, TextArea } from './Field';

export default function KelmeCheckoutModal() {
  const { t, setPanel } = useKelmeStore();
  const { user, ready, api } = useAuth();
  const [profile, setProfile] = useState<Partial<UserProfile> | null>(null);
  const [orderId, setOrderId] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  // Not while the order is on its way: the customer would never see its number.
  const close = () => {
    if (!sending) setPanel(null);
  };

  // Signed-in customers get their saved name, phone and address filled in.
  useEffect(() => {
    if (!user) return;
    let active = true;
    api<{ profile: UserProfile }>('/api/account')
      .then((r) => active && setProfile(r.profile))
      .catch(() => active && setProfile({ name: user.name }));
    return () => {
      active = false;
    };
  }, [user, api]);

  const waiting = !ready || (user !== null && profile === null);

  return (
    <Dialog label={t.checkout} onClose={close} className="max-w-2xl">
      <div className="p-5 sm:p-8">
        <div className="flex items-center justify-between mb-5">
          <h2 className="kelme-heading text-[22px]">{orderId ? t.orderOk : t.checkout}</h2>
          <CloseButton label={t.close} onClick={close} />
        </div>
        {orderId ? (
          <div role="status" className="flex flex-col items-center text-center gap-4 py-6">
            <span aria-hidden="true" className="w-16 h-16 rounded-full bg-emerald-700 text-white text-3xl grid place-items-center">
              ✓
            </span>
            <p>{t.orderOkText}</p>
            <p>
              {t.orderNumber}: <strong className="text-lg">{orderId}</strong>
            </p>
            <button type="button" onClick={close} className="kelme-pill-btn">
              {t.continueShopping}
            </button>
          </div>
        ) : waiting ? (
          <p className="py-10 text-center">{t.loading}</p>
        ) : (
          <CheckoutForm profile={profile ?? {}} email={user?.email ?? ''} sending={sending} setSending={setSending} onDone={setOrderId} />
        )}
      </div>
    </Dialog>
  );
}

function CheckoutForm({
  profile,
  email,
  sending,
  setSending,
  onDone,
}: {
  profile: Partial<UserProfile>;
  email: string;
  sending: boolean;
  setSending: (sending: boolean) => void;
  onDone: (orderId: string) => void;
}) {
  const { lang, t, cart, cartSubtotal, clearCart } = useKelmeStore();
  const { api } = useAuth();
  const router = useRouter();
  const [ship, setShip] = useState<ShippingMethod>('pickup');
  const [code, setCode] = useState('');
  const [applied, setApplied] = useState('');
  const [error, setError] = useState('');

  const promo = applied ? checkPromo(applied, cartSubtotal) : null;
  const promoAmount = promo?.ok ? promo.amount : 0;
  const shipping = shippingCost(ship, cartSubtotal);
  const total = round2(cartSubtotal - promoAmount + shipping);
  const promoError =
    promo && !promo.ok
      ? promo.reason === 'minimum'
        ? t.promoMinimum(promo.minSubtotal)
        : promo.reason === 'inactive'
          ? t.promoInactive
          : t.promoUnknown
      : '';

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const v = formValues(e.currentTarget);
    setSending(true);
    setError('');
    try {
      const r = await api<{ orderId: string }>('/api/order', {
        body: {
          items: cart.map(({ id, size, q }) => ({ id, size, q })),
          customer: { name: v.name, phone: v.phone, email: v.email },
          ship,
          city: v.city,
          address: v.address,
          note: v.note,
          promo: promo?.ok ? promo.code : '',
          pay: 'store',
        },
      });
      clearCart();
      onDone(r.orderId);
      router.refresh();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : t.networkError);
      // Somebody may have bought the last pair: show the real stock.
      router.refresh();
    } finally {
      setSending(false);
    }
  };

  const shippingLabel = (m: ShippingMethod) => {
    const cost = shippingCost(m, cartSubtotal);
    return cost ? formatMoney(cost) : t.free;
  };

  return (
    <form onSubmit={submit} className="relative flex flex-col gap-6">
      <fieldset className="grid sm:grid-cols-2 gap-4">
        <legend className="kelme-heading text-[15px] mb-3">{t.contact}</legend>
        <Field label={t.fullName} name="name" required minLength={2} maxLength={80} autoComplete="name" defaultValue={profile.name} />
        <Field
          label={t.phone}
          name="phone"
          type="tel"
          inputMode="tel"
          required
          autoComplete="tel"
          placeholder={t.phoneHint}
          defaultValue={profile.phone}
        />
        <div className="sm:col-span-2">
          <Field label={t.emailOptional} name="email" type="email" maxLength={120} autoComplete="email" defaultValue={email} />
        </div>
      </fieldset>

      <fieldset className="flex flex-col gap-2.5">
        <legend className="kelme-heading text-[15px] mb-3">{t.receive}</legend>
        {(
          [
            ['pickup', t.pickup],
            ['tbilisi', t.shipTbilisi],
            ['regions', t.shipRegions],
          ] as const
        ).map(([method, label]) => (
          <label
            key={method}
            className={`flex items-center gap-3 border p-3.5 text-sm cursor-pointer ${ship === method ? 'border-black ring-1 ring-black' : 'border-neutral-300'}`}
          >
            <input type="radio" name="ship" checked={ship === method} onChange={() => setShip(method)} className="accent-black w-4 h-4" />
            <span className="flex-1">
              {label}
              {method === 'pickup' && <span className="block text-xs text-neutral-600 mt-0.5">{SHOP_CONFIG.address[lang]}</span>}
            </span>
            <span className="font-semibold">{shippingLabel(method)}</span>
          </label>
        ))}
        {ship !== 'pickup' && (
          <div className="grid gap-4 pt-2">
            {ship === 'regions' && <Field label={t.city} name="city" required maxLength={60} autoComplete="address-level2" />}
            <Field
              label={t.street}
              name="address"
              required
              minLength={4}
              maxLength={200}
              autoComplete="street-address"
              defaultValue={profile.addresses?.[0]}
            />
          </div>
        )}
      </fieldset>

      <TextArea label={t.notes} name="note" maxLength={500} rows={2} />

      {/* Shown only while a promotion is running. */}
      {isPromoActive() && (
        <div>
          <div className="flex items-end gap-3">
            <div className="flex-1">
              <Field label={t.promo} value={code} onChange={(e) => setCode(e.target.value)} maxLength={20} autoComplete="off" />
            </div>
            <button
              type="button"
              onClick={() => setApplied(code.trim())}
              className="h-[42px] px-5 border border-black text-sm font-semibold hover:bg-black hover:text-white cursor-pointer"
            >
              {t.apply}
            </button>
          </div>
          <p role="status" className="text-[13px] mt-1.5 text-[#b8121a]">
            {promoError}
          </p>
        </div>
      )}

      <div className="bg-neutral-50 border border-neutral-200 p-4 text-sm flex flex-col gap-2">
        {cart.map((r) => (
          <p key={`${r.id}-${r.size}`} className="flex justify-between gap-4">
            <span>
              {productTitle(r.product, lang)}, {r.size} × {r.q}
            </span>
            <span className="whitespace-nowrap">{formatMoney(round2(r.product.sale * r.q))}</span>
          </p>
        ))}
        {promoAmount > 0 && (
          <p className="flex justify-between text-emerald-700">
            <span>{t.discount}</span>
            <span>−{formatMoney(promoAmount)}</span>
          </p>
        )}
        <p className="flex justify-between">
          <span>{t.delivery}</span>
          <span>{shipping ? formatMoney(shipping) : t.free}</span>
        </p>
        <p className="flex justify-between font-bold text-base border-t border-neutral-300 pt-2">
          <span>{t.total}</span>
          <span>{formatMoney(total)}</span>
        </p>
        <p className="text-neutral-700">{t.payOnReceive}</p>
      </div>

      {error && (
        <p role="alert" className="border border-[#b8121a] text-[#b8121a] p-3 text-sm">
          {error}
        </p>
      )}
      <button type="submit" disabled={sending || cart.length === 0} className="kelme-pill-btn w-full">
        {sending ? t.sending : t.placeOrder}
      </button>
    </form>
  );
}
