import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { OrgChart } from "@/components/site/OrgChart";
import { PlaceholderNotice } from "@/components/ui/Placeholder";
import { getOrgUnits } from "@/lib/queries";
import { orgUnitTypeLabels } from "@/lib/labels";
import { photos } from "@/config/images";

export const metadata: Metadata = {
  title: "Organigramme",
  description: "Organigramme interactif de l'administration municipale de N'Djamena : exécutif, conseil, directions, services et mairies d'arrondissement.",
  alternates: { canonical: "/municipalite/organigramme" },
};
export const revalidate = 600;

export default async function OrganigrammePage() {
  const units = await getOrgUnits();
  const nodes = units.map((u) => ({
    id: u.id, name: u.name, type: u.type, typeLabel: orgUnitTypeLabels[u.type], headName: u.headName, headTitle: u.headTitle,
    description: u.description, missions: u.missions, phone: u.phone, email: u.email, parentId: u.parentId,
  }));
  return (
    <>
      <PageHero
        eyebrow="Organisation"
        title="Organigramme de l'administration municipale"
        intro="Cliquez sur une entité pour afficher ses missions et ses coordonnées ; dépliez une direction pour découvrir ses services."
        image={photos.avenue.src}
        imageAlt={photos.avenue.alt}
        crumbs={[{ label: "Accueil", href: "/" }, { label: "La Municipalité", href: "/municipalite" }, { label: "Organigramme" }]}
      />
      <section className="section bg-weave">
        <div className="container">
          <OrgChart nodes={nodes} />
          <PlaceholderNotice className="mx-auto mt-16 max-w-3xl">
            Structure présentée à titre provisoire. Les intitulés exacts des directions, les noms des responsables et les
            coordonnées sont administrables et doivent être validés par le Secrétariat général de la Mairie.
          </PlaceholderNotice>
        </div>
      </section>
    </>
  );
}
