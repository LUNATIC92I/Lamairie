import type { Role } from "@prisma/client";

/** Rubriques de l'administration et rôles autorisés. */
export const permissions = {
  dashboard: ["SUPER_ADMIN", "ADMIN", "EDITOR", "AGENT"],
  articles: ["SUPER_ADMIN", "ADMIN", "EDITOR"],
  publications: ["SUPER_ADMIN", "ADMIN", "EDITOR"],
  projects: ["SUPER_ADMIN", "ADMIN", "EDITOR"],
  gallery: ["SUPER_ADMIN", "ADMIN", "EDITOR"],
  services: ["SUPER_ADMIN", "ADMIN", "AGENT"],
  organisation: ["SUPER_ADMIN", "ADMIN"],
  mayor: ["SUPER_ADMIN", "ADMIN", "EDITOR"],
  settings: ["SUPER_ADMIN", "ADMIN"],
  requests: ["SUPER_ADMIN", "ADMIN", "AGENT"],
  newsletter: ["SUPER_ADMIN", "ADMIN", "EDITOR"],
  users: ["SUPER_ADMIN"],
} satisfies Record<string, Role[]>;

export type Permission = keyof typeof permissions;

export function can(role: string | undefined, perm: Permission) {
  return !!role && (permissions[perm] as string[]).includes(role);
}
