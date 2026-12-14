import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Quote } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { PlaceholderNotice, PlaceholderTag } from "@/components/ui/Placeholder";
import { Markdown } from "@/lib/markdown";
import { getMayorSettings } from "@/lib/settings";
import { prisma } from "@/lib/db";
import { photos } from "@/config/images";
import { formatDate } from "@/lib/utils";
import { articleCategoryLabels } from "@/lib/labels";

export const metadata: Metadata = {
  title: "Le Maire",
  description: "Le Maire de la Ville de N'Djamena : biographie, parcours, vision pour la capitale, discours et messages à la population.",
  alternates: { canonical: "/le-maire" },
};
export const revalidate = 300;

export default async function MairePage() {
  const mayor = await getMayorSettings();
  const speeches = await prisma.article.findMany({
    where: { status: "PUBLISHED", category: { in: ["DISCOURS", "COMMUNIQUE"] }, publishedAt: { lte: new Date() } },
    orderBy: { publishedAt: "desc" },
    take: 4,
  });

  return (
    <>
      <PageHero
        eyebrow="Le Maire de la Ville"
        title={mayor.name}
        intro={mayor.title}
        image={photos.nation.src}
        imageAlt={photos.nation.alt}
        crumbs={[{ label: "Accueil", href: "/" }, { label: "Le Maire" }]}
      >
        {mayor.isPlaceholder && <PlaceholderTag className="mt-6 !border-amber-100/50 !bg-amber-100/15 !text-amber-100" label="Biographie officielle en attente" />}
      </PageHero>

      <section id="biographie" className="section">
        <div className="container grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="relative lg:sticky lg:top-32">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-royal">
                {mayor.portrait ? (
                  <Image src={mayor.portrait} alt={`Portrait officiel de ${mayor.name}`} fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center gap-4 p-10 text-center">
                    <svg viewBox="0 0 120 120" className="h-28 w-28 text-white/20" aria-hidden><circle cx="60" cy="44" r="22" fill="currentColor" /><path d="M18 112c4-26 21-40 42-40s38 14 42 40" fill="currentColor" /></svg>
                    <p className="font-serif text-lg italic text-white/70">Portrait officiel du Maire</p>
                    <PlaceholderTag label="Photographie à fournir" />
                  </div>
                )}
              </div>
              <div className="absolute -bottom-6 left-6 right-6 rounded-2xl bg-white p-5 shadow-lift">
                <p className="text-xs font-bold uppercase tracking-label text-leaf-700">En fonction depuis</p>
                <p className="mt-1 font-semibold text-royal">{mayor.inOfficeSince}</p>
              </div>
            </div>
          </Reveal>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="eyebrow">Biographie</p>
            <Reveal className="mt-6">
              <p className="font-serif text-2xl leading-snug text-royal">{mayor.shortBio}</p>
            </Reveal>
            <Reveal delay={0.1} className="prose-mairie mt-8">
              <Markdown source={mayor.biography} />
            </Reveal>

            <h2 className="mt-16 font-serif text-3xl font-semibold text-royal">Parcours administratif et politique</h2>
            <Stagger as="ol" className="mt-8 border-l border-leaf/50">
              {mayor.career.map((c, i) => (
                <StaggerItem as="li" key={i} className="relative pb-8 pl-8 last:pb-0">
                  <span className="absolute -left-[5px] top-2 h-[9px] w-[9px] rounded-full bg-leaf" aria-hidden />
                  <p className="text-sm font-bold uppercase tracking-wider text-leaf-700">{c.period}</p>
                  <p className="mt-1 text-lg text-royal">{c.role}</p>
                </StaggerItem>
              ))}
            </Stagger>
            {mayor.isPlaceholder && (
              <PlaceholderNotice className="mt-10">
                Conformément aux règles éditoriales du portail, aucune information biographique ou politique n&apos;est publiée
                avant validation officielle. Le Cabinet du Maire peut compléter cette page depuis l&apos;administration
                (rubrique « Le Maire »).
              </PlaceholderNotice>
            )}
          </div>
        </div>
      </section>

      <section id="vision" className="relative overflow-hidden bg-royal-950 py-24 text-white md:py-32">
        <div className="absolute inset-0 bg-weave-light opacity-40" aria-hidden />
        <div className="container relative">
          <SectionHeading light eyebrow="Vision" title="Une vision pour N'Djamena." />
          <Reveal className="mt-8 max-w-3xl text-xl leading-relaxed text-white/80">{mayor.vision}</Reveal>
          <Stagger className="mt-16 grid gap-px overflow-hidden rounded-3xl bg-white/10 md:grid-cols-2 lg:grid-cols-4">
            {mayor.priorities.map((p, i) => (
              <StaggerItem key={i} className="bg-royal-950 p-8 transition-colors duration-500 hover:bg-royal-900">
                <p className="font-serif text-4xl text-leaf">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-6 text-lg font-bold text-white">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">{p.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section id="message" className="section">
        <div className="container max-w-4xl text-center">
          <Reveal>
            <Quote className="mx-auto h-10 w-10 text-leaf" />
            <p className="mt-4 eyebrow justify-center">Message à la population</p>
            <blockquote className="mt-8 font-serif text-2xl leading-relaxed text-royal md:text-[2rem] md:leading-[1.45]">{mayor.message}</blockquote>
            <p className="mt-8 text-sm font-bold uppercase tracking-label text-stone-500">{mayor.signature}</p>
          </Reveal>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Interventions officielles" title="Discours & communications" />
            <Link href="/le-maire/discours" className="btn btn-outline">Toutes les interventions <ArrowRight className="btn-arrow h-4 w-4" /></Link>
          </div>
          <Stagger as="ul" className="mt-12 grid gap-6 md:grid-cols-2">
            {speeches.map((s) => (
              <StaggerItem as="li" key={s.id}>
                <Link href={`/actualites/${s.slug}`} className="group flex h-full flex-col rounded-2xl border border-royal/10 p-7 transition duration-300 hover:border-royal hover:shadow-soft">
                  <p className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-wider text-leaf-700">
                    {articleCategoryLabels[s.category]} <span className="text-stone-500">{formatDate(s.publishedAt)}</span>
                    {s.isPlaceholder && <PlaceholderTag label="Exemple" />}
                  </p>
                  <h3 className="mt-3 font-serif text-2xl font-semibold text-royal">{s.title}</h3>
                  <p className="mt-3 flex-1 text-stone-700">{s.excerpt}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-royal">Lire <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
          {speeches.length === 0 && <p className="mt-8 text-stone-700">Aucune intervention publiée pour le moment.</p>}
        </div>
      </section>
    </>
  );
}
