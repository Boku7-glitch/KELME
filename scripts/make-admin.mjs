// npm run make-admin -- name@example.com            gives access to /admin
// npm run make-admin -- name@example.com --remove   takes it away
import { getAuth } from 'firebase-admin/auth';
import { connect } from './admin-app.mjs';

const email = process.argv[2];
const remove = process.argv.includes('--remove');
if (!email?.includes('@')) {
  console.error('Usage: npm run make-admin -- name@example.com');
  process.exit(1);
}
const auth = getAuth(connect());
try {
  const user = await auth.getUserByEmail(email);
  await auth.setCustomUserClaims(user.uid, { ...user.customClaims, kelmeAdmin: !remove });
  if (remove) await auth.revokeRefreshTokens(user.uid);
  console.log(`${email} ${remove ? 'is no longer an admin' : 'is an admin now'}. Sign out and sign in again on the site.`);
} catch (e) {
  if (e.code !== 'auth/user-not-found') throw e;
  console.error(`${email} has no account yet. Register on the site first (/account/register).`);
  process.exit(1);
}
