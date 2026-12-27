import { cert, initializeApp } from 'firebase-admin/app';

export const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;

export function connect() {
  if (process.env.FIRESTORE_EMULATOR_HOST) return initializeApp({ projectId });
  const clientEmail = process.env.FIREBASE_ADMIN_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_ADMIN_PRIVATE_KEY?.replace(/\\n/g, '\n');
  if (!projectId || projectId.includes('your-') || !clientEmail || !privateKey) {
    console.error('Firebase keys are missing in .env.local. See README.md.');
    process.exit(1);
  }
  return initializeApp({ credential: cert({ projectId, clientEmail, privateKey }) });
}
