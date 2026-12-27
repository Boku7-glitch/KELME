// npm run seed               adds the products that are not in Firestore yet
// npm run seed -- --update   also overwrites price and stock of the existing ones (after an Excel update)
import { readFileSync } from 'node:fs';
import { getFirestore } from 'firebase-admin/firestore';
import { connect, projectId } from './admin-app.mjs';

const update = process.argv.includes('--update');
const list = JSON.parse(readFileSync(new URL('../src/data/products.json', import.meta.url), 'utf8'));
const col = getFirestore(connect()).collection('kelme_products');
const existing = new Set((await col.select().get()).docs.map((d) => d.id));

const batch = col.firestore.batch();
let written = 0;
for (const p of list) {
  if (existing.has(p.id) && !update) continue;
  batch.set(col.doc(p.id), { ...p, img: p.img.startsWith('/') ? p.img : `/${p.img}` });
  written++;
}
await batch.commit();
console.log(`${projectId}: wrote ${written} products, left ${list.length - written} unchanged.`);
if (update) console.log('The website shows the new values within 5 minutes.');
