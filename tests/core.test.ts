import { spawnSync } from 'node:child_process';
import { describe, expect, it } from 'vitest';
import { INITIAL_PRODUCTS } from '../src/data/initialProducts';
import { CATEGORIES } from '../src/data/storeConfig';
import { COLLECTION_KEYS, productHandle, productsIn, searchProducts, sortedSizes } from '../src/lib/catalog';
import { checkPromo, shippingCost } from '../src/lib/pricing';
import { safeNext } from '../src/lib/safeNext';
import { buildOrder, moveStock, normalizePhone, parseItems } from '../src/lib/server/core';
import { Product } from '../src/types/store';

const shoe: Product = {
  id: 'a-1', model: 'Elite', color: 'შავი', cat: 'football',
  price: 200, sale: 150, disc: 25, sizes: { '41': 3, '42': 1, '43': 0 }, img: '/img/a-1.jpg',
};
const byId = new Map([[shoe.id, shoe]]);
const body = { customer: { name: 'ტესტი', phone: '599 12 34 56' }, ship: 'pickup' };
const build = (items: unknown, extra = {}, now?: Date) => buildOrder({ ...body, ...extra }, parseItems(items), byId, undefined, now);

describe('orders', () => {
  it('takes the price from the catalog, never from the browser', () => {
    const o = build([{ id: 'a-1', size: '41', q: 2, sale: 1, price: 1 }], { total: 1 });
    expect(o).toMatchObject({ subtotal: 300, total: 300, discount: 100, status: 'new', stockHeld: true });
  });
  it('joins repeated lines before checking the stock', () => {
    expect(() => build([{ id: 'a-1', size: '42', q: 1 }, { id: 'a-1', size: '42', q: 1 }])).toThrow(/1 წყვილი/);
  });
  it.each([
    ['sold-out size', [{ id: 'a-1', size: '43', q: 1 }]],
    ['unknown size', [{ id: 'a-1', size: '99', q: 1 }]],
    ['built-in property name as size', [{ id: 'a-1', size: 'toString', q: 1 }]],
    ['unknown product', [{ id: 'zzz', size: '41', q: 1 }]],
    ['path in the id', [{ id: 'a/b', size: '41', q: 1 }]],
    ['negative quantity', [{ id: 'a-1', size: '41', q: -1 }]],
    ['fraction', [{ id: 'a-1', size: '41', q: 0.5 }]],
    ['empty cart', []],
    ['no cart', undefined],
  ])('refuses: %s', (_name, items) => {
    expect(() => build(items)).toThrow();
  });
  it('needs an address for delivery and adds its price', () => {
    const items = [{ id: 'a-1', size: '41', q: 1 }];
    expect(() => build(items, { ship: 'regions' })).toThrow();
    expect(build(items, { ship: 'regions', city: 'ბათუმი', address: 'ქუჩა 12' }).total).toBe(162);
  });
  it('never writes undefined, which Firestore refuses', () => {
    const o = build([{ id: 'a-1', size: '41', q: 1 }]);
    expect(Object.values(o)).not.toContain(undefined);
  });
  it('takes pairs from the stock and gives them back', () => {
    const lines = [{ id: 'a-1', size: '41', q: 2 }];
    expect(moveStock(lines, byId, -1).get('a-1')).toEqual({ '41': 1, '42': 1, '43': 0 });
    expect(moveStock(lines, byId, 1).get('a-1')).toEqual({ '41': 5, '42': 1, '43': 0 });
    expect(() => moveStock([{ id: 'a-1', size: '43', q: 1 }], byId, -1)).toThrow();
  });
});

describe('prices', () => {
  const during = Date.parse('2026-11-01T12:00:00+04:00');
  it('shipping is free from 200', () => {
    expect([shippingCost('tbilisi', 199.99), shippingCost('tbilisi', 200), shippingCost('pickup', 1)]).toEqual([7, 0, 0]);
  });
  it('promo codes work only in their dates and from their minimum', () => {
    expect(checkPromo('150gel', 500, during)).toEqual({ ok: true, code: '150GEL', amount: 150 });
    expect(checkPromo('150GEL', 499, during)).toMatchObject({ ok: false, reason: 'minimum' });
    expect(checkPromo('150GEL', 500, during + 30 * 86400000)).toMatchObject({ ok: false, reason: 'inactive' });
    expect(checkPromo('FREE', 500, during)).toMatchObject({ ok: false, reason: 'unknown' });
  });
});

describe('phone numbers', () => {
  it.each(['599123456', '+995 599 12 34 56', '00995599123456', '599-12-34-56'])('accepts %s', (p) => {
    expect(normalizePhone(p)).toBe('+995599123456');
  });
  it.each(['', '12345', '322123456', null, {}])('refuses %s', (p) => expect(normalizePhone(p)).toBeNull());
});

describe('catalog', () => {
  it('has unique ids and links, and sane prices', () => {
    expect(new Set(INITIAL_PRODUCTS.map((p) => p.id)).size).toBe(INITIAL_PRODUCTS.length);
    expect(new Set(INITIAL_PRODUCTS.map(productHandle)).size).toBe(INITIAL_PRODUCTS.length);
    for (const p of INITIAL_PRODUCTS) expect(p.sale > 0 && p.sale <= p.price && p.cat in CATEGORIES, p.id).toBe(true);
  });
  it('every category picture belongs to a product', () => {
    const ids = INITIAL_PRODUCTS.map((p) => p.id);
    for (const c of Object.values(CATEGORIES)) expect(ids).toContain(c.heroProductId);
  });
  it('no collection is empty', () => {
    for (const k of COLLECTION_KEYS) expect(productsIn(INITIAL_PRODUCTS, k).length, k).toBeGreaterThan(0);
  });
  it('sorts 40.5 between 40 and 41 and searches in both languages', () => {
    expect(sortedSizes({ sizes: { '41': 1, '40.5': 1, '40': 1 } }).map(([s]) => s)).toEqual(['40', '40.5', '41']);
    expect(searchProducts([shoe], 'elite black')).toHaveLength(1);
    expect(searchProducts([shoe], 'შავი')).toHaveLength(1);
  });
});

it('sign-in never sends people to another site', () => {
  expect(['/admin', '//evil.com', '/\\evil.com', 'https://evil.com', undefined].map(safeNext)).toEqual([
    '/admin', '/account', '/account', '/account', '/account',
  ]);
});

describe('hosting', () => {
  // Vercel cannot require() packages that are ESM only. jose 6 is one, so package.json keeps jose 5.
  it('firebase-admin loads without require(esm)', () => {
    const run = spawnSync(
      process.execPath,
      ['--no-experimental-require-module', '-e', "require('firebase-admin/auth'); require('firebase-admin/firestore')"],
      { encoding: 'utf8' }
    );
    expect(run.stderr).not.toContain('ERR_REQUIRE_ESM');
    expect(run.status).toBe(0);
  });
});
