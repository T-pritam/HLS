/**
 * Real HIM LIFE SCHOOL photos for /sip. No stock photos (DESIGN.md §7).
 *
 *   node scripts/build-sip-photos.mjs
 *
 * Sources:
 * - scripts/sip-photo-sources/ig-*.jpg: frames from HLS's own Instagram
 *   reels (720x1280). Each is cropped to the band between the reel's caption
 *   overlays, so no burnt-in text shows.
 * - public/himakanth.jpg: the client's photo of CA Himakanth Andhavarapu.
 *
 * Writes public/book/sip/<name>-<w>.webp and .jpg. Reel frames are only 720px
 * wide, so they are never scaled up: replace them with the client's original
 * photos when those arrive (same names, rerun this script).
 */
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import sharp from 'sharp';

const OUT = new URL('../public/book/sip/', import.meta.url);
const SRC = new URL('./sip-photo-sources/', import.meta.url);
mkdirSync(OUT, { recursive: true });

// name -> [source frame, crop box in the 720x1280 frame: left, top, width, height]
const REEL = {
  'hls-mentor-paper': ['ig-mentor-paper.jpg', [0, 300, 720, 640]],
  'hls-student-paper': ['ig-student-paper.jpg', [0, 300, 720, 640]],
  'hls-marked-page': ['ig-marked-page.jpg', [0, 280, 720, 600]],
  'hls-himakanth-desk': ['ig-himakanth-desk.jpg', [0, 300, 720, 640]],
};

async function save(img, name, w) {
  await img.clone().webp({ quality: 78 }).toFile(new URL(`${name}-${w}.webp`, OUT).pathname);
  await img.clone().jpeg({ quality: 82, mozjpeg: true }).toFile(new URL(`${name}-${w}.jpg`, OUT).pathname);
}

for (const [name, [file, [left, top, width, height]]] of Object.entries(REEL)) {
  const buf = readFileSync(new URL(file, SRC));
  for (const w of [400, 720]) {
    const h = Math.round((w * height) / width);
    // A light sharpen: reel frames are soft after Instagram's compression.
    const img = sharp(buf).extract({ left, top, width, height }).resize(w, h).sharpen({ sigma: 0.6 });
    await save(img, name, w);
  }
  console.log('reel', name);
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
