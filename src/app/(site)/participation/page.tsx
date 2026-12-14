import type { Metadata } from "next";
import Link from "next/link";
import { ClipboardCheck, Inbox, SearchCheck, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { CitizenRequestForm } from "@/components/site/CitizenRequestForm";
import { photos } from "@/config/images";

export const metadata: Metadata = {
  title: "Espace citoyen — signaler, réclamer, suggérer",
  description: "Signalez un problème de voirie, d'assainissement ou d'éclairage, déposez une réclamation ou une suggestion auprès de la Mairie de N'Djamena.",
  alternates: { canonical: "/participation" },
};

type Props = { searchParams: Promise<{ type?: string; service?: string }> };

export default async function ParticipationPage({ searchParams }: Props) {
  const sp = await searchParams;
  return (
    <>
      <PageHero
        eyebrow="Espace citoyen"
        title="Participez à l'amélioration de votre ville."
        intro="Signalements, réclamations, suggestions, questions : vos messages sont transmis directement au service compétent et reçoivent un numéro de suivi."
        image={photos.street.src}
        imageAlt={photos.street.alt}
        crumbs={[{ label: "Accueil", href: "/" }, { label: "Espace citoyen" }]}
      />
      <section className="section !pt-14">
        <div className="container grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <CitizenRequestForm defaultType={sp.type} defaultService={sp.service?.slice(0, 120)} />
          </div>
          <aside className="space-y-6 lg:col-span-4">
            <Reveal className="rounded-3xl bg-royal p-8 text-white lg:sticky lg:top-32">
              <p className="eyebrow eyebrow-light">Comment ça marche ?</p>
              <ol className="mt-6 space-y-6">
                {[
                  { I: Inbox, t: "Vous envoyez votre demande", d: "Un numéro de référence unique vous est attribué immédiatement." },
                  { I: ClipboardCheck, t: "Le service compétent l'instruit", d: "Votre demande est orientée vers la direction concernée." },
                  { I: SearchCheck, t: "Vous suivez son traitement", d: "Consultez l'état d'avancement et la réponse des services en ligne." },
                ].map(({ I, t, d }, i) => (
                  <li key={t} className="flex gap-4">
                    <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-leaf"><I className="h-5 w-5" /><span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-leaf text-[0.65rem] font-bold text-royal-950">{i + 1}</span></span>
                    <span><strong className="block">{t}</strong><span className="text-sm text-white/70">{d}</span></span>
                  </li>
                ))}
              </ol>
              <Link href="/participation/suivi" className="btn btn-leaf mt-8 w-full">Suivre une demande existante</Link>
              <p className="mt-6 flex gap-3 text-xs leading-relaxed text-white/60">
                <ShieldCheck className="h-4 w-4 shrink-0 text-leaf" />
                En cas d&apos;urgence mettant en danger des personnes, contactez directement les services de secours.
              </p>
            </Reveal>
          </aside>
        </div>
      </section>
    </>
  );
}
