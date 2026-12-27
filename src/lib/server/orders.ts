import 'server-only';
import type { DocumentReference, Transaction } from 'firebase-admin/firestore';
import { Order, OrderStatus, Product } from '../../types/store';
import { buildOrder, moveStock, parseItems, releasesStock } from './core';
import { adminDb, COLLECTIONS } from './firebaseAdmin';
import { UserError } from './errors';

const orders = () => adminDb().collection(COLLECTIONS.orders);
const products = () => adminDb().collection(COLLECTIONS.products);

async function readProductsIn(tx: Transaction, ids: string[]): Promise<Map<string, Product>> {
  const refs: DocumentReference[] = [...new Set(ids)].map((id) => products().doc(id));
  const snaps = await tx.getAll(...refs);
  return new Map(snaps.filter((s) => s.exists).map((s) => [s.id, s.data() as Product]));
}

function writeStock(tx: Transaction, sizes: Map<string, Record<string, number>>) {
  for (const [id, s] of sizes) tx.update(products().doc(id), { sizes: s });
}

/**
 * Checks the stock, takes the pairs and saves the order as one step. If two people want the last
 * pair at the same moment, Firestore runs them one after the other and the second gets an error.
 */
export async function createOrder(body: Record<string, unknown>, uid?: string): Promise<Order> {
  const items = parseItems(body.items);
  return adminDb().runTransaction(async (tx) => {
    const byId = await readProductsIn(tx, items.map((i) => i.id));
    const order = buildOrder(body, items, byId, uid);
    writeStock(tx, moveStock(order.lines, byId, -1));
    tx.create(orders().doc(order.id), order);
    return order;
  });
}

/** Changes the status. Cancelling returns the pairs to the stock; un-cancelling takes them again. */
export async function setOrderStatus(id: string, status: OrderStatus, paymentRaw?: string): Promise<Order> {
  const ref = orders().doc(id);
  return adminDb().runTransaction(async (tx) => {
    const order = (await tx.get(ref)).data() as Order | undefined;
    if (!order) throw new UserError('შეკვეთა ვერ მოიძებნა', 404);
    const stockHeld = !releasesStock(status);
    if (stockHeld !== order.stockHeld) {
      const byId = await readProductsIn(tx, order.lines.map((l) => l.id));
      writeStock(tx, moveStock(order.lines, byId, stockHeld ? -1 : 1));
    }
    const patch = { status, stockHeld, updatedAt: new Date().toISOString() };
    tx.update(ref, { ...patch, ...(paymentRaw ? { 'payment.raw': paymentRaw } : {}) });
    return { ...order, ...patch };
  });
}

export async function getOrder(id: string): Promise<Order | null> {
  return ((await orders().doc(id).get()).data() as Order | undefined) ?? null;
}

export async function recentOrders(limit = 200): Promise<Order[]> {
  const snap = await orders().orderBy('createdAt', 'desc').limit(limit).get();
  return snap.docs.map((d) => d.data() as Order);
}

export async function ordersOf(uid: string): Promise<Order[]> {
  const snap = await orders().where('uid', '==', uid).get();
  return snap.docs.map((d) => d.data() as Order).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function attachPayment(id: string, payment: NonNullable<Order['payment']>) {
  await orders().doc(id).update({ payment });
}

export async function orderByPayment(providerId: string): Promise<Order | null> {
  const snap = await orders().where('payment.id', '==', providerId).limit(1).get();
  return (snap.docs[0]?.data() as Order | undefined) ?? null;
}
