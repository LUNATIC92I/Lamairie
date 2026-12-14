import { notFound } from "next/navigation";
import { Mail, MapPin, Phone, User } from "lucide-react";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/lib/auth";
import { requestStatusLabels, requestTypeLabels } from "@/lib/labels";
import { deleteCitizenRequest, updateCitizenRequest } from "@/lib/actions/admin";
import { ActionForm } from "@/components/admin/ActionForm";
import { DeleteForm } from "@/components/admin/ConfirmButton";
import { AdminHeader, Card, StatusPill, tone } from "@/components/admin/ui";

export default async function Demande({ params }: { params: Promise<{ id: string }> }) {
  const user = await requirePermission("requests");
  const { id } = await params;
  const r = await prisma.citizenRequest.findUnique({ where: { id } });
  if (!r) notFound();
  const dt = new Intl.DateTimeFormat("fr-FR", { dateStyle: "long", timeStyle: "short", timeZone: "Africa/Ndjamena" });
  return (
    <>
      <AdminHeader
        title={r.subject}
        description={`${r.reference} · ${requestTypeLabels[r.type]} · reçue le ${dt.format(r.createdAt)}`}
        back="/admin/demandes"
        actions={user.role === "SUPER_ADMIN" || user.role === "ADMIN" ? <DeleteForm action={deleteCitizenRequest.bind(null, r.id)} /> : undefined}
      />
      <div className="grid gap-6 lg:grid-cols-5">
        <div className="space-y-6 lg:col-span-3">
          <Card>
            <div className="flex items-center justify-between"><h2 className="font-semibold text-royal">Message du citoyen</h2><StatusPill tone={tone(r.status)}>{requestStatusLabels[r.status]}</StatusPill></div>
            <p className="mt-4 whitespace-pre-line leading-relaxed text-stone-700">{r.message}</p>
            {r.targetService && <p className="mt-4 text-sm text-stone-500">Service visé : <strong className="text-royal">{r.targetService}</strong></p>}
          </Card>
          <ActionForm action={updateCitizenRequest.bind(null, r.id)}>
            <h2 className="mb-5 font-semibold text-royal">Traitement</h2>
            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label htmlFor="status" className="field-label">Statut</label>
                <select id="status" name="status" defaultValue={r.status} className="field">
                  {Object.entries(requestStatusLabels).map(([k, l]) => <option key={k} value={k}>{l}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="targetService" className="field-label">Service en charge</label>
                <input id="targetService" name="targetService" defaultValue={r.targetService || ""} className="field" />
              </div>
              <div className="md:col-span-2">
                <label htmlFor="publicResponse" className="field-label">Réponse visible par le citoyen</label>
                <textarea id="publicResponse" name="publicResponse" defaultValue={r.publicResponse || ""} rows={5} className="field" />
                <p className="mt-1.5 text-xs text-stone-500">Affichée sur la page de suivi (référence + courriel).</p>
              </div>
              <div className="md:col-span-2">
                <label htmlFor="internalNote" className="field-label">Note interne</label>
                <textarea id="internalNote" name="internalNote" defaultValue={r.internalNote || ""} rows={3} className="field bg-mist" />
                <p className="mt-1.5 text-xs text-stone-500">Jamais visible par le public.</p>
              </div>
            </div>
          </ActionForm>
        </div>
        <Card className="h-fit lg:col-span-2">
          <h2 className="font-semibold text-royal">Demandeur</h2>
          <ul className="mt-4 space-y-3 text-sm text-stone-700">
            <li className="flex gap-3"><User className="h-4 w-4 text-leaf-600" />{r.fullName}</li>
            <li className="flex gap-3"><Mail className="h-4 w-4 text-leaf-600" /><a href={`mailto:${r.email}?subject=${encodeURIComponent(`Votre demande ${r.reference}`)}`} className="underline">{r.email}</a></li>
            {r.phone && <li className="flex gap-3"><Phone className="h-4 w-4 text-leaf-600" />{r.phone}</li>}
            {(r.district || r.address) && <li className="flex gap-3"><MapPin className="h-4 w-4 text-leaf-600" />{[r.address, r.district].filter(Boolean).join(" — ")}</li>}
          </ul>
          <p className="mt-6 text-xs text-stone-500">Dernière mise à jour : {dt.format(r.updatedAt)}</p>
        </Card>
      </div>
    </>
  );
}
