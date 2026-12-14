import "server-only";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { getResource } from "./resources";
import { requirePermission } from "@/lib/auth";
import { toDateInput } from "@/lib/utils";

export async function loadResource(key: string) {
  const resource = getResource(key);
  if (!resource) notFound();
  const user = await requirePermission(resource.permission);
  return { resource, user };
}

/** Prépare les valeurs d'un enregistrement pour le formulaire (dates au format AAAA-MM-JJ). */
export function toFormValues(fields: { name: string; type: string }[], row: Record<string, unknown> | null) {
  const values: Record<string, string | boolean | number | null> = {};
  for (const f of fields) {
    const v = row?.[f.name];
    if (f.type === "date") values[f.name] = v ? toDateInput(v as Date) : "";
    else values[f.name] = (v as string | boolean | number | null) ?? null;
  }
  return values;
}

export async function relationOptions(key: string, excludeId?: string): Promise<Record<string, { value: string; label: string }[]>> {
  if (key !== "organisation") return {};
  const units = await prisma.orgUnit.findMany({ where: excludeId ? { NOT: { id: excludeId } } : {}, orderBy: [{ type: "asc" }, { name: "asc" }], select: { id: true, name: true } });
  return { parentId: units.map((u) => ({ value: u.id, label: u.name })) };
}
