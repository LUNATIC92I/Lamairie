import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { CalendarClock, MapPin, MessageSquareText } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { ServiceExplorer } from "@/components/site/ServiceExplorer";
import { Reveal } from "@/components/motion/Reveal";
import { getServices } from "@/lib/queries";
import { getSiteSettings } from "@/lib/settings";
import { options, serviceCategoryLabels } from "@/lib/labels";
import { photos } from "@/config/images";

export const metadata: Metadata = {
  title: "Services municipaux",
  description: "État civil, légalisation, autorisations, urbanisme, marchés, hygiène : toutes les démarches auprès de la Mairie de N'Djamena, avec pièces à fournir et horaires.",
  alternates: { canonical: "/services" },
};
export const revalidate = 300;

export default async function ServicesPage() {
  const [services, site] = await Promise.all([getServices(), getSiteSettings()]);
  const items = services.map((s) => ({
    slug: s.slug, title: s.title, category: s.category, categoryLabel: serviceCategoryLabels[s.category], summary: s.summary,
    keywords: s.keywords, delay: s.delay, office: s.office,
  }));

  return (
    <>
      <PageHero
        eyebrow="Services municipaux"
        title="Vos démarches auprès de la Mairie"
        intro="Retrouvez pour chaque démarche les conditions, les pièces à fournir, les horaires et le service compétent."
        image={photos.market.src}
        imageAlt={photos.market.alt}
        crumbs={[{ label: "Accueil", href: "/" }, { label: "Services municipaux" }]}
      />
      <section className="section !pt-14">
        <div className="container grid gap-14 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-8">
            <Suspense>
              <ServiceExplorer services={items} categories={options(serviceCategoryLabels)} />
            </Suspense>
          </div>
          <aside className="space-y-5 lg:col-span-4">
            <Reveal className="rounded-3xl bg-royal p-8 text-white lg:sticky lg:top-32">
              <p className="eyebrow eyebrow-light">Avant de vous déplacer</p>
              <ul className="mt-6 space-y-6 text-sm">
                <li className="flex gap-4"><CalendarClock className="h-5 w-5 shrink-0 text-leaf" /><span><strong className="block text-white">Horaires d&apos;accueil</strong><span className="text-white/70">{site.hours}</span></span></li>
                <li className="flex gap-4"><MapPin className="h-5 w-5 shrink-0 text-leaf" /><span><strong className="block text-white">Mairie d&apos;arrondissement</strong><span className="text-white/70">Les actes d&apos;état civil se demandent à la mairie de l&apos;arrondissement où l&apos;événement a été enregistré.</span></span></li>
                <li className="flex gap-4"><MessageSquareText className="h-5 w-5 shrink-0 text-leaf" /><span><strong className="block text-white">Une question ?</strong><span className="text-white/70">Les services municipaux vous répondent par écrit.</span></span></li>
              </ul>
              <Link href="/participation?type=INFORMATION" className="btn btn-leaf mt-8 w-full">Poser une question</Link>
              <p className="mt-6 text-xs text-white/50">Les informations des fiches (délais, tarifs) sont indicatives tant qu&apos;elles portent la mention « provisoire ».</p>
            </Reveal>
          </aside>
        </div>
      </section>
    </>
  );
}
