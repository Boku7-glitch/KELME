import { UserError } from '../../../../lib/server/errors';
import { adminDb, COLLECTIONS } from '../../../../lib/server/firebaseAdmin';
import { readJson, requireAdmin, route, text } from '../../../../lib/server/http';
import { recentOrders, setOrderStatus } from '../../../../lib/server/orders';
import { productsChanged } from '../../../../lib/server/products';
import { ORDER_STATUSES, OrderStatus } from '../../../../types/store';

export const GET = route(async (req) => {
  await requireAdmin(req);
  const [orders, leads] = await Promise.all([
    recentOrders(),
    adminDb().collection(COLLECTIONS.leads).orderBy('createdAt', 'desc').limit(200).get(),
  ]);
  return Response.json({ orders, leads: leads.docs.map((d) => d.data()) });
});

export const PATCH = route(async (req) => {
  await requireAdmin(req);
  const body = await readJson(req);
  const id = text(body.orderId, 40);
  const status = body.status as OrderStatus;
  if (!/^[\w-]+$/.test(id) || !ORDER_STATUSES.includes(status)) {
    throw new UserError('აკლია შეკვეთის ID ან სტატუსი');
  }
  const order = await setOrderStatus(id, status);
  productsChanged();
  return Response.json({ order });
});
