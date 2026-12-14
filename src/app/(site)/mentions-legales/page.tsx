import type { Metadata } from "next";
import { LegalLayout } from "@/components/ui/LegalLayout";
import { PlaceholderNotice } from "@/components/ui/Placeholder";
import { getSiteSettings } from "@/lib/settings";
import { brand } from "@/config/site";

export const metadata: Metadata = { title: "Mentions légales", alternates: { canonical: "/mentions-legales" } };

export default async function Page() {
  const site = await getSiteSettings();
  return (
    <LegalLayout title="Mentions légales">
      <PlaceholderNotice className="not-prose mb-10">Les éléments entre crochets doivent être complétés par les services juridiques de la Mairie.</PlaceholderNotice>
      <h2>Éditeur du site</h2>
      <p><strong>{brand.officialName}</strong><br />{site.address}<br />{site.postalBox}<br />Téléphone : {site.phone}<br />Courriel : {site.email}</p>
      <p><strong>Directeur de la publication :</strong> le Maire de la Ville de N&apos;Djamena.<br /><strong>Responsable éditorial :</strong> Direction de la communication [à préciser].</p>
      <h2>Hébergement</h2>
      <p>[Nom, adresse et coordonnées de l&apos;hébergeur à compléter.]</p>
      <h2>Propriété intellectuelle</h2>
      <p>L&apos;emblème de la Commune de la Ville de N&apos;Djamena, les textes et documents officiels publiés sur ce portail sont la propriété de la Commune. Toute reproduction de l&apos;emblème à des fins commerciales ou susceptible de créer une confusion avec la communication officielle de la Mairie est interdite.</p>
      <p>Les photographies issues de banques d&apos;images libres sont utilisées conformément à leur licence ; leurs auteurs sont cités sur la page <a href="/credits">Crédits photographiques</a>.</p>
      <h2>Responsabilité</h2>
      <p>La Mairie s&apos;efforce d&apos;assurer l&apos;exactitude des informations diffusées. Les contenus signalés comme « provisoires » ou « exemples » ont une valeur illustrative et ne constituent pas une information officielle.</p>
      <h2>Liens externes</h2>
      <p>Les liens vers des sites tiers sont fournis à titre d&apos;information ; la Mairie n&apos;exerce aucun contrôle sur leur contenu.</p>
    </LegalLayout>
  );
}
