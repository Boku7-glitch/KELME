import 'server-only';
import { Order } from '../../types/store';
import { notifyOrder } from './notify';
import { setOrderStatus } from './orders';
import { paymentStatus } from './payments';

/** Asks the bank what happened to a card order and saves the answer. */
export async function refreshPayment(order: Order): Promise<Order> {
  if (!order.payment || order.status !== 'awaiting_payment') return order;
  const s = await paymentStatus(order.payment.provider, order.payment.id);
  if (s.status === 'awaiting_payment') return order;
  const wrongAmount = s.status === 'paid' && Math.abs(s.amount - order.total) > 0.01;
  const updated = await setOrderStatus(order.id, wrongAmount ? 'check_amount' : s.status, s.raw);
  await notifyOrder(updated);
  return updated;
}
