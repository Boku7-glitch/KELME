import { adminDb, COLLECTIONS } from '../../../lib/server/firebaseAdmin';
import { readJson, requireUser, route, text } from '../../../lib/server/http';
import { ordersOf } from '../../../lib/server/orders';
import { UserProfile } from '../../../types/store';

const ref = (uid: string) => adminDb().collection(COLLECTIONS.users).doc(uid);

/** The signed-in customer's own profile and orders. */
export const GET = route(async (req) => {
  const caller = await requireUser(req);
  const [snap, orders] = await Promise.all([ref(caller.uid).get(), ordersOf(caller.uid)]);
  const profile: UserProfile = {
    name: caller.name,
    phone: '',
    addresses: [],
    marketing: false,
    ...(snap.data() as Partial<UserProfile> | undefined),
  };
  return Response.json({
    profile,
    orders: orders.map((o) => ({
      id: o.id,
      createdAt: o.createdAt,
      status: o.status,
      total: o.total,
      count: o.lines.reduce((n, l) => n + l.q, 0),
    })),
  });
});

export const PATCH = route(async (req) => {
  const caller = await requireUser(req);
  const body = await readJson(req);
  const patch: Partial<UserProfile> = {};
  if ('name' in body) patch.name = text(body.name, 80);
  if ('phone' in body) patch.phone = text(body.phone, 30);
  if ('marketing' in body) patch.marketing = body.marketing === true;
  if (Array.isArray(body.addresses)) {
    patch.addresses = body.addresses.slice(0, 5).map((a) => text(a, 200)).filter(Boolean);
  }
  await ref(caller.uid).set(patch, { merge: true });
  return Response.json({ ok: true });
});
