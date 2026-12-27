import 'server-only';
import { cert, getApp, getApps, initializeApp, type App } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';

// Server-side Firebase access with a service account. It is the only thing that touches the
// database: firestore.rules blocks every browser. See README.md for how to get the keys.

const usingEmulator = () => Boolean(process.env.FIRESTORE_EMULATOR_HOST);

export function isDatabaseReady(): boolean {
  if (usingEmulator()) return true;
  const project = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || '';
  return Boolean(
    project &&
      !project.includes('your-') &&
      process.env.FIREBASE_ADMIN_CLIENT_EMAIL &&
      process.env.FIREBASE_ADMIN_PRIVATE_KEY
  );
}

function adminApp(): App {
  if (getApps().length > 0) return getApp();
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  if (usingEmulator()) return initializeApp({ projectId });
  return initializeApp({
    credential: cert({
      projectId,
      clientEmail: process.env.FIREBASE_ADMIN_CLIENT_EMAIL,
      // Pasted keys often arrive with literal "\n" instead of line breaks.
      privateKey: (process.env.FIREBASE_ADMIN_PRIVATE_KEY || '').replace(/\\n/g, '\n'),
    }),
  });
}

export const adminDb = () => getFirestore(adminApp());
export const adminAuth = () => getAuth(adminApp());

// The kelme_ prefix shows whose data it is. Still use a separate Firebase project: see firestore.rules.
export const COLLECTIONS = {
  products: 'kelme_products',
  orders: 'kelme_orders',
  leads: 'kelme_team_leads',
  subscribers: 'kelme_subscribers',
  users: 'kelme_users',
  limits: 'kelme_limits',
} as const;
