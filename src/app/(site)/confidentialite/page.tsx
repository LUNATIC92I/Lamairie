import type { Metadata } from "next";
import { LegalLayout } from "@/components/ui/LegalLayout";
import { getSiteSettings } from "@/lib/settings";

export const metadata: Metadata = { title: "Politique de confidentialité", alternates: { canonical: "/confidentialite" } };

export default async function Page() {
  const site = await getSiteSettings();
  return (
    <LegalLayout title="Politique de confidentialité">
      <p>La Mairie de N&apos;Djamena attache une grande importance à la protection des données personnelles des usagers de son portail.</p>
      <h2>Données collectées</h2>
      <ul>
        <li><strong>Formulaires citoyens</strong> (réclamations, signalements, contact) : nom, adresse électronique, téléphone facultatif, localisation éventuelle et contenu du message.</li>
        <li><strong>Lettre d&apos;information</strong> : adresse électronique uniquement.</li>
      </ul>
      <p>Aucune donnée n&apos;est collectée à votre insu. Le portail n&apos;utilise pas de traceurs publicitaires ; il dépose uniquement un cookie technique de session pour les agents connectés à l&apos;administration.</p>
      <h2>Finalités</h2>
      <p>Les données servent exclusivement à traiter votre demande, à vous en communiquer le suivi et, si vous y avez consenti, à vous adresser la lettre d&apos;information municipale.</p>
      <h2>Destinataires</h2>
      <p>Seuls les agents habilités de la Mairie, selon leurs attributions, ont accès à vos données. Elles ne sont ni vendues ni cédées à des tiers.</p>
      <h2>Durée de conservation</h2>
      <p>Les demandes sont conservées pendant la durée nécessaire à leur traitement puis archivées [durée à préciser par la Mairie]. Les adresses de la lettre d&apos;information sont conservées jusqu&apos;à votre désinscription.</p>
      <h2>Vos droits</h2>
      <p>Vous pouvez demander l&apos;accès, la rectification ou la suppression de vos données en écrivant à <a href={`mailto:${site.email}`}>{site.email}</a>, conformément à la législation tchadienne relative à la protection des données à caractère personnel.</p>
      <h2>Sécurité</h2>
      <p>Les échanges sont chiffrés (HTTPS), les accès à l&apos;administration sont protégés par authentification et journalisés.</p>
    </LegalLayout>
  );
}
