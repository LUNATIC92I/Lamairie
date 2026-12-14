import path from "node:path";
import fs from "node:fs/promises";
import { UPLOAD_DIR } from "@/lib/upload";

const types: Record<string, string> = { ".webp": "image/webp", ".pdf": "application/pdf", ".jpg": "image/jpeg", ".png": "image/png" };

export async function GET(_: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const parts = (await params).path;
  if (parts.some((p) => p.includes("..") || p.includes("\0"))) return new Response("Introuvable", { status: 404 });
  const file = path.resolve(UPLOAD_DIR, ...parts);
  if (!file.startsWith(UPLOAD_DIR + path.sep)) return new Response("Introuvable", { status: 404 });
  const type = types[path.extname(file).toLowerCase()];
  if (!type) return new Response("Introuvable", { status: 404 });
  try {
    const data = await fs.readFile(file);
    return new Response(new Uint8Array(data), {
      headers: {
        "Content-Type": type,
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
        ...(type === "application/pdf" ? { "Content-Disposition": "inline" } : {}),
      },
    });
  } catch {
    return new Response("Introuvable", { status: 404 });
  }
}
