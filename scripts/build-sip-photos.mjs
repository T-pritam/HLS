/**
 * Photos for /sip, written to public/book/sip/<name>-<w>.webp and .jpg:
 *
 *   node scripts/build-sip-photos.mjs
 *
 * - Free Pexels photos (Pexels licence: free to use, no attribution needed),
 *   placeholders until the client sends their own. Credits in
 *   docs/sip-photo-credits.md. Never present them as HLS students.
 * - public/himakanth.jpg: the client's photo of CA Himakanth Andhavarapu.
 *
 * To use the client's photos, replace a source here and rerun.
 */
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import sharp from 'sharp';

const OUT = new URL('../public/book/sip/', import.meta.url);
mkdirSync(OUT, { recursive: true });

// name -> [Pexels photo id, widths, height/width]
const PEXELS = {
  'h-main': [16504585, [480, 960], 5 / 4], // hero, portrait
  's-think': [7129033, [400, 800], 3 / 4], // S1
  's-writing': [6958537, [400, 800], 3 / 4], // S2
  's-mentor': [4308095, [400, 800], 3 / 4], // S3
};

async function fetchPexels(id) {
  const url = `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1400`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${id}: HTTP ${res.status}`);
  return Buffer.from(await res.arrayBuffer());
}

async function save(img, name, w) {
  await img.clone().webp({ quality: 72 }).toFile(new URL(`${name}-${w}.webp`, OUT).pathname);
  await img.clone().jpeg({ quality: 78, mozjpeg: true }).toFile(new URL(`${name}-${w}.jpg`, OUT).pathname);
}

for (const [name, [id, widths, ratio]] of Object.entries(PEXELS)) {
  const buf = await fetchPexels(id);
  for (const w of widths) {
    await save(sharp(buf).rotate().resize(w, Math.round(w * ratio), { fit: 'cover', position: sharp.strategy.attention }), name, w);
  }
  console.log('photo', name);
}

// Himakanth sits right of centre in a square photo: crop 4:5 anchored right.
const him = new URL('../public/himakanth.jpg', import.meta.url).pathname;
if (existsSync(him)) {
  for (const w of [320, 640]) {
    const img = sharp(readFileSync(him)).rotate().resize(w, Math.round(w * 1.25), { fit: 'cover', position: 'right' });
    await save(img, 'himakanth', w);
  }
  console.log('photo himakanth');
}
