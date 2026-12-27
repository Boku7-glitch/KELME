'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Minus, Package, Plus, RefreshCw, ShoppingBag, Users } from 'lucide-react';
import { ApiError, useAuth } from '../../context/AuthContext';
import { CATEGORIES, ORDER_STATUS_KA } from '../../data/storeConfig';
import { formatMoney, searchProducts, sortedSizes, totalStock } from '../../lib/catalog';
import { Order, ORDER_STATUSES, OrderStatus, Product, TeamLead } from '../../types/store';

const CARD = 'bg-white rounded-2xl border border-[#E6E6E3]';
const errorText = (e: unknown) => (e instanceof ApiError ? e.message : 'კავშირი ვერ დამყარდა. სცადე თავიდან.');

export default function AdminClient() {
  const { enabled, ready, user, logout } = useAuth();

  // This only decides what to draw. The real check is on the server, in every /api/admin route.
  if (user?.isAdmin) return <Panel email={user.email} logout={logout} />;
  return (
    <main className="min-h-dvh grid place-items-center bg-[#F4F4F1] p-5">
      <div className={`${CARD} p-8 max-w-md text-center flex flex-col items-center gap-4`}>
        <h1 className="font-bold text-xl">KELME ადმინ პანელი</h1>
        {!enabled ? (
          <p>Firebase ჯერ არ არის დაკავშირებული. ნაბიჯები წერია README.md-ში.</p>
        ) : !ready ? (
          <p>იტვირთება…</p>
        ) : user ? (
          <>
            <p>{user.email} არ არის ადმინისტრატორი.</p>
            <button type="button" onClick={logout} className="underline cursor-pointer">
              სხვა ანგარიშით შესვლა
            </button>
          </>
        ) : (
          <Link href="/account/login?next=/admin" className="kelme-pill-btn">
            შესვლა
          </Link>
        )}
        <Link href="/" className="text-sm underline">
          მაღაზიაში დაბრუნება
        </Link>
      </div>
    </main>
  );
}

function Panel({ email, logout }: { email: string; logout: () => Promise<void> }) {
  const { api } = useAuth();
  const [tab, setTab] = useState<'orders' | 'stock' | 'leads'>('orders');
  const [orders, setOrders] = useState<Order[]>([]);
  const [leads, setLeads] = useState<TeamLead[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  const load = useCallback(async () => {
    try {
      const [a, b] = await Promise.all([
        api<{ orders: Order[]; leads: TeamLead[] }>('/api/admin/orders'),
        api<{ products: Product[] }>('/api/admin/products'),
      ]);
      setOrders(a.orders);
      setLeads(a.leads);
      setProducts(b.products);
      setMessage('');
    } catch (e) {
      setMessage(errorText(e));
    } finally {
      setLoading(false);
    }
  }, [api]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the state is set after the request, not during the effect
    void load();
  }, [load]);

  const setStatus = async (orderId: string, status: OrderStatus) => {
    try {
      await api('/api/admin/orders', { method: 'PATCH', body: { orderId, status } });
      // Cancelling moves pairs back to the stock, so both lists are read again.
      await load();
      setMessage(`${orderId}: ${ORDER_STATUS_KA[status]}`);
    } catch (e) {
      setMessage(errorText(e));
    }
  };

  const patchProduct = async (body: Record<string, unknown>) => {
    try {
      const { product } = await api<{ product: Product }>('/api/admin/products', { method: 'PATCH', body });
      setProducts((list) => list.map((p) => (p.id === product.id ? product : p)));
      setMessage(`შენახულია: ${product.model} (${product.id})`);
    } catch (e) {
      setMessage(errorText(e));
    }
  };

  const upload = async () => {
    try {
      const { added } = await api<{ added: number }>('/api/admin/products', { method: 'POST', body: {} });
      await load();
      setMessage(`დაემატა ${added} პროდუქტი`);
    } catch (e) {
      setMessage(errorText(e));
    }
  };

  const pairs = products.reduce((n, p) => n + totalStock(p), 0);
  const tabs = [
    { key: 'orders', label: `შეკვეთები (${orders.length})`, Icon: ShoppingBag },
    { key: 'stock', label: `მარაგი (${products.length} მოდელი · ${pairs} წყვილი)`, Icon: Package },
    { key: 'leads', label: `გუნდური მოთხოვნები (${leads.length})`, Icon: Users },
  ] as const;

  return (
    <div className="min-h-dvh bg-[#F4F4F1] text-[#111214]">
      <header className="bg-[#111214] text-white sticky top-0 z-40">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-8 py-3 flex flex-wrap items-center justify-between gap-3 text-sm">
          <span className="font-black text-xl tracking-[0.14em]">KELME</span>
          <span className="flex items-center gap-4">
            <span className="text-white/70 max-sm:hidden">{email}</span>
            <Link href="/" className="underline">
              მაღაზია
            </Link>
            <button type="button" onClick={logout} className="underline cursor-pointer">
              გამოსვლა
            </button>
          </span>
        </div>
        <nav className="bg-[#1B1D20] flex overflow-x-auto px-2 sm:px-6">
          {tabs.map(({ key, label, Icon }) => (
            <button
              key={key}
              type="button"
              aria-pressed={tab === key}
              onClick={() => setTab(key)}
              className={`px-4 py-3 text-sm font-bold border-b-2 flex items-center gap-2 whitespace-nowrap cursor-pointer ${
                tab === key ? 'border-[#ff4a53] text-white' : 'border-transparent text-white/70 hover:text-white'
              }`}
            >
              <Icon aria-hidden="true" className="w-4 h-4" />
              {label}
            </button>
          ))}
        </nav>
      </header>

      <main className="max-w-[1380px] mx-auto px-4 sm:px-8 py-6 flex flex-col gap-4">
        <div className="flex items-center justify-between gap-4 min-h-10">
          <p role="status" className="text-sm font-semibold">
            {loading ? 'იტვირთება…' : message}
          </p>
          <button type="button" onClick={load} className={`${CARD} h-10 px-4 text-sm font-bold flex items-center gap-2 cursor-pointer shrink-0`}>
            <RefreshCw aria-hidden="true" className="w-4 h-4" /> განახლება
          </button>
        </div>
        {!loading && tab === 'orders' && <Orders orders={orders} setStatus={setStatus} />}
        {!loading && tab === 'stock' && <Stock products={products} patch={patchProduct} upload={upload} />}
        {!loading && tab === 'leads' && <Leads leads={leads} />}
      </main>
    </div>
  );
}

