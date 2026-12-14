"use server";

import { z } from "zod";
import { randomInt } from "node:crypto";
import { prisma } from "@/lib/db";
import { rateLimit } from "@/lib/rate-limit";
import { RequestType } from "@prisma/client";

export type FormState = {
  ok: boolean;
  message?: string;
  errors?: Record<string, string>;
  reference?: string;
};

const clean = (v: FormDataEntryValue | null) => (typeof v === "string" ? v.trim() : "");

function zodErrors(err: z.ZodError) {
  const errors: Record<string, string> = {};
  for (const issue of err.issues) {
    const k = String(issue.path[0]);
    if (!errors[k]) errors[k] = issue.message;
  }
  return errors;
}

// ---------------------------------------------------------------------------
// Newsletter
// ---------------------------------------------------------------------------
export async function subscribeNewsletter(_: FormState, formData: FormData): Promise<FormState> {
  if (clean(formData.get("website"))) return { ok: true, message: "Merci, votre inscription est enregistrée." }; // pot de miel
  if (!(await rateLimit("newsletter", 5, 60_000))) return { ok: false, message: "Trop de tentatives. Réessayez dans une minute." };
  const parsed = z.string().email("Adresse électronique invalide.").max(160).safeParse(clean(formData.get("email")).toLowerCase());
  if (!parsed.success) return { ok: false, errors: { email: parsed.error.issues[0].message } };
  if (formData.get("consent") !== "on") return { ok: false, errors: { consent: "Votre consentement est requis." } };
  await prisma.newsletterSubscriber.upsert({ where: { email: parsed.data }, update: {}, create: { email: parsed.data } });
  return { ok: true, message: "Merci ! Votre inscription à la lettre d'information est enregistrée." };
}

// ---------------------------------------------------------------------------
// Demandes citoyennes (réclamations, signalements, contact)
// ---------------------------------------------------------------------------
const requestSchema = z.object({
  type: z.nativeEnum(RequestType, { errorMap: () => ({ message: "Choisissez le type de demande." }) }),
  subject: z.string().min(4, "Indiquez un objet (4 caractères minimum).").max(160),
  message: z.string().min(20, "Décrivez votre demande (20 caractères minimum).").max(5000),
  fullName: z.string().min(2, "Indiquez vos nom et prénom.").max(120),
  email: z.string().email("Adresse électronique invalide.").max(160),
  phone: z.string().max(30).regex(/^[0-9+\s().-]*$/, "Numéro de téléphone invalide.").optional().or(z.literal("")),
  district: z.string().max(60).optional().or(z.literal("")),
  address: z.string().max(240).optional().or(z.literal("")),
  targetService: z.string().max(120).optional().or(z.literal("")),
});

const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
function makeReference() {
  let s = "";
  for (let i = 0; i < 6; i++) s += ALPHABET[randomInt(ALPHABET.length)];
  return `MDN-${new Date().getFullYear()}-${s}`;
}

export async function submitCitizenRequest(_: FormState, formData: FormData): Promise<FormState> {
  if (clean(formData.get("website"))) return { ok: true, message: "Demande transmise." };
  if (!(await rateLimit("request", 6, 10 * 60_000)))
    return { ok: false, message: "Vous avez envoyé plusieurs demandes en peu de temps. Merci de patienter quelques minutes." };
  if (formData.get("consent") !== "on") return { ok: false, errors: { consent: "Vous devez accepter le traitement de vos données pour envoyer la demande." } };

  const raw = Object.fromEntries(
    ["type", "subject", "message", "fullName", "email", "phone", "district", "address", "targetService"].map((k) => [k, clean(formData.get(k))]),
  );
  const parsed = requestSchema.safeParse(raw);
  if (!parsed.success) return { ok: false, errors: zodErrors(parsed.error), message: "Certains champs doivent être corrigés." };

  const d = parsed.data;
  let reference = makeReference();
  for (let i = 0; i < 5; i++) {
    const exists = await prisma.citizenRequest.findUnique({ where: { reference } });
    if (!exists) break;
    reference = makeReference();
  }
  await prisma.citizenRequest.create({
    data: {
      reference,
      type: d.type,
      subject: d.subject,
      message: d.message,
      fullName: d.fullName,
      email: d.email.toLowerCase(),
      phone: d.phone || null,
      district: d.district || null,
      address: d.address || null,
      targetService: d.targetService || null,
    },
  });
  return { ok: true, reference, message: "Votre demande a bien été transmise aux services municipaux." };
}

// ---------------------------------------------------------------------------
// Suivi d'une demande (référence + adresse électronique, pour éviter l'énumération)
// ---------------------------------------------------------------------------
export type TrackState = {
  ok: boolean;
  message?: string;
  result?: { reference: string; type: string; status: string; subject: string; createdAt: string; updatedAt: string; publicResponse: string | null };
};

export async function trackRequest(_: TrackState, formData: FormData): Promise<TrackState> {
  if (!(await rateLimit("track", 15, 10 * 60_000))) return { ok: false, message: "Trop de tentatives. Réessayez dans quelques minutes." };
  const reference = clean(formData.get("reference")).toUpperCase();
  const email = clean(formData.get("email")).toLowerCase();
  if (!/^MDN-\d{4}-[A-Z0-9]{6}$/.test(reference)) return { ok: false, message: "Le numéro de référence doit avoir la forme MDN-2026-ABC123." };
  if (!z.string().email().safeParse(email).success) return { ok: false, message: "Adresse électronique invalide." };
  const r = await prisma.citizenRequest.findUnique({ where: { reference } });
  if (!r || r.email !== email) return { ok: false, message: "Aucune demande ne correspond à ce numéro et à cette adresse électronique." };
  return {
    ok: true,
    result: {
      reference: r.reference, type: r.type, status: r.status, subject: r.subject,
      createdAt: r.createdAt.toISOString(), updatedAt: r.updatedAt.toISOString(), publicResponse: r.publicResponse,
    },
  };
}
