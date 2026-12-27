// Runs the real API code against the Firebase emulator: npm run test:db
import { beforeEach, describe, expect, it } from 'vitest';
import * as account from '../../src/app/api/account/route';
import * as adminOrders from '../../src/app/api/admin/orders/route';
import * as adminProducts from '../../src/app/api/admin/products/route';
import * as leads from '../../src/app/api/leads/route';
import * as newsletter from '../../src/app/api/newsletter/route';
import * as orderRoute from '../../src/app/api/order/route';
import * as orderStatus from '../../src/app/api/order-status/route';
import { adminAuth, adminDb } from '../../src/lib/server/firebaseAdmin';
import { Product } from '../../src/types/store';

const PROJECT = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID!;
const shoe: Product = {
  id: 'a-1', model: 'Elite', color: 'შავი', cat: 'football',
  price: 200, sale: 150, disc: 25, sizes: { '41': 5, '42': 1 }, img: '/img/a-1.jpg',
};

// Each call looks like a new visitor unless an address is given, so the hourly limit does not interfere.
let visitor = 0;
const call = (path: string, method: string, body?: unknown, token?: string, ip = `10.0.0.${++visitor}`) =>
  new Request(`http://localhost${path}`, {
    method,
    headers: { 'x-forwarded-for': ip, ...(token ? { authorization: `Bearer ${token}` } : {}) },
    body: body === undefined ? undefined : JSON.stringify(body),
  });

const order = (size = '41', q = 1, extra = {}) => ({
  items: [{ id: 'a-1', size, q }],
  customer: { name: 'ტესტი', phone: '599123456' },
  ship: 'pickup',
  pay: 'store',
  ...extra,
});
const post = (body: unknown, token?: string, ip?: string) => orderRoute.POST(call('/api/order', 'POST', body, token, ip));
const sizes = async () => (await adminDb().doc('kelme_products/a-1').get()).get('sizes');
const setStatus = (orderId: string, status: string, token: string) =>
  adminOrders.PATCH(call('/', 'PATCH', { orderId, status }, token));

async function signUp(email: string, claims?: object): Promise<string> {
  const host = `http://${process.env.FIREBASE_AUTH_EMULATOR_HOST}/identitytoolkit.googleapis.com/v1/accounts`;
  const password = 'emulator-only-password';
  const { uid } = await adminAuth().createUser({ email, password });
  if (claims) await adminAuth().setCustomUserClaims(uid, claims);
  const res = await fetch(`${host}:signInWithPassword?key=demo`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password, returnSecureToken: true }),
  });
  return (await res.json()).idToken;
}

beforeEach(async () => {
  if (!PROJECT.startsWith('demo-') || !process.env.FIRESTORE_EMULATOR_HOST) throw new Error('emulator only');
  await Promise.all([
    fetch(`http://${process.env.FIRESTORE_EMULATOR_HOST}/emulator/v1/projects/${PROJECT}/databases/(default)/documents`, { method: 'DELETE' }),
    fetch(`http://${process.env.FIREBASE_AUTH_EMULATOR_HOST}/emulator/v1/projects/${PROJECT}/accounts`, { method: 'DELETE' }),
  ]);
  await adminDb().doc('kelme_products/a-1').set(shoe);
});

describe('orders', () => {
  it('saves the order and takes the pairs', async () => {
    const res = await post(order('41', 2));
    expect(res.status).toBe(200);
    const { orderId, total } = await res.json();
    expect(total).toBe(300);
    expect((await adminDb().doc(`kelme_orders/${orderId}`).get()).get('customer.phone')).toBe('+995599123456');
    expect(await sizes()).toEqual({ '41': 3, '42': 1 });
  });

  it('sells the last pair only once when many people order together', async () => {
    const results = await Promise.all(Array.from({ length: 6 }, () => post(order('42'))));
    expect(results.map((r) => r.status).sort()).toEqual([200, 409, 409, 409, 409, 409]);
    expect((await sizes())['42']).toBe(0);
  });

  it('cancelling returns the pairs once, and un-cancelling takes them again', async () => {
    const admin = await signUp('admin@example.com', { kelmeAdmin: true });
    const { orderId } = await (await post(order('42'))).json();
    await setStatus(orderId, 'cancelled', admin);
    await setStatus(orderId, 'cancelled', admin);
    expect((await sizes())['42']).toBe(1);
    await setStatus(orderId, 'new', admin);
    expect((await sizes())['42']).toBe(0);
  });

  it('does not un-cancel when the pair was sold to somebody else', async () => {
    const admin = await signUp('admin@example.com', { kelmeAdmin: true });
    const { orderId } = await (await post(order('42'))).json();
    await setStatus(orderId, 'cancelled', admin);
    await post(order('42'));
    expect((await setStatus(orderId, 'new', admin)).status).toBe(409);
    expect((await sizes())['42']).toBe(0);
  });

  it('refuses card payment while no bank is connected, and keeps the stock', async () => {
    expect((await post(order('41', 1, { pay: 'card' }))).status).toBe(400);
    expect(await sizes()).toEqual(shoe.sizes);
  });

  it('saves the order even if the browser autofills a field we do not know', async () => {
    const { orderId } = await (await post(order('41', 1, { website: 'https://example.com' }))).json();
    expect(orderId).toBeTruthy();
    expect((await sizes())['41']).toBe(shoe.sizes['41'] - 1);
  });

  it('stops one visitor from sending too many', async () => {
    const codes = [];
    for (let i = 0; i < 21; i++) codes.push((await post(order('99'), undefined, '1.2.3.4')).status);
    expect(codes[19]).toBe(400);
    expect(codes[20]).toBe(429);
  });

  it('the public status page shows no personal data', async () => {
    const { orderId } = await (await post(order())).json();
    const text = await (await orderStatus.GET(call(`/api/order-status?id=${orderId}`, 'GET'))).text();
    expect(text).toContain(orderId);
    expect(text).not.toContain('599123456');
    expect(text).not.toContain('ტესტი');
  });
});

