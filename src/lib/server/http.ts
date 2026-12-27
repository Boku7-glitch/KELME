import 'server-only';
import { createHash } from 'node:crypto';
import { adminAuth, adminDb, COLLECTIONS, isDatabaseReady } from './firebaseAdmin';
import { UserError } from './errors';

export { text } from './core';

export interface Caller {
  uid: string;
  email: string;
  name: string;
  isAdmin: boolean;
}

/** Wraps a route handler: checks the database is set up and turns errors into clean JSON. */
export function route<A extends unknown[]>(handler: (req: Request, ...args: A) => Promise<Response>) {
  return async (req: Request, ...args: A): Promise<Response> => {
    try {
      if (!isDatabaseReady()) {
        throw new UserError('ონლაინ შეკვეთა დროებით მიუწვდომელია. მოგვწერე Messenger-ში.', 503);
      }
      return await handler(req, ...args);
    } catch (e) {
      if (e instanceof UserError) return Response.json({ error: e.message }, { status: e.status });
      console.error(`${req.method} ${new URL(req.url).pathname}:`, e);
      return Response.json(
        { error: 'სერვერის შეცდომა. სცადე მოგვიანებით ან მოგვწერე Messenger-ში.' },
        { status: 500 }
      );
    }
  };
}

export async function readJson(req: Request): Promise<Record<string, unknown>> {
  const raw = await req.text();
  if (raw.length > 20000) throw new UserError('ძალიან დიდი მოთხოვნა', 413);
  try {
    const body: unknown = JSON.parse(raw);
    if (body && typeof body === 'object' && !Array.isArray(body)) return body as Record<string, unknown>;
  } catch {
    // falls through to the error below
  }
  throw new UserError('არასწორი მონაცემები');
}

/** Who is calling, from the "Authorization: Bearer <Firebase ID token>" header. */
export async function getCaller(req: Request, checkRevoked = false): Promise<Caller | null> {
  const header = req.headers.get('authorization') || '';
  if (!header.startsWith('Bearer ')) return null;
  try {
    const t = await adminAuth().verifyIdToken(header.slice(7).trim(), checkRevoked);
    return { uid: t.uid, email: t.email || '', name: t.name || '', isAdmin: t.kelmeAdmin === true };
  } catch {
    return null;
  }
}

export async function requireUser(req: Request, checkRevoked = false): Promise<Caller> {
  const caller = await getCaller(req, checkRevoked);
  if (!caller) throw new UserError('გაიარე ავტორიზაცია', 401);
  return caller;
}

/** Also asks Firebase if the sign-in was cancelled, so `make-admin --remove` works at once. */
export async function requireAdmin(req: Request): Promise<Caller> {
  const caller = await requireUser(req, true);
  if (!caller.isAdmin) throw new UserError('ამ გვერდზე წვდომა არ გაქვს', 403);
  return caller;
}

/** At most `max` calls per visitor per hour, so nobody can empty the stock with fake orders. */
export async function limitPerHour(req: Request, action: string, max: number): Promise<void> {
  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown';
  const hour = Math.floor(Date.now() / 3_600_000);
  // Only a hash is stored, never the address itself.
  const id = createHash('sha256').update(`${action}|${ip}|${hour}`).digest('hex');
  const ref = adminDb().collection(COLLECTIONS.limits).doc(id);
  const count = await adminDb().runTransaction(async (tx) => {
    const n = ((await tx.get(ref)).get('count') as number | undefined) ?? 0;
    tx.set(ref, { count: n + 1, expireAt: new Date((hour + 2) * 3_600_000) });
    return n + 1;
  });
  if (count > max) throw new UserError('ძალიან ბევრი მცდელობა. სცადე ერთ საათში.', 429);
}
