'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Field, { formValues } from '../../components/Field';
import { ApiError, useAuth } from '../../context/AuthContext';
import { useKelmeStore } from '../../context/KelmeStoreContext';
import { ORDER_STATUS_EN, ORDER_STATUS_KA } from '../../data/storeConfig';
import { formatMoney } from '../../lib/catalog';
import { OrderStatus, UserProfile } from '../../types/store';

interface AccountData {
  profile: UserProfile;
  orders: { id: string; createdAt: string; status: OrderStatus; total: number; count: number }[];
}

export default function AccountPage() {
  const { lang, t } = useKelmeStore();
  const { ready, user, api, logout } = useAuth();
  const router = useRouter();
  const [data, setData] = useState<AccountData | null>(null);
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (ready && !user) router.replace('/account/login');
  }, [ready, user, router]);

  const uid = user?.uid;
  useEffect(() => {
    if (!uid) return;
    let active = true;
    api<AccountData>('/api/account')
      .then((d) => active && setData(d))
      .catch((e) => active && setError(e instanceof ApiError ? e.message : t.networkError));
    return () => {
      active = false;
    };
  }, [uid, api, t]);

  if (!user || (!data && !error)) return <p className="py-24 text-center">{t.loading}</p>;

  const save = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const v = formValues(e.currentTarget);
    setSaved(false);
    setError('');
    try {
      await api('/api/account', {
        method: 'PATCH',
        body: { name: v.name, phone: v.phone, addresses: v.address ? [v.address] : [], marketing: v.marketing === 'on' },
      });
      setSaved(true);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : t.networkError);
    }
  };

  const statusText = lang === 'ka' ? ORDER_STATUS_KA : ORDER_STATUS_EN;
  return (
    <div className="max-w-[1100px] mx-auto px-5 py-10 lg:py-14 flex flex-col gap-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="kelme-heading text-[26px]">{t.hello(user.name)}</h1>
          <p className="text-neutral-700 text-sm mt-1">{user.email}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          {user.isAdmin && (
            <Link href="/admin" className="border border-black bg-black text-white px-5 py-2.5 text-sm font-semibold hover:bg-neutral-800">
              {t.adminPanel}
            </Link>
          )}
          <button type="button" onClick={logout} className="border border-black px-5 py-2.5 text-sm font-semibold hover:bg-black hover:text-white cursor-pointer">
            {t.logout}
          </button>
        </div>
      </div>
      {error && <p role="alert" className="border border-[#b8121a] text-[#b8121a] p-4 text-sm">{error}</p>}

      {data && (
        <div className="grid lg:grid-cols-[1.4fr_1fr] gap-10 items-start">
          <section>
            <h2 className="kelme-heading text-[19px] mb-4">{t.orders}</h2>
            {data.orders.length ? (
              <ul className="flex flex-col gap-3">
                {data.orders.map((o) => (
                  <li key={o.id} className="border border-neutral-300 p-4 flex flex-wrap items-center justify-between gap-3 text-sm">
                    <span>
                      <strong className="block">{o.id}</strong>
                      <span className="text-neutral-700">
                        {new Date(o.createdAt).toLocaleDateString(lang === 'ka' ? 'ka-GE' : 'en-GB')} · {o.count} {t.items}
                      </span>
                    </span>
                    <span className="bg-neutral-100 px-3 py-1">{statusText[o.status]}</span>
                    <strong>{formatMoney(o.total)}</strong>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="border border-dashed border-neutral-400 p-8 text-center flex flex-col items-center gap-3">
                <p className="font-bold">{t.noOrders}</p>
                <p className="text-sm text-neutral-700">{t.noOrdersText}</p>
                <Link href="/collections/all" className="kelme-pill-btn mt-2">
                  {t.toShop}
                </Link>
              </div>
            )}
          </section>

          <section>
            <h2 className="kelme-heading text-[19px] mb-4">{t.profile}</h2>
            <form onSubmit={save} className="border border-neutral-300 p-5 flex flex-col gap-4">
              <Field label={t.fullName} name="name" maxLength={80} autoComplete="name" defaultValue={data.profile.name} />
              <Field label={t.phone} name="phone" type="tel" maxLength={30} autoComplete="tel" defaultValue={data.profile.phone} />
              <Field label={t.street} name="address" maxLength={200} autoComplete="street-address" defaultValue={data.profile.addresses[0]} />
              <label className="flex items-center gap-3 text-sm cursor-pointer">
                <input type="checkbox" name="marketing" defaultChecked={data.profile.marketing} className="w-5 h-5 accent-black" />
                {t.marketing}
              </label>
              <button type="submit" className="kelme-pill-btn">
                {t.save}
              </button>
              <p role="status" className="text-emerald-800 text-sm min-h-5">
                {saved && `✓ ${t.saved}`}
              </p>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}
