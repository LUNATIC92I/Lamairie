import type { Metadata } from "next";
import { LegalLayout } from "@/components/ui/LegalLayout";

export const metadata: Metadata = { title: "Accessibilité", alternates: { canonical: "/accessibilite" } };

export default function Page() {
  return (
    <LegalLayout title="Accessibilité" eyebrow="Engagement">
      <p>Le portail de la Mairie de N&apos;Djamena est conçu pour être utilisable par tous, conformément aux recommandations internationales WCAG 2.1 (niveau AA visé).</p>
      <h2>Mesures mises en œuvre</h2>
      <ul>
        <li>Structure sémantique (titres hiérarchisés, repères de navigation, fil d&apos;Ariane).</li>
        <li>Lien d&apos;évitement « Aller au contenu principal » et navigation complète au clavier.</li>
        <li>Contrastes de couleurs vérifiés et textes redimensionnables.</li>
        <li>Textes alternatifs pour les images informatives.</li>
        <li>Respect du réglage « réduire les animations » de votre appareil.</li>
        <li>Formulaires avec étiquettes explicites et messages d&apos;erreur annoncés.</li>
      </ul>
      <h2>Signaler une difficulté</h2>
      <p>Si vous rencontrez un obstacle, signalez-le via le <a href="/contact">formulaire de contact</a> : nous vous apporterons l&apos;information par un autre moyen et corrigerons le problème.</p>
    </LegalLayout>
  );
}
