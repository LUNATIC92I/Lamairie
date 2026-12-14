"use server";

import bcrypt from "bcryptjs";
import path from "node:path";
import sharp from "sharp";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { Prisma, RequestStatus, Role } from "@prisma/client";
import { prisma } from "@/lib/db";
import { audit, requirePermission } from "@/lib/auth";
import { getResource, type Field } from "@/lib/admin/resources";
import { strongPassword } from "@/lib/admin/validation";
import { deleteMedia, humanSize, saveImage, savePdf } from "@/lib/upload";
import { slugify } from "@/lib/utils";

export type AdminState = { ok: boolean; message?: string; errors?: Record<string, string> };

/* eslint-disable @typescript-eslint/no-explicit-any */
const delegate = (model: string) => (prisma as any)[model];

function refresh() {
  revalidatePath("/", "layout");
}

async function parseField(f: Field, fd: FormData, data: Record<string, unknown>, errors: Record<string, string>) {
  const raw = fd.get(f.name);
  const str = typeof raw === "string" ? raw.trim() : "";

  switch (f.type) {
    case "checkbox":
      data[f.name] = raw === "on";
      return;
    case "number": {
      if (!str) { data[f.name] = f.min ?? 0; return; }
      const n = Number.parseInt(str, 10);
      if (Number.isNaN(n) || (f.min != null && n < f.min) || (f.max != null && n > f.max)) errors[f.name] = `Valeur entre ${f.min ?? "–"} et ${f.max ?? "–"} attendue.`;
      else data[f.name] = n;
      return;
    }
    case "float": {
      if (!str) { data[f.name] = null; return; }
      const n = Number.parseFloat(str.replace(",", "."));
      if (Number.isNaN(n)) errors[f.name] = "Nombre décimal attendu.";
      else data[f.name] = n;
      return;
    }
    case "date": {
      if (!str) { if (f.required) errors[f.name] = "Date requise."; else data[f.name] = null; return; }
      // Minuit, heure de N'Djamena (UTC+1) : une date du jour est publiée immédiatement.
      const d = /^\d{4}-\d{2}-\d{2}$/.test(str) ? new Date(`${str}T00:00:00+01:00`) : new Date(NaN);
      if (Number.isNaN(d.getTime())) errors[f.name] = "Date invalide.";
      else data[f.name] = d;
      return;
    }
    case "select":
      if (!str) { if (f.required) errors[f.name] = "Sélection requise."; return; }
      if (!f.options?.some((o) => o.value === str)) errors[f.name] = "Valeur non autorisée.";
      else data[f.name] = str;
      return;
    case "relation":
      data[f.name] = str || null;
      return;
    case "image":
    case "pdf": {
      const file = fd.get(`${f.name}__file`);
      const remove = fd.get(`${f.name}__remove`) === "on";
      let url: string | null = str || null;
      if (url && !/^\/(images|media|brand)\//.test(url) && !/^https:\/\//.test(url)) { errors[f.name] = "Adresse de fichier invalide."; return; }
      if (file instanceof File && file.size > 0) {
        try {
          const saved = f.type === "image" ? await saveImage(file) : await savePdf(file);
          url = saved.url;
          if (f.sizeField) data[f.sizeField] = humanSize(saved.size);
          if (saved.width) { data.__width = saved.width; data.__height = saved.height; }
        } catch (e) {
          errors[f.name] = (e as Error).message;
          return;
        }
      } else if (remove) url = null;
      if (!url && f.required) errors[f.name] = "Fichier requis.";
      data[f.name] = url;
      return;
    }
    default: {
      if (f.required && !str) { errors[f.name] = "Champ requis."; return; }
      if (f.max && str.length > f.max) { errors[f.name] = `${f.max} caractères maximum.`; return; }
      if (f.name === "email" && str && !z.string().email().safeParse(str).success) { errors[f.name] = "Courriel invalide."; return; }
      data[f.name] = str || (f.type === "slug" ? "" : f.required ? str : null);
    }
  }
}

async function uniqueSlug(model: string, base: string, id?: string) {
  let slug = base || "element";
  for (let i = 2; i < 200; i++) {
    const existing = await delegate(model).findFirst({ where: { slug, ...(id ? { NOT: { id } } : {}) }, select: { id: true } });
    if (!existing) return slug;
    slug = `${base}-${i}`;
  }
  return `${base}-${Date.now()}`;
}

export async function saveResource(key: string, id: string | null, _: AdminState, fd: FormData): Promise<AdminState> {
  const resource = getResource(key);
  if (!resource) return { ok: false, message: "Ressource inconnue." };
  const user = await requirePermission(resource.permission);

  const data: Record<string, unknown> = {};
  const errors: Record<string, string> = {};
  for (const f of resource.fields) await parseField(f, fd, data, errors);
  if (Object.keys(errors).length) return { ok: false, errors, message: "Veuillez corriger les champs signalés." };

  // Identifiant d'URL
  if (resource.fields.some((f) => f.type === "slug")) {
    const base = slugify(String(data.slug || data[resource.slugFrom || "title"] || ""));
    data.slug = await uniqueSlug(resource.model, base, id || undefined);
  }
  // Dimensions des images de la galerie
  if (resource.model === "galleryImage") {
    if (data.__width) { data.width = data.__width; data.height = data.__height; }
    else if (typeof data.url === "string" && data.url.startsWith("/images/")) {
      try {
        const m = await sharp(path.join(process.cwd(), "public", data.url)).metadata();
        data.width = m.width; data.height = m.height;
      } catch { /* dimensions inconnues */ }
    }
  }
  delete data.__width;
  delete data.__height;
  // Organigramme : interdire de se rattacher à soi-même
  if (resource.model === "orgUnit" && id && data.parentId === id) return { ok: false, errors: { parentId: "Une entité ne peut pas être rattachée à elle-même." } };

  try {
    if (id) {
      const before = await delegate(resource.model).findUnique({ where: { id } });
      if (!before) return { ok: false, message: "Élément introuvable." };
      await delegate(resource.model).update({ where: { id }, data });
      for (const f of resource.fields) if ((f.type === "image" || f.type === "pdf") && before[f.name] && before[f.name] !== data[f.name]) await deleteMedia(before[f.name]);
      await audit(user.id, "update", resource.singular, String(data[resource.titleField]));
    } else {
      const created = await delegate(resource.model).create({ data });
      id = created.id;
      await audit(user.id, "create", resource.singular, String(data[resource.titleField]));
    }
  } catch (e) {
    if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002") return { ok: false, errors: { slug: "Cet identifiant est déjà utilisé." } };
    console.error(e);
    return { ok: false, message: "Enregistrement impossible. Vérifiez les données saisies." };
  }
  refresh();
  redirect(`/admin/contenus/${key}?enregistre=1`);
}

export async function deleteResource(key: string, id: string) {
  const resource = getResource(key);
  if (!resource) return;
  const user = await requirePermission(resource.permission);
  const row = await delegate(resource.model).findUnique({ where: { id } });
  if (!row) return;
  await delegate(resource.model).delete({ where: { id } });
  for (const f of resource.fields) if (f.type === "image" || f.type === "pdf") await deleteMedia(row[f.name]);
  await audit(user.id, "delete", resource.singular, String(row[resource.titleField]));
  refresh();
  redirect(`/admin/contenus/${key}?supprime=1`);
}

// ---------------------------------------------------------------------------
// Demandes citoyennes
// ---------------------------------------------------------------------------
export async function updateCitizenRequest(id: string, _: AdminState, fd: FormData): Promise<AdminState> {
  const user = await requirePermission("requests");
  const status = String(fd.get("status") || "");
  if (!(status in RequestStatus)) return { ok: false, message: "Statut invalide." };
  const publicResponse = String(fd.get("publicResponse") || "").trim().slice(0, 4000) || null;
  const internalNote = String(fd.get("internalNote") || "").trim().slice(0, 4000) || null;
  const targetService = String(fd.get("targetService") || "").trim().slice(0, 120) || null;
  const r = await prisma.citizenRequest.update({ where: { id }, data: { status: status as RequestStatus, publicResponse, internalNote, targetService } });
  await audit(user.id, "update", "Demande citoyenne", r.reference);
  revalidatePath("/admin/demandes");
  return { ok: true, message: "Demande mise à jour. Le citoyen voit le nouveau statut et la réponse publique." };
}

export async function deleteCitizenRequest(id: string) {
  const user = await requirePermission("requests");
  const r = await prisma.citizenRequest.delete({ where: { id } });
  await audit(user.id, "delete", "Demande citoyenne", r.reference);
  redirect("/admin/demandes?supprime=1");
}

export async function deleteSubscriber(id: string) {
  const user = await requirePermission("newsletter");
  const s = await prisma.newsletterSubscriber.delete({ where: { id } });
  await audit(user.id, "delete", "Abonné newsletter", s.email);
  revalidatePath("/admin/newsletter");
}

// ---------------------------------------------------------------------------
// Paramètres (coordonnées, Maire, chiffres clés)
// ---------------------------------------------------------------------------
const s = (fd: FormData, k: string, max = 2000) => String(fd.get(k) || "").trim().slice(0, max);

export async function saveSiteSettings(_: AdminState, fd: FormData): Promise<AdminState> {
  const user = await requirePermission("settings");
  const lat = Number.parseFloat(s(fd, "mapLatitude").replace(",", "."));
  const lng = Number.parseFloat(s(fd, "mapLongitude").replace(",", "."));
  const email = s(fd, "email", 160);
  if (!z.string().email().safeParse(email).success) return { ok: false, errors: { email: "Courriel invalide." } };
  const url = (k: string) => {
    const v = s(fd, k, 300);
    return /^https:\/\//.test(v) ? v : "";
  };
  const value = {
    isPlaceholder: fd.get("isPlaceholder") === "on",
    address: s(fd, "address", 300), postalBox: s(fd, "postalBox", 120), phone: s(fd, "phone", 40), phoneSecondary: s(fd, "phoneSecondary", 40),
    email, hours: s(fd, "hours", 300), emergencyNote: s(fd, "emergencyNote", 300),
    mapLatitude: Number.isFinite(lat) ? lat : 12.1071, mapLongitude: Number.isFinite(lng) ? lng : 15.0444,
    socials: { facebook: url("facebook"), x: url("x"), youtube: url("youtube"), instagram: url("instagram"), linkedin: url("linkedin") },
  };
  await prisma.setting.upsert({ where: { key: "site" }, update: { value }, create: { key: "site", value } });
  await audit(user.id, "update", "Paramètres", "Coordonnées");
  refresh();
  return { ok: true, message: "Coordonnées enregistrées." };
}

export async function saveStatsSettings(_: AdminState, fd: FormData): Promise<AdminState> {
  const user = await requirePermission("settings");
  const items: { value: number; suffix: string; label: string; source: string }[] = [];
  for (let i = 0; i < 4; i++) {
    const label = s(fd, `label${i}`, 80);
    const v = Number.parseInt(s(fd, `value${i}`), 10);
    if (!label) continue;
    if (!Number.isFinite(v)) return { ok: false, message: `Valeur numérique manquante pour « ${label} ».` };
    items.push({ value: v, suffix: s(fd, `suffix${i}`, 6), label, source: s(fd, `source${i}`, 120) });
  }
  await prisma.setting.upsert({ where: { key: "stats" }, update: { value: { items } }, create: { key: "stats", value: { items } } });
  await audit(user.id, "update", "Paramètres", "Chiffres clés");
  refresh();
  return { ok: true, message: "Chiffres clés enregistrés." };
}

export async function saveMayorSettings(_: AdminState, fd: FormData): Promise<AdminState> {
  const user = await requirePermission("mayor");
  let portrait = s(fd, "portrait", 300);
  const file = fd.get("portrait__file");
  if (file instanceof File && file.size > 0) {
    try { portrait = (await saveImage(file)).url; } catch (e) { return { ok: false, errors: { portrait: (e as Error).message } }; }
  } else if (fd.get("portrait__remove") === "on") portrait = "";
  if (portrait && !/^\/(images|media)\//.test(portrait)) return { ok: false, errors: { portrait: "Adresse d'image invalide." } };

  const career = s(fd, "career", 4000).split("\n").map((l) => l.trim()).filter(Boolean).map((l) => {
    const [period, ...rest] = l.split("|");
    return { period: period.trim(), role: rest.join("|").trim() || period.trim() };
  });
  const priorities = s(fd, "priorities", 4000).split("\n").map((l) => l.trim()).filter(Boolean).map((l) => {
    const [title, ...rest] = l.split("|");
    return { title: title.trim(), text: rest.join("|").trim() };
  });
  const value = {
    isPlaceholder: fd.get("isPlaceholder") === "on",
    name: s(fd, "name", 160), title: s(fd, "title", 160), portrait, inOfficeSince: s(fd, "inOfficeSince", 120),
    shortBio: s(fd, "shortBio", 1000), biography: s(fd, "biography", 20000), career, vision: s(fd, "vision", 4000),
    priorities, message: s(fd, "message", 4000), signature: s(fd, "signature", 160),
  };
  if (!value.name) return { ok: false, errors: { name: "Nom requis." } };
  await prisma.setting.upsert({ where: { key: "mayor" }, update: { value }, create: { key: "mayor", value } });
  await audit(user.id, "update", "Page du Maire", value.name);
  refresh();
  return { ok: true, message: "Page du Maire mise à jour." };
}

// ---------------------------------------------------------------------------
// Utilisateurs
// ---------------------------------------------------------------------------
export async function saveUser(id: string | null, _: AdminState, fd: FormData): Promise<AdminState> {
  const me = await requirePermission("users");
  const name = s(fd, "name", 120);
  const email = s(fd, "email", 160).toLowerCase();
  const role = s(fd, "role");
  const active = fd.get("active") === "on";
  const password = String(fd.get("password") || "");
  const errors: Record<string, string> = {};
  if (name.length < 2) errors.name = "Nom requis.";
  if (!z.string().email().safeParse(email).success) errors.email = "Courriel invalide.";
  if (!(role in Role)) errors.role = "Rôle invalide.";
  if (!id || password) {
    const p = strongPassword.safeParse(password);
    if (!p.success) errors.password = p.error.issues[0].message;
  }
  if (id === me.id && (!active || role !== "SUPER_ADMIN")) errors.role = "Vous ne pouvez pas retirer vos propres droits de super-administrateur.";
  if (Object.keys(errors).length) return { ok: false, errors };
  try {
    const data = { name, email, role: role as Role, active, ...(password ? { passwordHash: await bcrypt.hash(password, 12) } : {}) };
    if (id) await prisma.user.update({ where: { id }, data });
    else await prisma.user.create({ data: { ...data, passwordHash: data.passwordHash! } });
  } catch (e) {
    if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002") return { ok: false, errors: { email: "Ce courriel est déjà utilisé." } };
    throw e;
  }
  await audit(me.id, id ? "update" : "create", "Utilisateur", email);
  redirect("/admin/utilisateurs?enregistre=1");
}

export async function deleteUser(id: string) {
  const me = await requirePermission("users");
  if (id === me.id) return;
  const u = await prisma.user.delete({ where: { id } });
  await audit(me.id, "delete", "Utilisateur", u.email);
  redirect("/admin/utilisateurs?supprime=1");
}
