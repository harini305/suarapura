// One-off (logo already traced into public/brand/): run `npm i -D --no-save potrace` first.
// Traces the original low-res logo lockup into an SVG (shape-faithful, single colour).
import sharp from 'sharp';
import potrace from 'potrace';
import fs from 'node:fs';
const SRC = 'docs/source-audit/original-assets/images/';
fs.mkdirSync('public/brand', { recursive: true });

async function trace(input, out, { scale = 8, threshold = 150, crop, invert = false } = {}) {
  let img = sharp(input).flatten({ background: invert ? '#000' : '#fff' });
  if (crop) img = img.extract(crop);
  const meta = await img.clone().metadata();
  const w = (crop ? crop.width : meta.width) * scale;
  let buf = await img.resize({ width: w, kernel: 'lanczos3' }).greyscale().blur(1.2).toBuffer();
  if (invert) buf = await sharp(buf).negate().toBuffer();
  const png = await sharp(buf).png().toBuffer();
  return new Promise((res, rej) => potrace.trace(png, { threshold, turdSize: 40, optTolerance: 0.4, color: 'currentColor', background: 'transparent' }, (e, svg) => {
    if (e) return rej(e);
    fs.writeFileSync(out, svg); res();
  }));
}
// Full stacked lockup (taupe on white) -> currentColor SVG
await trace(SRC + '2024-04_logo-suarapura-SS.jpg', 'public/brand/logo-stacked.svg', { scale: 10, threshold: 190 });
// Horizontal header logo (white on transparent) -> currentColor SVG
const hp = SRC + '2019-10_suarapura-hp.png';
const alpha = await sharp(hp).ensureAlpha().extractChannel('alpha').toBuffer();
const am = await sharp(alpha, { raw: undefined }).metadata().catch(() => null);
const hpMeta = await sharp(hp).metadata();
const mask = await sharp(hp).ensureAlpha().extractChannel(3).negate().png().toBuffer();
await trace(mask, 'public/brand/logo-horizontal.svg', { scale: 10, threshold: 150 });
console.log('traced', hpMeta.width, hpMeta.height, !!am);
