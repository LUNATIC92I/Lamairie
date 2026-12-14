import { requirePermission } from "@/lib/auth";
import { getSiteSettings, getStatsSettings } from "@/lib/settings";
import { saveSiteSettings, saveStatsSettings } from "@/lib/actions/admin";
import { ActionForm, F } from "@/components/admin/ActionForm";
import { AdminHeader } from "@/components/admin/ui";

export default async function Parametres() {
  await requirePermission("settings");
  const [site, stats] = await Promise.all([getSiteSettings(), getStatsSettings()]);
  return (
    <>
      <AdminHeader title="Coordonnées & chiffres clés" description="Informations affichées dans le pied de page, la page Contact et l'accueil." />
      <h2 className="mb-4 font-semibold text-royal">Coordonnées officielles</h2>
      <ActionForm action={saveSiteSettings}>
        <div className="grid gap-5 md:grid-cols-2">
          <label className="flex items-center gap-3 rounded-xl bg-leaf-100/60 p-4 text-sm font-semibold text-royal md:col-span-2">
            <input type="checkbox" name="isPlaceholder" defaultChecked={site.isPlaceholder} className="h-5 w-5 accent-[#124091]" />
            Coordonnées provisoires (afficher la mention sur le site)
          </label>
          <F label="Adresse" name="address" defaultValue={site.address} />
          <F label="Boîte postale" name="postalBox" defaultValue={site.postalBox} half />
          <F label="Courriel officiel" name="email" type="email" defaultValue={site.email} half />
          <F label="Téléphone principal" name="phone" defaultValue={site.phone} half />
          <F label="Téléphone secondaire" name="phoneSecondary" defaultValue={site.phoneSecondary} half />
          <F label="Horaires d'ouverture" name="hours" defaultValue={site.hours} />
          <F label="Latitude de l'Hôtel de Ville" name="mapLatitude" defaultValue={site.mapLatitude} half />
          <F label="Longitude de l'Hôtel de Ville" name="mapLongitude" defaultValue={site.mapLongitude} half />
          <p className="text-sm font-semibold text-royal md:col-span-2">Réseaux sociaux officiels (adresses https://…)</p>
          <F label="Facebook" name="facebook" defaultValue={site.socials.facebook} half />
          <F label="X (Twitter)" name="x" defaultValue={site.socials.x} half />
          <F label="YouTube" name="youtube" defaultValue={site.socials.youtube} half />
          <F label="Instagram" name="instagram" defaultValue={site.socials.instagram} half />
          <F label="LinkedIn" name="linkedin" defaultValue={site.socials.linkedin} half />
        </div>
      </ActionForm>

      <h2 className="mb-2 mt-12 font-semibold text-royal">Chiffres clés de la page d&apos;accueil</h2>
      <p className="mb-4 text-sm text-stone-700">Ne saisir que des données officielles et sourcées. Les compteurs « démarches », « projets » et « documents » sont calculés automatiquement et complètent cette liste (4 chiffres affichés au total).</p>
      <ActionForm action={saveStatsSettings}>
        <div className="space-y-4">
          {[0, 1, 2, 3].map((i) => {
            const it = stats.items[i];
            return (
              <div key={i} className="grid gap-3 rounded-xl bg-mist/60 p-4 md:grid-cols-[110px_80px_1fr_1fr]">
                <input name={`value${i}`} defaultValue={it?.value ?? ""} placeholder="Valeur" inputMode="numeric" className="field !py-2" aria-label={`Valeur ${i + 1}`} />
                <input name={`suffix${i}`} defaultValue={it?.suffix ?? ""} placeholder="Suffixe" className="field !py-2" aria-label={`Suffixe ${i + 1}`} />
                <input name={`label${i}`} defaultValue={it?.label ?? ""} placeholder="Libellé (ex. arrondissements)" className="field !py-2" aria-label={`Libellé ${i + 1}`} />
                <input name={`source${i}`} defaultValue={it?.source ?? ""} placeholder="Source" className="field !py-2" aria-label={`Source ${i + 1}`} />
              </div>
            );
          })}
        </div>
      </ActionForm>
    </>
  );
}
