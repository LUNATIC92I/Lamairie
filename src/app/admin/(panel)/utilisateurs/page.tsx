import Link from "next/link";
import { Plus } from "lucide-react";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/lib/auth";
import { roleLabels } from "@/lib/labels";
import { permissions } from "@/lib/permissions";
import { AdminHeader, Card, Flash, StatusPill } from "@/components/admin/ui";

const permLabels: Record<string, string> = {
  articles: "Actualités", publications: "Publications", projects: "Projets", gallery: "Galerie", services: "Services", organisation: "Organigramme",
  mayor: "Page du Maire", settings: "Paramètres", requests: "Demandes citoyennes", newsletter: "Newsletter", users: "Utilisateurs",
};

export default async function Utilisateurs({ searchParams }: { searchParams: Promise<{ enregistre?: string; supprime?: string }> }) {
  await requirePermission("users");
  const sp = await searchParams;
  const users = await prisma.user.findMany({ orderBy: [{ role: "asc" }, { name: "asc" }] });
  return (
    <>
      <AdminHeader title="Utilisateurs & rôles" description="Comptes des agents habilités à administrer le portail." actions={<Link href="/admin/utilisateurs/nouveau" className="btn btn-royal !py-2.5"><Plus className="h-4 w-4" /> Nouvel utilisateur</Link>} />
      <Flash show={!!sp.enregistre}>Utilisateur enregistré.</Flash>
      <Flash show={!!sp.supprime}>Utilisateur supprimé.</Flash>
      <div className="relative overflow-x-auto rounded-2xl border border-royal/10 bg-white">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b border-royal/10 bg-mist/60 text-xs uppercase tracking-wider text-stone-500">
            <tr><th className="px-4 py-3">Nom</th><th className="px-4 py-3">Courriel</th><th className="px-4 py-3">Rôle</th><th className="px-4 py-3">État</th><th className="px-4 py-3">Dernière connexion</th></tr>
          </thead>
          <tbody className="divide-y divide-royal/5">
            {users.map((u) => (
              <tr key={u.id} className="hover:bg-mist/40">
                <td className="px-4 py-3 font-semibold text-royal"><Link href={`/admin/utilisateurs/${u.id}`} className="hover:underline">{u.name}</Link></td>
                <td className="px-4 py-3 text-stone-700">{u.email}</td>
                <td className="px-4 py-3 text-stone-700">{roleLabels[u.role]}</td>
                <td className="px-4 py-3">{u.active ? <StatusPill tone="green">Actif</StatusPill> : <StatusPill tone="red">Désactivé</StatusPill>}</td>
                <td className="px-4 py-3 text-stone-500">{u.lastLoginAt ? new Intl.DateTimeFormat("fr-FR", { dateStyle: "short", timeStyle: "short", timeZone: "Africa/Ndjamena" }).format(u.lastLoginAt) : "Jamais"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Card className="mt-8">
        <h2 className="font-semibold text-royal">Matrice des permissions</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] text-sm">
            <thead><tr className="text-left text-xs uppercase tracking-wider text-stone-500"><th className="py-2">Rubrique</th>{Object.values(roleLabels).map((l) => <th key={l} className="py-2 text-center">{l.split(" ")[0]}</th>)}</tr></thead>
            <tbody className="divide-y divide-royal/5">
              {Object.entries(permissions).filter(([k]) => k !== "dashboard").map(([k, roles]) => (
                <tr key={k}><td className="py-2 text-stone-700">{permLabels[k]}</td>{Object.keys(roleLabels).map((r) => <td key={r} className="py-2 text-center">{(roles as string[]).includes(r) ? "✓" : <span className="text-stone-300">—</span>}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  );
}