const Empty = ({ children }: { children: React.ReactNode }) => <p className={`${CARD} p-12 text-center text-sm`}>{children}</p>;
const when = (iso: string) => new Date(iso).toLocaleString('ka-GE');

function Orders({ orders, setStatus }: { orders: Order[]; setStatus: (id: string, s: OrderStatus) => void }) {
  if (!orders.length) return <Empty>შეკვეთები ჯერ არ არის</Empty>;
  return orders.map((o) => (
    <article key={o.id} className={`${CARD} p-5`}>
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E6E6E3]">
        <div>
          <h2 className="font-mono font-black">{o.id}</h2>
          <p className="text-sm text-neutral-700">
            {when(o.createdAt)} · <strong>{o.customer.name}</strong> ·{' '}
            <a href={`tel:${o.customer.phone}`} className="underline">
              {o.customer.phone}
            </a>
          </p>
        </div>
        <div className="flex items-center gap-4">
          <select
            value={o.status}
            onChange={(e) => setStatus(o.id, e.target.value as OrderStatus)}
            aria-label={`${o.id}: სტატუსი`}
            className="h-10 rounded-xl border border-neutral-300 px-3 text-sm font-bold"
          >
            {ORDER_STATUSES.map((s) => (
              <option key={s} value={s}>
                {ORDER_STATUS_KA[s]}
              </option>
            ))}
          </select>
          <strong className="text-lg">{formatMoney(o.total)}</strong>
        </div>
      </div>
      <div className="grid md:grid-cols-2 gap-4 pt-4 text-sm">
        <ul className="flex flex-col gap-1.5">
          {o.lines.map((l) => (
            <li key={`${l.id}-${l.size}`} className="flex justify-between bg-[#F4F4F1] px-3 py-2 rounded-lg">
              <span>
                <strong>{l.model}</strong> ({l.color}) · {l.id} · ზომა <strong>{l.size}</strong> × {l.q}
              </span>
              <span className="whitespace-nowrap">{formatMoney(l.total)}</span>
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-1">
          <p>
            <strong>მიღება:</strong> {o.ship === 'pickup' ? 'აღება მაღაზიიდან' : `${o.city}, ${o.address} (${formatMoney(o.shipping)})`}
          </p>
          <p>
            <strong>გადახდა:</strong> {o.pay === 'card' ? 'ონლაინ ბარათით' : 'მიღებისას'}
          </p>
          {o.promo && (
            <p>
              <strong>პრომო კოდი:</strong> {o.promo.code} (−{formatMoney(o.promo.amount)})
            </p>
          )}
          {o.customer.email && (
            <p>
              <strong>ელფოსტა:</strong> {o.customer.email}
            </p>
          )}
          {o.note && (
            <p>
              <strong>კომენტარი:</strong> {o.note}
            </p>
          )}
        </div>
      </div>
    </article>
  ));
}

function Stock({
  products,
  patch,
  upload,
}: {
  products: Product[];
  patch: (body: Record<string, unknown>) => Promise<void>;
  upload: () => Promise<void>;
}) {
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState('all');
  const shown = searchProducts(products, query).filter((p) => cat === 'all' || p.cat === cat);
  const step = 'w-8 h-8 rounded bg-white border border-neutral-200 grid place-items-center hover:border-black cursor-pointer disabled:opacity-30';

  if (!products.length) {
    return (
      <Empty>
        ბაზაში პროდუქტები ჯერ არ არის.
        <button type="button" onClick={upload} className="kelme-pill-btn mt-4 mx-auto flex!">
          საწყისი კატალოგის ატვირთვა
        </button>
      </Empty>
    );
  }
  return (
    <>
      <div className={`${CARD} p-4 flex flex-wrap gap-3`}>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="ძებნა"
          placeholder="კოდი, მოდელი ან ფერი…"
          className="flex-1 min-w-[200px] h-10 px-4 rounded-xl border border-neutral-300 text-sm"
        />
        <select value={cat} onChange={(e) => setCat(e.target.value)} aria-label="კატეგორია" className="h-10 rounded-xl border border-neutral-300 px-3 text-sm">
          <option value="all">ყველა კატეგორია</option>
          {Object.entries(CATEGORIES).map(([k, c]) => (
            <option key={k} value={k}>
              {c.ka}
            </option>
          ))}
        </select>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        {shown.map((p) => (
          <article key={p.id} className={`${CARD} p-4 flex flex-col gap-3`}>
            <div className="flex items-center gap-4">
              <Image src={p.img} alt="" width={64} height={64} className="w-16 h-16 object-contain" />
              <div className="flex-1 min-w-0">
                <h2 className="font-black">{p.model}</h2>
                <p className="text-sm text-neutral-700">
                  {p.color} · {p.id}
                </p>
              </div>
              <span className="text-sm font-bold">{totalStock(p)} წყვილი</span>
            </div>
            <form
              key={`${p.price}-${p.sale}`}
              onSubmit={(e) => {
                e.preventDefault();
                const f = new FormData(e.currentTarget);
                void patch({ id: p.id, price: Number(f.get('price')), sale: Number(f.get('sale')) });
              }}
              className="flex flex-wrap items-end gap-3 text-xs"
            >
              {(
                [
                  ['price', 'ფასი ₾', p.price],
                  ['sale', 'გასაყიდი ფასი ₾', p.sale],
                ] as const
              ).map(([name, label, value]) => (
                <label key={name} className="flex flex-col gap-1">
                  {label}
                  <input name={name} type="number" min="0.01" step="0.01" required defaultValue={value} className="w-28 h-9 px-2 border border-neutral-300 rounded-lg text-sm" />
                </label>
              ))}
              <button type="submit" className="h-9 px-4 rounded-lg bg-black text-white font-bold cursor-pointer">
                შენახვა
              </button>
            </form>
            <ul className="flex flex-wrap gap-2 pt-3 border-t border-[#E6E6E3]">
              {sortedSizes(p).map(([size, qty]) => (
                <li key={size} className="flex items-center gap-1.5 bg-[#F4F4F1] rounded-lg p-1 pl-2 text-sm">
                  <strong>{size}:</strong>
                  <button type="button" disabled={qty === 0} aria-label={`${p.model} ${size}: −1`} onClick={() => patch({ id: p.id, size, delta: -1 })} className={step}>
                    <Minus aria-hidden="true" className="w-3 h-3" />
                  </button>
                  <span className="min-w-5 text-center font-bold">{qty}</span>
                  <button type="button" aria-label={`${p.model} ${size}: +1`} onClick={() => patch({ id: p.id, size, delta: 1 })} className={step}>
                    <Plus aria-hidden="true" className="w-3 h-3" />
                  </button>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </>
  );
}

function Leads({ leads }: { leads: TeamLead[] }) {
  if (!leads.length) return <Empty>მოთხოვნები ჯერ არ არის</Empty>;
  return leads.map((l) => (
    <article key={l.id} className={`${CARD} p-5 text-sm flex flex-col gap-2`}>
      <div className="flex justify-between gap-4">
        <h2 className="font-black text-base">{l.org}</h2>
        <span className="text-neutral-700">{when(l.createdAt)}</span>
      </div>
      <p>
        {l.name} ·{' '}
        <a href={`tel:${l.phone}`} className="underline">
          {l.phone}
        </a>{' '}
        · რაოდენობა: {l.qty || '—'}
      </p>
      {l.note && <p className="bg-[#F4F4F1] p-3 rounded-xl whitespace-pre-wrap">{l.note}</p>}
    </article>
  ));
}
