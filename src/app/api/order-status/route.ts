import { UserError } from '../../../lib/server/errors';
import { route } from '../../../lib/server/http';
import { getOrder } from '../../../lib/server/orders';
import { refreshPayment } from '../../../lib/server/refreshPayment';

export const GET = route(async (req) => {
  const id = (new URL(req.url).searchParams.get('id') || '').toUpperCase();
  if (!/^KG\d{6}-[0-9A-F]{6}$/.test(id)) throw new UserError('არასწორი შეკვეთის კოდი');
  let order = await getOrder(id);
  if (!order) throw new UserError('შეკვეთა ვერ მოიძებნა', 404);
  try {
    order = await refreshPayment(order);
  } catch (e) {
    console.error('status refresh:', e);
  }
  // No name, phone or address: anyone who has the code can call this.
  return Response.json({ id: order.id, status: order.status, total: order.total, createdAt: order.createdAt });
});
