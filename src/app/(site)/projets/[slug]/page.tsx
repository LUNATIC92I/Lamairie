import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Coins, Landmark, MapPin, Flag } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { ProgressBar } from "@/components/site/ProgressBar";
import { ProjectMap } from "@/components/site/ProjectMap";
import { BeforeAfter } from "@/components/site/BeforeAfter";
import { PlaceholderNotice } from "@/components/ui/Placeholder";
import { Markdown } from "@/lib/markdown";
import { getProject } from "@/lib/queries";
import { projectCategoryLabels, projectStatusColors, projectStatusLabels } from "@/lib/labels";
import { formatDate } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };
export const revalidate = 300;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getProject((await params).slug);
  if (!p) return {};
  return {
    title: p.title, description: p.summary, alternates: { canonical: `/projets/${p.slug}` },
    openGraph: p.coverImage ? { images: [{ url: p.coverImage }] } : undefined,
  };
}

export default async function ProjetPage({ params }: Props) {
  const p = await getProject((await params).slug);
  if (!p) notFound();

  const facts = [
    { Icon: Flag, label: "État", value: projectStatusLabels[p.status] },
    { Icon: MapPin, label: "Localisation", value: [p.location, p.district].filter(Boolean).join(" — ") },
    { Icon: Calendar, label: "Calendrier", value: `${p.startDate ? formatDate(p.startDate) : "Début à préciser"} → ${p.endDate ? formatDate(p.endDate) : "fin à préciser"}` },
    { Icon: Coins, label: "Budget", value: p.budget },
    { Icon: Landmark, label: "Financement", value: p.funding },
  ].filter((f) => f.value);

  return (
    <>
      <PageHero
        eyebrow={projectCategoryLabels[p.category]}
        title={p.title}
        intro={p.summary}
        image={p.coverImage || undefined}
        crumbs={[{ label: "Accueil", href: "/" }, { label: "Projets", href: "/projets" }, { label: p.title }]}
      />
      <section className="section !pt-14">
        <div className="container grid gap-14 lg:grid-cols-12">
          <article className="lg:col-span-8">
            {p.isPlaceholder && (
              <PlaceholderNotice className="mb-10">Fiche de démonstration : ce projet n&apos;est pas un projet réel de la Mairie. Les informations doivent être remplacées par les données officielles.</PlaceholderNotice>
            )}
            {p.coverImage && (
              <Reveal className="relative mb-12 aspect-[16/9] overflow-hidden rounded-3xl">
                <Image src={p.coverImage} alt={p.title} fill sizes="(min-width:1024px) 60vw, 100vw" className="object-cover" priority />
              </Reveal>
            )}
            <Reveal className="prose-mairie"><Markdown source={p.description} /></Reveal>
            {p.beforeImage && p.afterImage && (
              <div className="mt-14">
                <h2 className="mb-6 font-serif text-2xl font-semibold text-royal">Avant / après</h2>
                <BeforeAfter before={p.beforeImage} after={p.afterImage} alt={p.title} />
              </div>
            )}
            {p.latitude != null && p.longitude != null && (
              <div className="mt-14">
                <h2 className="mb-6 font-serif text-2xl font-semibold text-royal">Localisation</h2>
                <ProjectMap height={380} zoom={14} center={[p.latitude, p.longitude]} projects={[{ slug: p.slug, title: p.title, status: p.status, statusLabel: projectStatusLabels[p.status], color: projectStatusColors[p.status], category: p.category, latitude: p.latitude, longitude: p.longitude, location: p.location, progress: p.progress }]} />
              </div>
            )}
            <Link href="/projets" className="btn btn-outline mt-14"><ArrowLeft className="h-4 w-4" /> Tous les projets</Link>
          </article>
          <aside className="lg:col-span-4">
            <Reveal className="space-y-6 rounded-3xl border border-royal/10 bg-white p-8 lg:sticky lg:top-32">
              <ProgressBar value={p.progress} />
              <dl className="divide-y divide-royal/10">
                {facts.map(({ Icon, label, value }) => (
                  <div key={label} className="flex gap-4 py-4">
                    <Icon className="mt-0.5 h-5 w-5 shrink-0 text-leaf-600" />
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-wider text-stone-500">{label}</dt>
                      <dd className="mt-1 font-semibold text-royal">{value}</dd>
                    </div>
                  </div>
                ))}
              </dl>
              <Link href={`/participation?type=SUGGESTION&service=${encodeURIComponent("Projet : " + p.title)}`} className="btn btn-royal w-full">Donner mon avis sur ce projet</Link>
            </Reveal>
          </aside>
        </div>
      </section>
    </>
  );
}
