import { redirect } from "next/navigation";
import { LogOut } from "lucide-react";
import { getCurrentUser } from "@/lib/auth";
import { can, type Permission } from "@/lib/permissions";
import { roleLabels } from "@/lib/labels";
import { prisma } from "@/lib/db";
import { logout } from "@/lib/actions/auth";
import { AdminNav, type AdminLink } from "@/components/admin/AdminNav";

export const dynamic = "force-dynamic";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  if (!user) redirect("/admin/connexion");
  const pending = can(user.role, "requests") ? await prisma.citizenRequest.count({ where: { status: "RECU" } }) : 0;

  const all: (AdminLink & { perm: Permission })[] = [
    { href: "/admin", label: "Tableau de bord", icon: "LayoutDashboard", group: "Pilotage", perm: "dashboard" },
    { href: "/admin/demandes", label: "Demandes citoyennes", icon: "Inbox", group: "Pilotage", perm: "requests", badge: pending },
    { href: "/admin/contenus/actualites", label: "Actualités", icon: "Newspaper", group: "Contenus", perm: "articles" },
    { href: "/admin/contenus/publications", label: "Publications", icon: "FileText", group: "Contenus", perm: "publications" },
    { href: "/admin/contenus/projets", label: "Projets", icon: "HardHat", group: "Contenus", perm: "projects" },
    { href: "/admin/contenus/services", label: "Services municipaux", icon: "ConciergeBell", group: "Contenus", perm: "services" },
    { href: "/admin/contenus/galerie", label: "Galerie", icon: "Images", group: "Contenus", perm: "gallery" },
    { href: "/admin/maire", label: "Le Maire", icon: "UserRound", group: "Institution", perm: "mayor" },
    { href: "/admin/contenus/organisation", label: "Organigramme", icon: "Network", group: "Institution", perm: "organisation" },
    { href: "/admin/parametres", label: "Coordonnées & chiffres", icon: "Settings", group: "Institution", perm: "settings" },
    { href: "/admin/newsletter", label: "Lettre d'information", icon: "Mail", group: "Institution", perm: "newsletter" },
    { href: "/admin/utilisateurs", label: "Utilisateurs & rôles", icon: "Users", group: "Sécurité", perm: "users" },
    { href: "/admin/compte", label: "Mon mot de passe", icon: "KeyRound", group: "Sécurité", perm: "dashboard" },
  ];
  const links = all.filter((l) => can(user.role, l.perm)).map(({ perm: _p, ...l }) => l);

  return (
    <div className="lg:pl-72">
      <AdminNav links={links} user={{ name: user.name, roleLabel: roleLabels[user.role] }} />
      <div className="flex items-center justify-end gap-4 border-b border-royal/10 bg-white px-6 py-3">
        <form action={logout}>
          <button className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-royal transition hover:bg-mist"><LogOut className="h-4 w-4" /> Se déconnecter</button>
        </form>
      </div>
      <main className="mx-auto max-w-6xl px-4 py-8 md:px-8 md:py-10">{children}</main>
    </div>
  );
}
