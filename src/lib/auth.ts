import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "./db";
import { SESSION_COOKIE, verifySession } from "./session";
import { can, type Permission } from "./permissions";

export async function getCurrentUser() {
  const store = await cookies();
  const session = await verifySession(store.get(SESSION_COOKIE)?.value);
  if (!session) return null;
  const user = await prisma.user.findUnique({
    where: { id: session.sub },
    select: { id: true, name: true, email: true, role: true, active: true },
  });
  if (!user || !user.active) return null;
  return user;
}

/** À appeler en tête de chaque page et action d'administration. */
export async function requirePermission(perm: Permission) {
  const user = await getCurrentUser();
  if (!user) redirect("/admin/connexion");
  if (!can(user.role, perm)) redirect("/admin?refus=1");
  return user;
}

export async function audit(userId: string | null, action: string, entity: string, label?: string) {
  try {
    await prisma.auditLog.create({ data: { userId, action, entity, label: label?.slice(0, 180) } });
  } catch {
    /* journalisation non bloquante */
  }
}
