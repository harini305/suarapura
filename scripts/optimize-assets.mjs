// Builds web copies of the ORIGINAL Suarapura assets into public/. Originals are never modified.
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
// Reels need ffmpeg-static, which is not kept installed: run `npm i -D --no-save ffmpeg-static` first.
const { default: ffmpeg } = await import('ffmpeg-static');

const SRC = 'docs/source-audit/original-assets/images/';
const VSRC = 'docs/source-audit/original-assets/videos/';
const OUT = 'public/img/';
// FORCE=1 rebuilds every output (used for the production compression pass).
const FORCE = process.env.FORCE === '1';
const exists = (f) => !FORCE && fs.existsSync(f);
// Display caps: full-bleed hero 1920px, everything else 1600px (largest on-screen use is ~60vw).
const cap = (key, w) => Math.min(w, key.startsWith('hero-') ? 1920 : 1600);
fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync('public/reels', { recursive: true });

// key: [source file, max width]
const IMAGES = {
  // hero
  'hero-pool': ['2024-04_ok-Pool-2-1.jpg', 2400],
  'hero-terraces': ['2024-04_DJI_0735-copy.jpg', 2560],
  'hero-cliff': ['2024-04_New-Building-1.jpg', 2016],
  'hero-suite': ['2024-04_front_view-1.jpg', 2560],
  // resort
  'resort-cliff': ['2019-10_suara-pura-3-3-1.jpg', 1500],
  'resort-sunset': ['2019-10_damai-10.jpg', 1500],
  'resort-balcony': ['2019-11_DSCF3835.jpg', 1600],
  // rooms
  'ex-1': ['2024-04_front_view-1.jpg', 1800], 'ex-2': ['2024-04_ok-Suite-Room-1-2.jpg', 1800],
  'ex-3': ['2019-11_suite-5-new.jpg', 1200], 'ex-4': ['2019-11_gallery-for-exclusive-suite-2.jpg', 1200],
  'exe-1': ['2019-10_damai-4-new.jpg', 1800], 'exe-2': ['2019-11_DSCF3750.jpg', 1800],
  'exe-3': ['2019-11_DSCF3746.jpg', 1800], 'exe-4': ['2019-11_DSCF3786.jpg', 1800],
  'dx-1': ['2019-12_DSCF3735.jpg', 1200], 'dx-2': ['2019-10_SUARA-PURA-room_-45.jpg', 1500],
  'dx-3': ['2019-10_suarapura-room-28.jpg', 1500], 'dx-4': ['2019-12_DSCF3747.jpg', 1200],
  'jr-1': ['2019-11_mawar-1-new.jpg', 1200], 'jr-2': ['2019-10_Mawar1.jpg', 1200],
  'jr-3': ['2019-11_mawar-3-new.jpg', 1200], 'jr-4': ['2019-11_mawar-4-new.jpg', 1200],
  // experiences
  'pool-1': ['2020-12_WhatsApp-Image-2019-10-29-at-11.47.47-AM.jpeg', 1280], 'pool-2': ['2019-12_suarapura-pool_-23.jpg', 1200],
  'yoga-1': ['2019-11_yoga-2-new.jpg', 1200], 'yoga-2': ['2019-10_suarapura-rest-7-1.jpg', 1500],
  'spa-1': ['2024-04_ok-Spa-1.jpg', 2000], 'spa-2': ['2019-11_DSCF3599-new.jpg', 1600],
  'dine-1': ['2024-04_ok-Resto-outdoor.jpg', 2000], 'dine-2': ['2019-12_2019_1113_09273800.jpg', 1200],
  // gallery
  'g-terraces': ['2020-12_home-2.jpg', 1600], 'g-aerial': ['2020-12_special-offers-banner.jpg', 1600],
  'g-palms': ['2019-11_DSCF3795.jpg', 1600], 'g-ricefield': ['2024-04_ok-Rice-field-view-2.jpg', 1500],
  'g-night': ['2019-10_SUARA-PURA-room_-104-new.jpg', 1600],
  'g-cempaka': ['2019-10_cempaka-4.jpg', 1600], 'g-sakura': ['2019-10_sakura-1.jpg', 1500],
  'g-no4': ['2019-10_No-4.jpg', 1600], 'g-teratai': ['2019-10_suarapura-room-11.jpg', 1500],
  'g-veranda': ['2019-10_suarapura-room-23-1.jpg', 1500],
  'g-bowl': ['2019-12_2019_1113_09353300.jpg', 1200], 'g-plate': ['2019-12_2019_1117_13143700.jpg', 1200],
  'g-mokpot': ['2019-12_Mokpot.jpg', 1200], 'g-juice': ['2019-12_2019_1113_08254000.jpg', 1200],
  'g-dinner': ['2026-01_WhatsApp-Image-2026-01-31-at-11.34.50.jpeg', 1500],
  'g-spa': ['2019-11_DSCF3616-new.jpg', 1600], 'g-yoga1': ['2019-11_yoga-1-new.jpg', 1200],
  'g-yoga4': ['2019-11_yoga-4-new.jpg', 1200], 'g-yogaclass': ['2019-10_suarapura-rest-8.jpg', 1500],
  'g-flowerbath': ['2024-04_ok-Spa-2-1.jpg', 1600],
  // offers
  'offer-nov': ['2024-04_ok-Yoga-shala-1.jpg', 1024], 'offer-dec': ['2019-11_DSCF3844.jpg', 1600],
};

const dims = {};
for (const [key, [file, w]] of Object.entries(IMAGES)) {
  const src = SRC + file;
  const out = OUT + key + '.webp';
  const outSm = OUT + key + '-sm.webp';
  const img = sharp(src).rotate();
  const meta = await img.metadata();
  const width = Math.min(cap(key, w), meta.width);
  if (!exists(out)) await sharp(src).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: 72, effort: 6, smartSubsample: true }).toFile(out);
  if (!exists(outSm)) await sharp(src).rotate().resize({ width: Math.min(760, width) }).webp({ quality: 70, effort: 6, smartSubsample: true }).toFile(outSm);
  const m = await sharp(out).metadata();
  dims[key] = [m.width, m.height];
}
fs.writeFileSync('data/image-dims.json', JSON.stringify(dims, null, 1));

// Reels: 540x960 H.264, faststart, + poster
const vids = fs.readdirSync(VSRC).filter((f) => f.endsWith('.mp4')).sort();
vids.forEach((f, i) => {
  const out = `public/reels/reel-${i + 1}.mp4`;
  const poster = `public/reels/reel-${i + 1}.webp`;
  if (!exists(out)) {
    execFileSync(ffmpeg, ['-y', '-loglevel', 'error', '-i', VSRC + f, '-vf', "scale='if(gt(iw,ih),-2,540)':'if(gt(iw,ih),540,-2)'", '-c:v', 'libx264', '-crf', '31', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '64k', '-movflags', '+faststart', out]);
  }
  if (!exists(poster)) {
    const tmp = `public/reels/_p${i}.png`;
    execFileSync(ffmpeg, ['-y', '-loglevel', 'error', '-ss', '1', '-i', VSRC + f, '-frames:v', '1', tmp]);
    sharp(tmp).resize({ width: 540 }).webp({ quality: 70, effort: 6 }).toFile(poster).then(() => fs.unlinkSync(tmp));
  }
  console.log('reel', i + 1, f, (fs.statSync(out).size / 1e6).toFixed(2) + 'MB');
});
console.log('images', Object.keys(dims).length);
