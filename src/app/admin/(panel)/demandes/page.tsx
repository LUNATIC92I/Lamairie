import Link from "next/link";
import type { Prisma, RequestStatus, RequestType } from "@prisma/client";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/lib/auth";
import { requestStatusLabels, requestTypeLabels } from "@/lib/labels";
import { AdminHeader, Flash, StatusPill, tone } from "@/components/admin/ui";

type Props = { searchParams: Promise<{ statut?: string; type?: string; q?: string; supprime?: string }> };

export default async function Demandes({ searchParams }: Props) {
  await requirePermission("requests");
  const sp = await searchParams;
  const statut = sp.statut && sp.statut in requestStatusLabels ? (sp.statut as RequestStatus) : undefined;
  const type = sp.type && sp.type in requestTypeLabels ? (sp.type as RequestType) : undefined;
  const q = (sp.q || "").trim().slice(0, 80);
  const where: Prisma.CitizenRequestWhereInput = {
    ...(statut ? { status: statut } : {}),
    ...(type ? { type } : {}),
    ...(q ? { OR: [{ reference: { contains: q, mode: "insensitive" } }, { subject: { contains: q, mode: "insensitive" } }, { fullName: { contains: q, mode: "insensitive" } }, { email: { contains: q, mode: "insensitive" } }] } : {}),
  };
  const rows = await prisma.citizenRequest.findMany({ where, orderBy: { createdAt: "desc" }, take: 200 });
  return (
    <>
      <AdminHeader title="Demandes citoyennes" description="Réclamations, signalements, suggestions et messages reçus via le portail." />
      <Flash show={!!sp.supprime}>Demande supprimée.</Flash>
      <form className="mb-5 flex flex-wrap gap-3">
        <input name="q" defaultValue={q} placeholder="Référence, objet, nom, courriel…" className="field !w-auto min-w-[240px] flex-1 !py-2.5" aria-label="Rechercher" />
        <select name="statut" defaultValue={statut || ""} className="field !w-auto !py-2.5" aria-label="Statut">
          <option value="">Tous les statuts</option>
          {Object.entries(requestStatusLabels).map(([k, l]) => <option key={k} value={k}>{l}</option>)}
        </select>
        <select name="type" defaultValue={type || ""} className="field !w-auto !py-2.5" aria-label="Type">
          <option value="">Tous les types</option>
          {Object.entries(requestTypeLabels).map(([k, l]) => <option key={k} value={k}>{l}</option>)}
        </select>
        <button className="btn btn-outline !py-2.5">Filtrer</button>
      </form>
      <div className="relative overflow-x-auto rounded-2xl border border-royal/10 bg-white">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="border-b border-royal/10 bg-mist/60 text-xs uppercase tracking-wider text-stone-500">
            <tr><th className="px-4 py-3">Référence</th><th className="px-4 py-3">Objet</th><th className="px-4 py-3">Type</th><th className="px-4 py-3">Demandeur</th><th className="px-4 py-3">Reçue le</th><th className="px-4 py-3">Statut</th></tr>
          </thead>
          <tbody className="divide-y divide-royal/5">
            {rows.map((r) => (
              <tr key={r.id} className="hover:bg-mist/40">
                <td className="px-4 py-3 font-mono text-xs"><Link href={`/admin/demandes/${r.id}`} className="font-semibold text-royal hover:underline">{r.reference}</Link></td>
                <td className="max-w-[260px] truncate px-4 py-3 font-semibold text-royal"><Link href={`/admin/demandes/${r.id}`} className="hover:underline">{r.subject}</Link></td>
                <td className="px-4 py-3 text-stone-700">{requestTypeLabels[r.type]}</td>
                <td className="px-4 py-3 text-stone-700">{r.fullName}<br /><span className="text-xs text-stone-500">{r.district || ""}</span></td>
                <td className="px-4 py-3 text-stone-700">{new Intl.DateTimeFormat("fr-FR", { dateStyle: "short", timeStyle: "short", timeZone: "Africa/Ndjamena" }).format(r.createdAt)}</td>
                <td className="px-4 py-3"><StatusPill tone={tone(r.status)}>{requestStatusLabels[r.status]}</StatusPill></td>
              </tr>
            ))}
            {rows.length === 0 && <tr><td colSpan={6} className="px-4 py-12 text-center text-stone-500">Aucune demande.</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  );
}
