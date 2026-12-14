// Optimise les photographies sources en WebP (largeur max, qualité maîtrisée).
// Usage : node scripts/optimize-images.mjs <dossier-source>
// Le tableau `jobs` associe chaque fichier source à son nom public dans /public/images.
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const src = process.argv[2];
if (!src) throw new Error("Dossier source requis");
const out = "public/images";
fs.mkdirSync(out, { recursive: true });

const jobs = [
  ["ov_storm.jpg", "ndjamena-panorama", 2400],
  ["ov_airport.jpg", "ndjamena-vue-aerienne", 2000],
  ["ov_chari.jpg", "fleuve-chari", 1600],
  ["ov_ismouz.jpg", "place-de-la-nation", 1600],
  ["img01.jpg", "avenue-alifa-zezerty", 1920],
  ["img02.jpg", "avenue-maldom-bada", 1920],
  ["img05.jpg", "berges-du-chari", 1600],
  ["img06.jpg", "coucher-de-soleil-chari", 1600],
  ["img14.jpg", "grande-mosquee-roi-fayçal", 1600],
  ["img16.jpg", "fort-lamy-1955", 1600],
  ["img17.jpg", "hopital-la-renaissance", 1920],
  ["img18.jpg", "marche-gomme-arabique", 1600],
  ["img19.jpg", "artisanat-festival-dary", 1600],
  ["img20.jpg", "fleuve-logone", 1600],
  ["museum.jpg", "musee-national", 1855],
  ["img09.jpg", "festival-koura-gosso", 1600],
  ["img10.jpg", "habit-traditionnel", 1600],
  ["img11.jpg", "deux-chateaux", 1600],
  ["img13.jpg", "passerelle-de-diguel", 1600],
  ["img04.jpg", "coucher-de-soleil-ndjamena", 1600],
  ["img08.jpg", "fleuve-chari-kousseri", 1600],
];

for (const [file, name, width] of jobs) {
  const input = path.join(src, file);
  if (!fs.existsSync(input)) { console.log("—", file, "(absent)"); continue; }
  try {
    const meta = await sharp(input).metadata();
    if (!meta.width) throw new Error("not an image");
    const target = path.join(out, `${name.normalize("NFD").replace(/[̀-ͯ]/g, "")}.webp`);
    await sharp(input).rotate().resize({ width: Math.min(width, meta.width), withoutEnlargement: true }).webp({ quality: 70, effort: 5 }).toFile(target);
    console.log("✓", target, Math.round(fs.statSync(target).size / 1024) + " Ko");
  } catch (e) {
    console.log("✗", file, e.message);
  }
}

// Image Open Graph par défaut (1200×630)
const og = path.join(src, "ov_storm.jpg");
if (fs.existsSync(og)) {
  await sharp(og).resize(1200, 630, { fit: "cover", position: "bottom" }).jpeg({ quality: 80, mozjpeg: true }).toFile(path.join(out, "og-default.jpg"));
  console.log("✓ og-default.jpg");
}
