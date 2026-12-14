// Prépare le logo officiel : détourage circulaire transparent + déclinaisons (favicon, icônes).
// Usage : node scripts/prepare-logo.mjs <chemin/vers/logo.jpg>
import sharp from "sharp";
import fs from "node:fs";
const src = process.argv[2];
if (!src) throw new Error("Chemin du logo requis");
const img = sharp(src);
const { width, height } = await img.metadata();
// Détection de la boîte englobante du disque bleu (pixels non blancs)
const { data, info } = await sharp(src).removeAlpha().raw().toBuffer({ resolveWithObject: true });
let minX = info.width, minY = info.height, maxX = 0, maxY = 0;
for (let y = 0; y < info.height; y++) for (let x = 0; x < info.width; x++) {
  const i = (y * info.width + x) * 3;
  const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
  if (b > 90 && r < 90 && g < 110) { if (x < minX) minX = x; if (x > maxX) maxX = x; if (y < minY) minY = y; if (y > maxY) maxY = y; }
}
const size = Math.max(maxX - minX, maxY - minY) + 4;
const cx = (minX + maxX) / 2, cy = (minY + maxY) / 2;
const left = Math.max(0, Math.round(cx - size / 2)), top = Math.max(0, Math.round(cy - size / 2));
const s = Math.min(size, width - left, height - top);
const mask = Buffer.from(`<svg width="${s}" height="${s}"><circle cx="${s / 2}" cy="${s / 2}" r="${s / 2 - 1}" fill="#fff"/></svg>`);
const disc = await sharp(src).extract({ left, top, width: s, height: s }).composite([{ input: mask, blend: "dest-in" }]).png().toBuffer();
fs.mkdirSync("public/brand", { recursive: true });
await sharp(disc).resize(640, 640).png({ compressionLevel: 9 }).toFile("public/brand/logo-mairie-ndjamena.png");
await sharp(disc).resize(640, 640).webp({ quality: 90 }).toFile("public/brand/logo-mairie-ndjamena.webp");
await sharp(disc).resize(512, 512).png().toFile("src/app/icon.png");
await sharp(disc).resize(180, 180).flatten({ background: "#ffffff" }).png().toFile("src/app/apple-icon.png");
console.log("Logo préparé", { left, top, s });
