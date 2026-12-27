import { createHash } from 'node:crypto';
import { isEmail } from '../../../lib/server/core';
import { UserError } from '../../../lib/server/errors';
import { adminDb, COLLECTIONS } from '../../../lib/server/firebaseAdmin';
import { limitPerHour, readJson, route, text } from '../../../lib/server/http';
import { notifyLead } from '../../../lib/server/notify';

export const POST = route(async (req) => {
  const body = await readJson(req);
  const email = text(body.email, 120).toLowerCase();
  if (!isEmail(email)) throw new UserError('ელფოსტის ფორმატი არასწორია');
  await limitPerHour(req, 'newsletter', 5);
  const id = createHash('sha256').update(email).digest('hex');
  const ref = adminDb().collection(COLLECTIONS.subscribers).doc(id);
  if (!(await ref.get()).exists) {
    await ref.set({ email, createdAt: new Date().toISOString() });
    await notifyLead('newsletter', { email });
  }
  return Response.json({ ok: true });
});
