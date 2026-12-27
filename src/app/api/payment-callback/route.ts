import { route } from '../../../lib/server/http';
import { orderByPayment } from '../../../lib/server/orders';
import { refreshPayment } from '../../../lib/server/refreshPayment';

// The bank calls this. Its message is only a hint: the real status is always asked from the bank.
export const POST = route(async (req) => {
  const raw = await req.text();
  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw);
  } catch {
    body = Object.fromEntries(new URLSearchParams(raw));
  }
  const inner = (body.body ?? {}) as Record<string, unknown>;
  const id =
    new URL(req.url).searchParams.get('p') === 'tbc'
      ? body.PaymentId || body.paymentId || body.payId
      : inner.order_id || body.order_id;
  if (typeof id !== 'string' || !id) return Response.json({ ok: false }, { status: 400 });
  const order = await orderByPayment(id);
  if (order) await refreshPayment(order);
  return Response.json({ ok: true });
});