describe('who can do what', () => {
  it('an admin who was removed loses access at once', async () => {
    const admin = await signUp('admin@example.com', { kelmeAdmin: true });
    expect((await adminOrders.GET(call('/', 'GET', undefined, admin))).status).toBe(200);
    // Firebase compares whole seconds.
    await new Promise((r) => setTimeout(r, 1100));
    await adminAuth().revokeRefreshTokens((await adminAuth().getUserByEmail('admin@example.com')).uid);
    expect((await adminOrders.GET(call('/', 'GET', undefined, admin))).status).toBe(401);
  });

  it('admin routes refuse visitors, customers and fake tokens', async () => {
    const customer = await signUp('customer@example.com');
    const routes = [adminOrders.GET, adminOrders.PATCH, adminProducts.GET, adminProducts.POST, adminProducts.PATCH];
    for (const r of routes) {
      const method = r === adminOrders.GET || r === adminProducts.GET ? 'GET' : 'PATCH';
      const body = method === 'GET' ? undefined : { orderId: 'x', status: 'paid', id: 'a-1', price: 1, sale: 1 };
      expect((await r(call('/', method, body))).status).toBe(401);
      expect((await r(call('/', method, body, 'fake.token.here'))).status).toBe(401);
      expect((await r(call('/', method, body, customer))).status).toBe(403);
    }
    expect((await adminDb().doc('kelme_products/a-1').get()).get('price')).toBe(200);
  });

  it('customers see only their own orders', async () => {
    const [a, b] = [await signUp('a@example.com'), await signUp('b@example.com')];
    const { orderId } = await (await post(order(), a)).json();
    await post(order());
    const mine = await (await account.GET(call('/api/account', 'GET', undefined, a))).json();
    expect(mine.orders.map((o: { id: string }) => o.id)).toEqual([orderId]);
    expect((await (await account.GET(call('/api/account', 'GET', undefined, b))).json()).orders).toEqual([]);
    expect((await account.GET(call('/api/account', 'GET'))).status).toBe(401);
  });

  it('saves the profile but nothing extra that was sent with it', async () => {
    const a = await signUp('a@example.com');
    await account.PATCH(call('/', 'PATCH', { name: 'ნიკა', addresses: ['ქუჩა 1'], kelmeAdmin: true }, a));
    const { profile } = await (await account.GET(call('/', 'GET', undefined, a))).json();
    expect(profile).toEqual({ name: 'ნიკა', phone: '', addresses: ['ქუჩა 1'], marketing: false });
  });

  it('browsers cannot read or write the database directly', async () => {
    const customer = await signUp('customer@example.com');
    const url = `http://${process.env.FIRESTORE_EMULATOR_HOST}/v1/projects/${PROJECT}/databases/(default)/documents/kelme_products/a-1`;
    for (const headers of [{}, { authorization: `Bearer ${customer}` }] as Record<string, string>[]) {
      expect((await fetch(url, { headers })).status).toBe(403);
      expect((await fetch(url, { method: 'PATCH', headers, body: JSON.stringify({ fields: {} }) })).status).toBe(403);
    }
  });
});

describe('admin and forms', () => {
  it('uploads the catalog without touching existing products', async () => {
    const admin = await signUp('admin@example.com', { kelmeAdmin: true });
    await adminDb().doc('kelme_products/55147-3').set({ ...shoe, id: '55147-3' });
    const { added } = await (await adminProducts.POST(call('/', 'POST', {}, admin))).json();
    expect(added).toBe(36);
    expect((await adminDb().doc('kelme_products/55147-3').get()).get('model')).toBe('Elite');
  });

  it('changes stock and prices, keeps sold-out sizes, refuses bad prices', async () => {
    const admin = await signUp('admin@example.com', { kelmeAdmin: true });
    const patch = (body: object) => adminProducts.PATCH(call('/', 'PATCH', { id: 'a-1', ...body }, admin));
    await patch({ size: '42', delta: -1 });
    expect(await sizes()).toEqual({ '41': 5, '42': 0 });
    expect((await (await patch({ price: 100, sale: 80 })).json()).product).toMatchObject({ price: 100, sale: 80, disc: 20 });
    for (const bad of [{ price: 10, sale: 20 }, { price: 'abc', sale: 1 }, { price: -5, sale: -5 }]) {
      expect((await patch(bad)).status).toBe(400);
    }
  });

  it('saves team requests, and each newsletter address once', async () => {
    const lead = { org: 'კლუბი', name: 'ნინო', phone: '599123456' };
    expect((await leads.POST(call('/', 'POST', lead))).status).toBe(200);
    expect((await leads.POST(call('/', 'POST', { org: 'x' }))).status).toBe(400);
    for (const email of ['A@example.com', 'a@example.com ']) {
      expect((await newsletter.POST(call('/', 'POST', { email }))).status).toBe(200);
    }
    expect((await newsletter.POST(call('/', 'POST', { email: 'nope' }))).status).toBe(400);
    expect((await adminDb().collection('kelme_subscribers').get()).size).toBe(1);
    expect((await adminDb().collection('kelme_team_leads').get()).size).toBe(1);
  });
});
