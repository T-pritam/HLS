/**
 * Placeholder photos for /sip (free Pexels photos, Pexels licence: free to
 * use, no attribution needed). Swap for the client's real photos by dropping
 * new sources in and rerunning:  node scripts/build-sip-photos.mjs
 *
 * Writes public/book/sip/<name>-<w>.webp and .jpg. Portraits are cropped 3:4
 * around the face; scenes keep 4:3.
 */
import { mkdirSync, readFileSync, existsSync } from 'node:fs';
import sharp from 'sharp';

const OUT = new URL('../public/book/sip/', import.meta.url);
mkdirSync(OUT, { recursive: true });

// name -> Pexels photo id (credits in docs/sip-photo-credits.md)
const PORTRAITS = {
  'p-1': 12926479,
  'p-2': 19576823,
  'p-3': 19415226,
  'p-4': 39432812,
  'p-5': 19332636,
  'p-6': 6392977,
  'p-7': 16461275,
  'p-8': 14509186,
  'p-9': 15598845,
  'p-10': 12162913,
  'p-11': 16659308,
  'p-12': 7129063,
};
const SCENES = {
  's-mentor': 4308095,
  's-mentor2': 4308091,
  's-group': 4622108,
  's-library': 16504587,
  's-writing': 6958537,
  's-grads': 35487173,
  's-night': 4384147,
  's-think': 7129033,
};
// Tall (4:5) crops for the hero card.
const TALL = {
  'h-main': 16504585,
};

async function fetchPexels(id) {
  const url = `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1400`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${id}: HTTP ${res.status}`);
  return Buffer.from(await res.arrayBuffer());
}

// Where the attention crop misses the person, pin the crop instead.
// Himakanth sits right of centre in a square photo: anchor the crop right.
const POSITION = { 'p-3': 'centre', 'p-8': 'centre', himakanth: 'right' };

async function write(buf, name, widths, ratio) {
  for (const w of widths) {
    const h = Math.round(w * ratio);
    const position = POSITION[name] ?? sharp.strategy.attention;
    const img = sharp(buf).rotate().resize(w, h, { fit: 'cover', position });
    await img.clone().webp({ quality: 72 }).toFile(new URL(`${name}-${w}.webp`, OUT).pathname);
    await img.clone().jpeg({ quality: 78, mozjpeg: true }).toFile(new URL(`${name}-${w}.jpg`, OUT).pathname);
  }
}

for (const [name, id] of Object.entries(PORTRAITS)) {
  await write(await fetchPexels(id), name, [240, 400], 4 / 3);
  console.log('portrait', name);
}
for (const [name, id] of Object.entries(SCENES)) {
  await write(await fetchPexels(id), name, [400, 800], 3 / 4);
  console.log('scene', name);
}
for (const [name, id] of Object.entries(TALL)) {
  await write(await fetchPexels(id), name, [480, 960], 5 / 4);
  console.log('tall', name);
}
// The one real photo we have.
const him = new URL('../public/himakanth.jpg', import.meta.url).pathname;
if (existsSync(him)) {
  await write(readFileSync(him), 'himakanth', [320, 640], 5 / 4);
  console.log('portrait himakanth');
}
