import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { can } from "@/lib/permissions";

export async function GET() {
  const user = await getCurrentUser();
  if (!user || !can(user.role, "newsletter")) return new Response("Accès refusé", { status: 403 });
  const subs = await prisma.newsletterSubscriber.findMany({ orderBy: { createdAt: "asc" } });
  // Neutralise les formules (injection CSV)
  const safe = (v: string) => (/^[=+\-@]/.test(v) ? `'${v}` : v).replace(/"/g, '""');
  const csv = ["email;date_inscription", ...subs.map((s) => `"${safe(s.email)}";"${s.createdAt.toISOString()}"`)].join("\n");
  return new Response("﻿" + csv, {
    headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="abonnes-newsletter-${new Date().toISOString().slice(0, 10)}.csv"` },
  });
}
