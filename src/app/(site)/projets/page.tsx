import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Counter } from "@/components/motion/Counter";
import { ProjectExplorer } from "@/components/site/ProjectExplorer";
import { ProjectMap } from "@/components/site/ProjectMap";
import { BeforeAfter } from "@/components/site/BeforeAfter";
import { PlaceholderNotice } from "@/components/ui/Placeholder";
import { getProjects } from "@/lib/queries";
import { options, projectCategoryLabels, projectStatusColors, projectStatusLabels } from "@/lib/labels";
import { formatDate } from "@/lib/utils";
import { photos } from "@/config/images";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Projets & développement",
  description: "Voirie, assainissement, éclairage public, espaces verts, marchés : les projets de modernisation de N'Djamena, localisés et suivis.",
  alternates: { canonical: "/projets" },
};
export const revalidate = 300;

function period(start: Date | null, end: Date | null) {
  if (!start && !end) return "Calendrier à préciser";
  const y = (d: Date) => new Date(d).getFullYear();
  if (start && end) return y(start) === y(end) ? String(y(start)) : `${y(start)} – ${y(end)}`;
  return start ? `Depuis ${formatDate(start, true)}` : `Livraison ${formatDate(end, true)}`;
}

export default async function ProjetsPage() {
  const projects = await getProjects();
  const cards = projects.map((p) => ({
    slug: p.slug, title: p.title, summary: p.summary, category: p.category, categoryLabel: projectCategoryLabels[p.category],
    status: p.status, statusLabel: projectStatusLabels[p.status], color: projectStatusColors[p.status], district: p.district,
    location: p.location, progress: p.progress, coverImage: p.coverImage, period: period(p.startDate, p.endDate), isPlaceholder: p.isPlaceholder,
  }));
  const mapped = projects.filter((p) => p.latitude != null && p.longitude != null).map((p) => ({
    slug: p.slug, title: p.title, status: p.status, statusLabel: projectStatusLabels[p.status], color: projectStatusColors[p.status],
    category: p.category, latitude: p.latitude!, longitude: p.longitude!, location: p.location, progress: p.progress,
  }));
  const transformations = projects.filter((p) => p.beforeImage && p.afterImage);
  const byStatus = (["EN_COURS", "ACHEVE", "PLANIFIE"] as const).map((s) => ({ s, n: projects.filter((p) => p.status === s).length }));

  return (
    <>
      <PageHero
        eyebrow="Projets & développement"
        title="Moderniser N'Djamena, chantier après chantier."
        intro="Les projets d'infrastructures et d'équipements portés par la Commune, présentés avec leur localisation, leur état d'avancement et leur calendrier."
        image={photos.avenue.src}
        imageAlt={photos.avenue.alt}
        crumbs={[{ label: "Accueil", href: "/" }, { label: "Projets & développement" }]}
      >
        <dl className="mt-10 grid max-w-xl grid-cols-3 gap-6 border-t border-white/15 pt-8">
          {byStatus.map(({ s, n }) => (
            <div key={s}>
              <dt className="text-xs font-semibold uppercase tracking-wider text-white/60">{projectStatusLabels[s]}</dt>
              <dd className="mt-1 font-serif text-4xl text-white"><Counter value={n} /></dd>
            </div>
          ))}
        </dl>
      </PageHero>

      <section className="section !pt-14">
        <div className="container">
          {projects.some((p) => p.isPlaceholder) && (
            <PlaceholderNotice className="mb-10">
              Les fiches portant la mention « Démonstration » illustrent le fonctionnement du portail. Elles ne décrivent pas
              des projets réels et doivent être remplacées par les données officielles des services techniques.
            </PlaceholderNotice>
          )}
          <ProjectExplorer projects={cards} categories={options(projectCategoryLabels)} statuses={options(projectStatusLabels)} />
        </div>
      </section>

      <section id="carte" className="section bg-white">
        <div className="container">
          <SectionHeading eyebrow="Carte interactive" title="Où la ville se transforme." align="split"
            intro={
              <ul className="flex flex-wrap gap-4 text-sm">
                {(Object.keys(projectStatusLabels) as (keyof typeof projectStatusLabels)[]).map((s) => (
                  <li key={s} className="flex items-center gap-2"><span className="h-3 w-3 rounded-full" style={{ background: projectStatusColors[s] }} />{projectStatusLabels[s]}</li>
                ))}
              </ul>
            } />
          <Reveal className="mt-12 shadow-lift rounded-3xl">
            <ProjectMap projects={mapped} />
          </Reveal>
          <p className="mt-4 text-xs text-stone-500">Fond de carte © contributeurs OpenStreetMap. Cliquez sur un repère pour ouvrir la fiche du projet.</p>
        </div>
      </section>

      {transformations.length > 0 && (
        <section id="transformations" className="section">
          <div className="container">
            <SectionHeading eyebrow="Avant / après" title="Mesurer les transformations." intro="Faites glisser la poignée pour comparer l'état d'un site avant et après l'intervention municipale." />
            <Stagger className="mt-14 grid gap-14 lg:grid-cols-2">
              {transformations.map((p) => (
                <StaggerItem key={p.id}>
                  <BeforeAfter before={p.beforeImage!} after={p.afterImage!} alt={p.title} />
                  <div className="mt-5 flex items-start justify-between gap-6">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-label text-leaf-700">{projectCategoryLabels[p.category]}</p>
                      <h3 className="mt-1 text-lg font-bold text-royal">{p.title}</h3>
                    </div>
                    <Link href={`/projets/${p.slug}`} className="btn btn-outline shrink-0 !py-2.5">Fiche</Link>
                  </div>
                  {p.isPlaceholder && <p className="mt-2 text-xs text-amber-700">Visuels de démonstration — à remplacer par les photographies du chantier.</p>}
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>
      )}
    </>
  );
}
