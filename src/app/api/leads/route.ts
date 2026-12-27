import { randomUUID } from 'node:crypto';
import { UserError } from '../../../lib/server/errors';
import { adminDb, COLLECTIONS } from '../../../lib/server/firebaseAdmin';
import { limitPerHour, readJson, route, text } from '../../../lib/server/http';
import { notifyLead } from '../../../lib/server/notify';
import { TeamLead } from '../../../types/store';

export const POST = route(async (req) => {
  const body = await readJson(req);
  const lead: TeamLead = {
    id: randomUUID(),
    createdAt: new Date().toISOString(),
    org: text(body.org, 120),
    name: text(body.name, 80),
    phone: text(body.phone, 30),
    qty: text(body.qty, 20),
    note: text(body.note, 1000),
    status: 'new',
  };
  if (!lead.org || !lead.name || !lead.phone) {
    throw new UserError('შეავსე ორგანიზაცია, სახელი და ტელეფონი');
  }
  await limitPerHour(req, 'lead', 5);
  await adminDb().collection(COLLECTIONS.leads).doc(lead.id).create(lead);
  await notifyLead('lead', { ...lead });
  return Response.json({ ok: true });
});
