import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

const stub = (name: string) => fileURLToPath(new URL(`./tests/stubs/${name}.ts`, import.meta.url));
const shared = {
  resolve: { alias: { 'server-only': stub('server-only'), 'next/cache': stub('next-cache') } },
};

export default defineConfig({
  test: {
    projects: [
      // npm test
      { ...shared, test: { name: 'unit', include: ['tests/*.test.ts'] } },
      // npm run test:db (needs the Firebase emulator, see README.md)
      { ...shared, test: { name: 'db', include: ['tests/db/*.test.ts'], env: { NEXT_PUBLIC_FIREBASE_PROJECT_ID: 'demo-kelme' }, testTimeout: 30000, hookTimeout: 30000 } },
    ],
  },
});
