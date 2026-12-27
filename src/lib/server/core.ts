import { randomBytes } from 'node:crypto';
import { Order, OrderLine, OrderStatus, PaymentMethod, Product, ShippingMethod } from '../../types/store';
import { checkPromo, round2, shippingCost } from '../pricing';
import { UserError } from './errors';

// Pure order logic: no database here, so it is easy to test (tests/core.test.ts).

/** Trimmed text, cut to `max` characters. Anything that is not text or a number becomes ''. */
export const text = (v: unknown, max: number): string =>
  typeof v === 'string' || typeof v === 'number' ? String(v).trim().slice(0, max) : '';

const obj = (v: unknown): Record<string, unknown> =>
  v && typeof v === 'object' ? (v as Record<string, unknown>) : {};

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

export function normalizePhone(p: unknown): string | null {
  const d = text(p, 40)
    .replace(/[^\d+]/g, '')
    .replace(/^(\+|00)?995/, '');
  return /^5\d{8}$/.test(d) ? '+995' + d : null;
}

export function newOrderId(now = new Date()): string {
  const ymd = now.toISOString().slice(2, 10).replace(/-/g, '');
  return 'KG' + ymd + '-' + randomBytes(3).toString('hex').toUpperCase();
}

export interface CartLine {
  id: string;
  size: string;
  q: number;
}

/** Checks the cart sent by the browser and joins repeated lines. Prices are never taken from it. */
export function parseItems(raw: unknown): CartLine[] {
  if (!Array.isArray(raw) || !raw.length) throw new UserError('კალათა ცარიელია');
  if (raw.length > 30) throw new UserError('ძალიან ბევრი პროდუქტი ერთ შეკვეთაში');
  const merged = new Map<string, CartLine>();
  for (const item of raw) {
    const it = obj(item);
    const id = text(it.id, 40);
    const size = text(it.size, 8);
    const q = Number(it.q);
    if (!/^[\w-]+$/.test(id)) throw new UserError('პროდუქტი აღარ არის მარაგში — განაახლე გვერდი');
    if (!Number.isInteger(q) || q < 1 || q > 20) throw new UserError('არასწორი რაოდენობა');
    const key = `${id}|${size}`;
    const seen = merged.get(key);
    if (seen) seen.q += q;
    else merged.set(key, { id, size, q });
  }
  return [...merged.values()];
}

export function buildOrder(
  body: Record<string, unknown>,
  items: CartLine[],
  byId: Map<string, Product>,
  uid?: string,
  now = new Date()
): Order {
  const customer = obj(body.customer);
  const name = text(customer.name, 80);
  const phone = normalizePhone(customer.phone);
  const email = text(customer.email, 120);
  if (name.length < 2) throw new UserError('შეიყვანე სახელი და გვარი');
  if (!phone) throw new UserError('შეიყვანე სწორი მობილურის ნომერი (5XX XX XX XX)');
  if (email && !isEmail(email)) throw new UserError('ელფოსტის ფორმატი არასწორია');

  const lines: OrderLine[] = items.map(({ id, size, q }) => {
    const p = byId.get(id);
    if (!p) throw new UserError('პროდუქტი აღარ არის მარაგში — განაახლე გვერდი');
    if (!Object.hasOwn(p.sizes, size)) throw new UserError(`${p.model}: ზომა ${size} არ არსებობს`);
    const left = p.sizes[size];
    if (q > left) {
      throw new UserError(
        left > 0
          ? `${p.model} (${size}): მარაგში მხოლოდ ${left} წყვილია`
          : `${p.model} (${size}) უკვე გაიყიდა — აირჩიე სხვა ზომა`,
        409
      );
    }
    return {
      id, size, q,
      model: p.model, color: p.color, price: p.price, sale: p.sale,
      total: round2(p.sale * q), img: p.img,
    };
  });

  const ship = body.ship as ShippingMethod;
  if (!['pickup', 'tbilisi', 'regions'].includes(ship)) throw new UserError('აირჩიე მიღების გზა');
  const city = ship === 'tbilisi' ? 'თბილისი' : text(body.city, 60);
  const address = text(body.address, 200);
  if (ship !== 'pickup' && (!city || address.length < 4)) {
    throw new UserError('შეიყვანე ქალაქი და მიწოდების ზუსტი მისამართი');
  }

  const subtotal = round2(lines.reduce((a, l) => a + l.total, 0));
  const fullPrice = round2(lines.reduce((a, l) => a + l.price * l.q, 0));

  const code = text(body.promo, 20);
  const promo = code ? checkPromo(code, subtotal, now.getTime()) : null;
  if (promo && !promo.ok) {
    throw new UserError(
      promo.reason === 'minimum'
        ? `ეს პრომო კოდი მოქმედებს ${promo.minSubtotal} ₾-დან`
        : promo.reason === 'inactive'
          ? 'ამ პრომო კოდის ვადა გასულია'
          : 'პრომო კოდი არასწორია'
    );
  }

  const shipping = shippingCost(ship, subtotal);
  const pay: PaymentMethod = body.pay === 'card' ? 'card' : 'store';
  return {
    id: newOrderId(now),
    createdAt: now.toISOString(),
    status: pay === 'card' ? 'awaiting_payment' : 'new',
    ...(uid ? { uid } : {}),
    customer: { name, phone, ...(email ? { email } : {}) },
    ship,
    ...(ship !== 'pickup' ? { city, address } : {}),
    pay,
    note: text(body.note, 500),
    lines,
    subtotal,
    discount: round2(fullPrice - subtotal),
    ...(promo ? { promo: { code: promo.code, amount: promo.amount } } : {}),
    shipping,
    total: round2(subtotal - (promo ? promo.amount : 0) + shipping),
    stockHeld: true,
  };
}

/** Orders in these statuses give their pairs back to the stock. */
export const releasesStock = (s: OrderStatus) => ['cancelled', 'failed', 'expired'].includes(s);

/** New `sizes` for each product after taking (-1) or returning (+1) an order's pairs. */
export function moveStock(
  lines: Pick<OrderLine, 'id' | 'size' | 'q'>[],
  byId: Map<string, Product>,
  sign: 1 | -1
): Map<string, Record<string, number>> {
  const next = new Map<string, Record<string, number>>();
  for (const l of lines) {
    const p = byId.get(l.id);
    if (!p) {
      // The product was deleted: nothing to return the pairs to, but selling them again is an error.
      if (sign === 1) continue;
      throw new UserError(`${l.id}: პროდუქტი აღარ არსებობს`, 409);
    }
    const sizes = next.get(l.id) ?? { ...p.sizes };
    const left = (sizes[l.size] ?? 0) + sign * l.q;
    if (left < 0) throw new UserError(`${p.model} (${l.size}): მარაგი აღარ არის საკმარისი`, 409);
    sizes[l.size] = left;
    next.set(l.id, sizes);
  }
  return next;
}
