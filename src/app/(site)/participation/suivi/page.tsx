import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { TrackForm } from "@/components/site/TrackForm";
import { requestTypeLabels } from "@/lib/labels";
import { photos } from "@/config/images";

export const metadata: Metadata = {
  title: "Suivre une demande",
  description: "Consultez l'état de traitement de votre réclamation ou signalement grâce à votre numéro de référence.",
  alternates: { canonical: "/participation/suivi" },
};

type Props = { searchParams: Promise<{ ref?: string }> };

export default async function SuiviPage({ searchParams }: Props) {
  const { ref } = await searchParams;
  return (
    <>
      <PageHero
        eyebrow="Espace citoyen"
        title="Suivre une demande"
        intro="Retrouvez l'état d'avancement de votre réclamation, signalement ou demande d'information."
        image={photos.avenue.src}
        crumbs={[{ label: "Accueil", href: "/" }, { label: "Espace citoyen", href: "/participation" }, { label: "Suivi" }]}
      />
      <section className="section !pt-14">
        <div className="container">
          <TrackForm defaultRef={ref?.slice(0, 20)} typeLabels={requestTypeLabels} />
        </div>
      </section>
    </>
  );
}
