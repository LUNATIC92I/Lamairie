import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Mic } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { PlaceholderTag } from "@/components/ui/Placeholder";
import { prisma } from "@/lib/db";
import { photos } from "@/config/images";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Discours & messages du Maire",
  description: "Discours officiels, déclarations et messages du Maire de la Ville de N'Djamena à la population.",
  alternates: { canonical: "/le-maire/discours" },
};
export const revalidate = 300;

export default async function DiscoursPage() {
  const items = await prisma.article.findMany({
    where: { status: "PUBLISHED", category: "DISCOURS", publishedAt: { lte: new Date() } },
    orderBy: { publishedAt: "desc" },
  });
  return (
    <>
      <PageHero
        eyebrow="Le Maire"
        title="Discours, déclarations & messages"
        intro="Les interventions officielles du Maire de la Ville de N'Djamena, publiées par le Cabinet."
        image={photos.nation.src}
        crumbs={[{ label: "Accueil", href: "/" }, { label: "Le Maire", href: "/le-maire" }, { label: "Discours" }]}
      />
      <section className="section">
        <div className="container max-w-5xl">
          <Stagger as="ol" className="divide-y divide-royal/10 border-y border-royal/10">
            {items.map((s) => (
              <StaggerItem as="li" key={s.id}>
                <Link href={`/actualites/${s.slug}`} className="group grid gap-4 py-10 md:grid-cols-[180px_1fr_auto] md:items-start">
                  <div>
                    <p className="font-serif text-2xl text-royal">{formatDate(s.publishedAt, true)}</p>
                    {s.eventPlace && <p className="mt-1 text-sm text-stone-500">{s.eventPlace}</p>}
                  </div>
                  <div>
                    <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-leaf-700"><Mic className="h-3.5 w-3.5" /> Discours {s.isPlaceholder && <PlaceholderTag label="Exemple" />}</p>
                    <h2 className="mt-2 font-serif text-2xl font-semibold text-royal transition group-hover:text-royal-700 md:text-3xl">{s.title}</h2>
                    <p className="mt-3 max-w-2xl text-stone-700">{s.excerpt}</p>
                  </div>
                  <ArrowRight className="h-6 w-6 text-leaf-600 transition group-hover:translate-x-1" />
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
          {items.length === 0 && <p className="text-stone-700">Aucun discours publié pour le moment.</p>}
        </div>
      </section>
    </>
  );
}
