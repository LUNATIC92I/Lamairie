import "server-only";
import path from "node:path";
import fs from "node:fs/promises";
import { randomUUID } from "node:crypto";
import sharp from "sharp";

export const UPLOAD_DIR = path.resolve(process.env.UPLOAD_DIR || "./storage/uploads");
const MAX_IMAGE = 12 * 1024 * 1024;
const MAX_PDF = 20 * 1024 * 1024;

export type Uploaded = { url: string; width?: number; height?: number; size: number };

function folder() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

/** Enregistre une image téléversée : validation du contenu réel, conversion WebP, redimensionnement. */
export async function saveImage(file: File): Promise<Uploaded> {
  if (file.size > MAX_IMAGE) throw new Error("Image trop volumineuse (12 Mo maximum).");
  const buf = Buffer.from(await file.arrayBuffer());
  let meta;
  try {
    meta = await sharp(buf).metadata();
  } catch {
    throw new Error("Le fichier n'est pas une image valide.");
  }
  if (!meta.format || !["jpeg", "png", "webp", "avif", "heif", "gif", "tiff"].includes(meta.format)) throw new Error("Format d'image non pris en charge.");
  const out = await sharp(buf).rotate().resize({ width: 2400, height: 2400, fit: "inside", withoutEnlargement: true }).webp({ quality: 80 }).toBuffer({ resolveWithObject: true });
  const dir = folder();
  await fs.mkdir(path.join(UPLOAD_DIR, dir), { recursive: true });
  const name = `${randomUUID()}.webp`;
  await fs.writeFile(path.join(UPLOAD_DIR, dir, name), out.data);
  return { url: `/media/${dir}/${name}`, width: out.info.width, height: out.info.height, size: out.data.length };
}

/** Enregistre un document PDF après vérification de sa signature. */
export async function savePdf(file: File): Promise<Uploaded> {
  if (file.size > MAX_PDF) throw new Error("Document trop volumineux (20 Mo maximum).");
  const buf = Buffer.from(await file.arrayBuffer());
  if (buf.subarray(0, 5).toString("latin1") !== "%PDF-") throw new Error("Seuls les documents PDF sont acceptés.");
  const dir = folder();
  await fs.mkdir(path.join(UPLOAD_DIR, dir), { recursive: true });
  const name = `${randomUUID()}.pdf`;
  await fs.writeFile(path.join(UPLOAD_DIR, dir, name), buf);
  return { url: `/media/${dir}/${name}`, size: buf.length };
}

export async function deleteMedia(url?: string | null) {
  if (!url || !url.startsWith("/media/")) return;
  const target = path.resolve(UPLOAD_DIR, url.slice("/media/".length));
  if (!target.startsWith(UPLOAD_DIR + path.sep)) return;
  await fs.unlink(target).catch(() => {});
}

export function humanSize(bytes: number) {
  return bytes > 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1).replace(".", ",")} Mo` : `${Math.round(bytes / 1024)} Ko`;
}
