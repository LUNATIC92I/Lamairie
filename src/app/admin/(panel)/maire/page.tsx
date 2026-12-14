import { requirePermission } from "@/lib/auth";
import { getMayorSettings } from "@/lib/settings";
import { saveMayorSettings } from "@/lib/actions/admin";
import { ActionForm, F } from "@/components/admin/ActionForm";
import { AdminHeader } from "@/components/admin/ui";

export default async function MaireAdmin() {
  await requirePermission("mayor");
  const m = await getMayorSettings();
  return (
    <>
      <AdminHeader title="Page du Maire" description="Portrait, biographie, parcours, vision et message à la population. Les discours se publient dans Actualités (catégorie « Discours »)." />
      <ActionForm action={saveMayorSettings}>
        <div className="grid gap-5 md:grid-cols-2">
          <label className="flex items-center gap-3 rounded-xl bg-leaf-100/60 p-4 text-sm font-semibold text-royal md:col-span-2">
            <input type="checkbox" name="isPlaceholder" defaultChecked={m.isPlaceholder} className="h-5 w-5 accent-[#124091]" />
            Informations provisoires (afficher la mention « en attente de validation »)
          </label>
          <F label="Nom complet" name="name" defaultValue={m.name} half required />
          <F label="Fonction" name="title" defaultValue={m.title} half />
          <F label="En fonction depuis" name="inOfficeSince" defaultValue={m.inOfficeSince} half />
          <F label="Signature du message" name="signature" defaultValue={m.signature} half />
          <div className="md:col-span-2">
            <label className="field-label" htmlFor="portrait">Portrait officiel</label>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {m.portrait && <img src={m.portrait} alt="" className="h-24 w-20 rounded-lg object-cover" />}
              <input type="file" name="portrait__file" accept="image/jpeg,image/png,image/webp" className="text-sm file:mr-4 file:rounded-lg file:border-0 file:bg-royal file:px-4 file:py-2 file:font-semibold file:text-white" />
              <input id="portrait" name="portrait" defaultValue={m.portrait} placeholder="/media/… (optionnel)" className="field !py-2 text-sm sm:max-w-xs" />
              {m.portrait && <label className="text-xs"><input type="checkbox" name="portrait__remove" /> Retirer</label>}
            </div>
          </div>
          <F label="Présentation courte" name="shortBio" defaultValue={m.shortBio} textarea />
          <F label="Biographie (Markdown)" name="biography" defaultValue={m.biography} textarea rows={10} />
          <F label="Parcours administratif et politique" name="career" defaultValue={m.career.map((c) => `${c.period} | ${c.role}`).join("\n")} textarea rows={6} help="Une étape par ligne, au format : Période | Fonction" />
          <F label="Vision pour N'Djamena" name="vision" defaultValue={m.vision} textarea rows={5} />
          <F label="Axes prioritaires" name="priorities" defaultValue={m.priorities.map((p) => `${p.title} | ${p.text}`).join("\n")} textarea rows={5} help="Un axe par ligne, au format : Titre | Description" />
          <F label="Message à la population" name="message" defaultValue={m.message} textarea rows={5} />
        </div>
      </ActionForm>
    </>
  );
}
