"use server";

import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { rateLimit } from "@/lib/rate-limit";
import { SESSION_COOKIE, SESSION_TTL, signSession } from "@/lib/session";
import { audit, getCurrentUser } from "@/lib/auth";
import { strongPassword } from "@/lib/admin/validation";

export type AuthState = { ok: boolean; message?: string };

// Hachage factice pour égaliser le temps de réponse quand le compte n'existe pas
const DUMMY_HASH = "$2b$12$aKv4TYo4fsWUfAo3.YHZmeQvzw.3bbkcktF6FsDwSX8hPjoH7Bl7e";

export async function login(_: AuthState, formData: FormData): Promise<AuthState> {
  if (!(await rateLimit("login", 8, 15 * 60_000))) return { ok: false, message: "Trop de tentatives de connexion. Réessayez dans 15 minutes." };
  const email = String(formData.get("email") || "").trim().toLowerCase();
  const password = String(formData.get("password") || "");
  if (!z.string().email().safeParse(email).success || password.length < 1) return { ok: false, message: "Identifiants invalides." };

  const user = await prisma.user.findUnique({ where: { email } });
  const valid = await bcrypt.compare(password, user?.passwordHash || DUMMY_HASH);
  if (!user || !valid || !user.active) return { ok: false, message: "Identifiants invalides ou compte désactivé." };

  const token = await signSession({ sub: user.id, role: user.role, name: user.name });
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_TTL,
  });
  await prisma.user.update({ where: { id: user.id }, data: { lastLoginAt: new Date() } });
  await audit(user.id, "login", "Session");
  redirect("/admin");
}

export async function logout() {
  (await cookies()).delete(SESSION_COOKIE);
  redirect("/admin/connexion");
}


export async function changeOwnPassword(_: AuthState, formData: FormData): Promise<AuthState> {
  const me = await getCurrentUser();
  if (!me) redirect("/admin/connexion");
  const current = String(formData.get("current") || "");
  const next = String(formData.get("next") || "");
  const confirm = String(formData.get("confirm") || "");
  const user = await prisma.user.findUniqueOrThrow({ where: { id: me.id } });
  if (!(await bcrypt.compare(current, user.passwordHash))) return { ok: false, message: "Mot de passe actuel incorrect." };
  const parsed = strongPassword.safeParse(next);
  if (!parsed.success) return { ok: false, message: parsed.error.issues[0].message };
  if (next !== confirm) return { ok: false, message: "La confirmation ne correspond pas." };
  await prisma.user.update({ where: { id: me.id }, data: { passwordHash: await bcrypt.hash(next, 12) } });
  await audit(me.id, "update", "Mot de passe");
  return { ok: true, message: "Mot de passe modifié." };
}

