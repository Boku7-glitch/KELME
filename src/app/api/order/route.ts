import { UserError } from '../../../lib/server/errors';
import { getCaller, limitPerHour, readJson, route } from '../../../lib/server/http';
import { notifyOrder } from '../../../lib/server/notify';
import { attachPayment, createOrder, setOrderStatus } from '../../../lib/server/orders';
import { createPayment, getPaymentProvider } from '../../../lib/server/payments';
import { productsChanged } from '../../../lib/server/products';
import { siteUrl } from '../../../lib/site';

export const POST = route(async (req) => {
  const body = await readJson(req);
  if (body.pay === 'card' && !getPaymentProvider()) {
    throw new UserError('ონლაინ გადახდა ჯერ არ არის ჩართული — აირჩიე გადახდა მიღებისას');
  }
  await limitPerHour(req, 'order', 20);

  const order = await createOrder(body, (await getCaller(req))?.uid);
  productsChanged();

  let redirect: string | undefined;
  if (order.pay === 'card') {
    try {
      const p = await createPayment(order, process.env, siteUrl());
      await attachPayment(order.id, { provider: p.provider, id: p.providerId });
      redirect = p.redirect;
    } catch (e) {
      console.error('payment create failed:', e);
      await setOrderStatus(order.id, 'failed');
      throw new UserError('ბანკთან კავშირი ვერ დამყარდა. სცადე თავიდან ან აირჩიე გადახდა მიღებისას', 502);
    }
  }
  await notifyOrder(order);
  return Response.json({ orderId: order.id, total: order.total, ...(redirect ? { redirect } : {}) });
});
