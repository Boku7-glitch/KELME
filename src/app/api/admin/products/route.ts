import { UserError } from '../../../../lib/server/errors';
import { readJson, requireAdmin, route, text } from '../../../../lib/server/http';
import {
  addMissingProducts,
  changePrice,
  changeStock,
  productsChanged,
  readProducts,
} from '../../../../lib/server/products';

export const GET = route(async (req) => {
  await requireAdmin(req);
  return Response.json({ products: await readProducts() });
});

/** Uploads the built-in catalog. Products that already exist keep their stock and prices. */
export const POST = route(async (req) => {
  await requireAdmin(req);
  const added = await addMissingProducts();
  productsChanged();
  return Response.json({ added });
});

export const PATCH = route(async (req) => {
  await requireAdmin(req);
  const body = await readJson(req);
  const id = text(body.id, 40);
  if (!/^[\w-]+$/.test(id)) throw new UserError('აკლია პროდუქტის კოდი');
  const product =
    'delta' in body
      ? await changeStock(id, text(body.size, 8), body.delta === 1 ? 1 : -1)
      : await changePrice(id, Number(body.price), Number(body.sale));
  productsChanged();
  return Response.json({ product });
});
