// Builds web-ready WebP sizes and a manifest from photos/originals + photos/photos.json.
// Run after adding or changing a photo: npm run photos
import { mkdir, readFile, writeFile, rm } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const ORIGINALS = path.join(ROOT, "photos", "originals");
const OUT_DIR = path.join(ROOT, "public", "photos");
const MANIFEST = path.join(ROOT, "src", "data", "photos.generated.json");

const WIDTHS = [480, 800, 1200];
const MAX_WIDTH = 1440;
const QUALITY = 74;

const entries = JSON.parse(await readFile(path.join(ROOT, "photos", "photos.json"), "utf8"));

await rm(OUT_DIR, { recursive: true, force: true });
await mkdir(OUT_DIR, { recursive: true });
await mkdir(path.dirname(MANIFEST), { recursive: true });

const manifest = {};
let totalBytes = 0;

for (const { slug, alt, trim } of entries) {
  // rotate() applies EXIF orientation; output carries no metadata
  let base = sharp(path.join(ORIGINALS, `${slug}.jpg`)).rotate();
  if (trim) {
    const { width, height } = await base.metadata();
    const buf = await base
      .extract({
        left: trim.left,
        top: trim.top,
        width: width - trim.left - trim.right,
        height: height - trim.top - trim.bottom,
      })
      .toBuffer();
    base = sharp(buf);
  }

  const { width: srcW, height: srcH } = await base.clone().metadata();
  // never upscale: smaller steps first, then the largest size we ship
  const top = Math.min(srcW, MAX_WIDTH);
  const widths = [...WIDTHS.filter((w) => w < top), top];

  for (const w of widths) {
    const { size } = await base
      .clone()
      .resize({ width: w })
      .webp({ quality: QUALITY, effort: 5 })
      .toFile(path.join(OUT_DIR, `${slug}-${w}.webp`));
    totalBytes += size;
  }

  const full = widths[widths.length - 1];
  const blurBuf = await base.clone().resize({ width: 16 }).webp({ quality: 40 }).toBuffer();

  manifest[slug] = {
    alt,
    width: full,
    height: Math.round((srcH / srcW) * full),
    widths,
    blur: `data:image/webp;base64,${blurBuf.toString("base64")}`,
  };
}

await writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");
console.log(`${entries.length} photos, ${(totalBytes / 1024 / 1024).toFixed(2)} MB total in public/photos`);
