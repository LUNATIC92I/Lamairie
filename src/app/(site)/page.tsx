import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight, ArrowUpRight, Baby, BadgeCheck, FileSignature, HardHat, Lightbulb, MapPinned, Megaphone,
  Search, ShieldCheck, Store, Trees, Droplets, Route, Landmark,
} from "lucide-react";
import { Hero } from "@/components/site/Hero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Counter } from "@/components/motion/Counter";
import { Parallax } from "@/components/motion/Parallax";
import { Wave, Star } from "@/components/ui/Motifs";
import { PlaceholderTag } from "@/components/ui/Placeholder";
import { ProgressBar } from "@/components/site/ProgressBar";
import { photos } from "@/config/images";
import { getGallery, getLatestArticles, getPlatformCounts, getProjects, getServices } from "@/lib/queries";
import { getMayorSettings, getStatsSettings } from "@/lib/settings";
import { articleCategoryLabels, projectCategoryLabels, projectStatusLabels, serviceCategoryLabels } from "@/lib/labels";
import { formatDate } from "@/lib/utils";

export const revalidate = 300;

const quickAccess = [
  { href: "/services/actes-de-naissance", label: "Acte de naissance", hint: "Déclaration & copie intégrale", Icon: Baby },
  { href: "/services/legalisation-de-documents", label: "Légalisation", hint: "Certifier une signature, une copie", Icon: FileSignature },
  { href: "/participation", label: "Signaler un problème", hint: "Voirie, déchets, éclairage", Icon: Megaphone },
  { href: "/participation/suivi", label: "Suivre ma demande", hint: "Avec votre numéro de référence", Icon: BadgeCheck },
];

const projectIcons = { VOIRIE: Route, ASSAINISSEMENT: Droplets, ECLAIRAGE: Lightbulb, ESPACES_VERTS: Trees, AMENAGEMENT: MapPinned, EQUIPEMENTS: Store, MODERNISATION: ShieldCheck, ECONOMIE_LOCALE: Landmark } as const;

export default async function HomePage() {
  const [articles, services, projects, gallery, counts, stats, mayor] = await Promise.all([
    getLatestArticles(4),
    getServices(),
    getProjects(),
    getGallery(),
    getPlatformCounts(),
    getStatsSettings(),
    getMayorSettings(),
  ]);

  const keyFigures = [
    ...stats.items,
    { value: counts.services, label: "démarches détaillées en ligne", source: "Portail municipal" },
    { value: counts.projects, label: "projets suivis publiquement", source: "Portail municipal" },
    { value: counts.publications, label: "documents officiels consultables", source: "Portail municipal" },
  ].slice(0, 4);

  const [lead, ...others] = articles;
  const featuredServices = services.slice(0, 6);
  const featuredProjects = projects.slice(0, 5);
  const mosaic = gallery.slice(0, 5);
  // Mosaïque : 1 grande image + 4 vignettes

  return (
    <>
      <Hero image={photos.hero.src} imageAlt={photos.hero.alt} credit={photos.hero.credit} />

      {/* ACCÈS RAPIDE ------------------------------------------------------ */}
      <section id="acces-rapide" aria-label="Accès rapide" className="relative z-10 -mt-20">
        <div className="container">
          <Stagger className="grid overflow-hidden rounded-2xl bg-white shadow-lift sm:grid-cols-2 lg:grid-cols-4">
            {quickAccess.map(({ href, label, hint, Icon }, i) => (
              <StaggerItem key={href}>
                <Link
                  href={href}
                  className={`group relative flex h-full items-center gap-4 p-6 transition-colors duration-300 hover:bg-royal md:p-7 ${i > 0 ? "border-t border-stone sm:border-l sm:border-t-0" : ""} ${i === 2 ? "sm:border-l-0 sm:border-t lg:border-l lg:border-t-0" : ""} ${i === 3 ? "sm:border-t lg:border-t-0" : ""}`}
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-mist text-royal transition-colors duration-300 group-hover:bg-leaf group-hover:text-royal-950">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="flex-1">
                    <span className="block font-semibold text-royal transition-colors group-hover:text-white">{label}</span>
                    <span className="mt-0.5 block text-sm text-stone-500 transition-colors group-hover:text-white/60">{hint}</span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-leaf-600 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-leaf" />
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* LA MUNICIPALITÉ ---------------------------------------------------- */}
      <section className="section overflow-hidden">
        <div className="container grid gap-16 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <SectionHeading
              index="01"
              eyebrow="La municipalité"
              title={<>Administrer la capitale, <em className="font-normal italic text-leaf-700">au plus près</em> de ses habitants.</>}
            />
            <Reveal delay={0.1} className="mt-8 space-y-5 text-lg leading-relaxed text-stone-700">
              <p>
                Collectivité territoriale décentralisée, la Commune de la Ville de N&apos;Djamena assure la gestion des affaires
                locales de la capitale : tenue de l&apos;état civil, entretien de la voirie et des espaces publics, hygiène et
                salubrité, organisation des marchés, urbanisme et équipements de proximité.
              </p>
              <p>
                Elle s&apos;appuie sur un conseil municipal, un exécutif conduit par le Maire de la Ville, des directions
                techniques et dix mairies d&apos;arrondissement.
              </p>
            </Reveal>
            <Reveal delay={0.2} className="mt-10 flex flex-wrap gap-3">
              <Link href="/municipalite" className="btn btn-royal">Missions & organisation <ArrowRight className="btn-arrow h-4 w-4" /></Link>
              <Link href="/municipalite/organigramme" className="btn btn-outline">Voir l&apos;organigramme</Link>
            </Reveal>
          </div>
          <div className="relative lg:col-span-6">
            <Reveal className="relative">
              <div className="absolute -right-4 -top-4 h-full w-full rounded-[28px] border border-leaf/60 md:-right-6 md:-top-6" aria-hidden />
              <Parallax className="aspect-[4/3] rounded-[28px] shadow-lift lg:aspect-[5/6]" strength={40}>
                <Image src={photos.chari.src} alt={photos.chari.alt} fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
              </Parallax>
              <p className="absolute bottom-4 left-4 rounded-full bg-royal-950/70 px-3 py-1 text-[0.65rem] text-white/80 backdrop-blur">
                {photos.chari.caption} — {photos.chari.credit}
              </p>
            </Reveal>
          </div>
        </div>

        {/* Chiffres clés */}
        <div className="container mt-24">
          <Stagger className="grid grid-cols-2 border-y border-royal/10 lg:grid-cols-4">
            {keyFigures.map((f, i) => (
              <StaggerItem key={f.label} className={`px-2 py-10 md:px-8 ${i % 2 ? "border-l border-royal/10" : ""} ${i === 2 ? "border-t border-royal/10 lg:border-l lg:border-t-0" : ""} ${i === 3 ? "border-t border-royal/10 lg:border-t-0" : ""}`}>
                <p className="font-serif text-5xl font-semibold text-royal md:text-6xl">
                  <Counter value={f.value} suffix={"suffix" in f ? (f.suffix as string) : ""} />
                </p>
                <p className="mt-3 text-sm font-semibold text-stone-700">{f.label}</p>
                {f.source && <p className="mt-1 text-xs text-stone-500">Source : {f.source}</p>}
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* SERVICES ------------------------------------------------------------ */}
      <section className="section relative bg-white">
        <div className="absolute inset-x-0 top-0 h-px bg-royal/10" />
        <div className="container">
          <SectionHeading
            index="02"
            eyebrow="Services municipaux"
            title="Vos démarches, clairement expliquées."
            align="split"
            intro={
              <form action="/services" className="relative" role="search">
                <label htmlFor="home-search" className="sr-only">Rechercher une démarche</label>
                <Search className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-royal/50" />
                <input id="home-search" name="q" placeholder="Ex. : acte de mariage, permis de construire…" className="field !rounded-full !py-4 !pl-14 !pr-32 shadow-soft" />
                <button className="btn btn-royal absolute right-1.5 top-1/2 -translate-y-1/2 !py-2.5">Rechercher</button>
              </form>
            }
          />
          <Stagger as="ol" className="mt-16 grid border-t border-royal/10 md:grid-cols-2">
            {featuredServices.map((s, i) => (
              <StaggerItem as="li" key={s.id} className={`border-b border-royal/10 ${i % 2 === 0 ? "md:border-r" : ""}`}>
                <Link href={`/services/${s.slug}`} className="group relative flex items-start gap-6 overflow-hidden px-2 py-8 md:px-8">
                  <span className="absolute inset-0 origin-bottom scale-y-0 bg-mist transition-transform duration-500 ease-out group-hover:scale-y-100" aria-hidden />
                  <span className="relative font-serif text-3xl text-leaf-600">{String(i + 1).padStart(2, "0")}</span>
                  <span className="relative flex-1">
                    <span className="text-xs font-bold uppercase tracking-label text-stone-500">{serviceCategoryLabels[s.category]}</span>
                    <span className="mt-2 block text-xl font-bold text-royal">{s.title}</span>
                    <span className="mt-2 block text-[0.95rem] leading-relaxed text-stone-700">{s.summary}</span>
                  </span>
                  <ArrowRight className="relative mt-1 h-5 w-5 -translate-x-2 text-royal opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal className="mt-12 flex justify-center">
            <Link href="/services" className="btn btn-outline">Consulter les {services.length} fiches services <ArrowRight className="btn-arrow h-4 w-4" /></Link>
          </Reveal>
        </div>
      </section>

      {/* PROJETS ------------------------------------------------------------- */}
      <section className="relative overflow-hidden bg-royal-950 py-24 text-white md:py-32">
        <div className="absolute inset-0 bg-weave-light opacity-50" aria-hidden />
        <div className="container relative">
          <SectionHeading
            light
            index="03"
            eyebrow="Projets & développement"
            title="N'Djamena se transforme, quartier par quartier."
            align="split"
            intro={<p>Voirie, drainage, éclairage, espaces verts, marchés : chaque chantier municipal est documenté, localisé et suivi publiquement.</p>}
          />
        </div>
        <div className="relative mt-14">
          <div className="scrollbar-none flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 md:px-[max(2rem,calc((100vw-1360px)/2+2.5rem))]">
            {featuredProjects.map((p, i) => {
              const Icon = projectIcons[p.category];
              return (
                <Reveal key={p.id} delay={i * 0.06} className="w-[82vw] shrink-0 snap-start sm:w-[420px]">
                  <Link href={`/projets/${p.slug}`} className="group block h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] transition duration-500 hover:-translate-y-1 hover:border-leaf/50 hover:bg-white/[0.07]">
                    <div className="relative aspect-[16/10] overflow-hidden">
                      {p.coverImage && <Image src={p.coverImage} alt="" fill sizes="420px" className="object-cover transition duration-700 group-hover:scale-105" />}
                      <div className="absolute inset-0 bg-gradient-to-t from-royal-950/80 to-transparent" />
                      <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-royal-950/70 px-3 py-1.5 text-xs font-semibold backdrop-blur">
                        <Icon className="h-3.5 w-3.5 text-leaf" /> {projectCategoryLabels[p.category]}
                      </span>
                      {p.isPlaceholder && <PlaceholderTag label="Démonstration" className="absolute right-4 top-4" />}
                    </div>
                    <div className="p-6">
                      <p className="text-xs font-semibold uppercase tracking-wider text-leaf-300">{projectStatusLabels[p.status]} · {p.district || p.location}</p>
                      <h3 className="mt-2 text-xl font-bold text-white">{p.title}</h3>
                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-white/65">{p.summary}</p>
                      <ProgressBar value={p.progress} dark className="mt-6" />
                    </div>
                  </Link>
                </Reveal>
              );
            })}
            <Link href="/projets#carte" className="group flex w-[70vw] shrink-0 snap-start flex-col justify-between rounded-2xl border border-dashed border-leaf/40 p-8 transition hover:bg-leaf hover:text-royal-950 sm:w-[300px]">
              <MapPinned className="h-10 w-10 text-leaf group-hover:text-royal-950" />
              <span>
                <span className="block font-serif text-2xl">Explorer la carte des projets</span>
                <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold">Ouvrir la carte <ArrowRight className="h-4 w-4" /></span>
              </span>
            </Link>
          </div>
        </div>
        <Wave className="absolute inset-x-0 bottom-0" color="#F5F8FC" />
      </section>

      {/* ACTUALITÉS ---------------------------------------------------------- */}
      <section className="section">
        <div className="container">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading index="04" eyebrow="Actualités & communiqués" title="La vie municipale." />
            <Reveal><Link href="/actualites" className="btn btn-outline">Toutes les actualités <ArrowRight className="btn-arrow h-4 w-4" /></Link></Reveal>
          </div>
          {lead ? (
            <div className="mt-14 grid gap-10 lg:grid-cols-12">
              <Reveal className="lg:col-span-7">
                <Link href={`/actualites/${lead.slug}`} className="group block">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
                    {lead.coverImage && <Image src={lead.coverImage} alt={lead.coverAlt || ""} fill sizes="(min-width:1024px) 55vw, 100vw" className="object-cover transition duration-700 group-hover:scale-[1.03]" />}
                  </div>
                  <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-wider">
                    <span className="text-leaf-700">{articleCategoryLabels[lead.category]}</span>
                    <span className="text-stone-500">{formatDate(lead.publishedAt)}</span>
                    {lead.isPlaceholder && <PlaceholderTag label="Exemple" />}
                  </div>
                  <h3 className="mt-3 font-serif text-3xl font-semibold leading-tight text-royal transition group-hover:text-royal-700 md:text-4xl">{lead.title}</h3>
                  <p className="mt-4 max-w-2xl text-lg leading-relaxed text-stone-700">{lead.excerpt}</p>
                </Link>
              </Reveal>
              <Stagger as="ul" className="divide-y divide-royal/10 border-y border-royal/10 lg:col-span-5">
                {others.map((a) => (
                  <StaggerItem as="li" key={a.id}>
                    <Link href={`/actualites/${a.slug}`} className="group grid grid-cols-[88px_1fr] gap-5 py-6">
                      <div className="relative aspect-square overflow-hidden rounded-xl bg-stone">
                        {a.coverImage && <Image src={a.coverImage} alt="" fill sizes="88px" className="object-cover transition duration-500 group-hover:scale-110" />}
                      </div>
                      <div>
                        <p className="text-[0.7rem] font-bold uppercase tracking-wider text-leaf-700">
                          {articleCategoryLabels[a.category]} <span className="ml-2 text-stone-500">{formatDate(a.publishedAt, true)}</span>
                        </p>
                        <h3 className="mt-1.5 font-semibold leading-snug text-royal group-hover:underline group-hover:decoration-leaf group-hover:underline-offset-4">{a.title}</h3>
                      </div>
                    </Link>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          ) : (
            <p className="mt-10 text-stone-700">Aucune actualité publiée pour le moment.</p>
          )}
        </div>
      </section>

      {/* LE MAIRE ------------------------------------------------------------ */}
      <section className="relative overflow-hidden bg-mist-200">
        <div className="container grid items-stretch gap-0 lg:grid-cols-12">
          <Reveal className="relative min-h-[420px] py-0 lg:col-span-5 lg:py-20">
            <div className="absolute inset-0 overflow-hidden lg:inset-y-20 lg:rounded-[28px] lg:shadow-lift">
              {mayor.portrait ? (
                <Image src={mayor.portrait} alt={`Portrait officiel — ${mayor.name}`} fill sizes="45vw" className="object-cover" />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-4 bg-royal text-center text-white/70">
                  <Image src={photos.nation.src} alt="" fill sizes="45vw" className="object-cover opacity-30" />
                  <span className="relative font-serif text-lg italic">Portrait officiel</span>
                  <PlaceholderTag label="À fournir par le Cabinet" className="relative" />
                </div>
              )}
            </div>
          </Reveal>
          <div className="py-20 lg:col-span-7 lg:py-28 lg:pl-20">
            <SectionHeading index="05" eyebrow="Le mot du Maire" title={mayor.name} />
            {mayor.isPlaceholder && <PlaceholderTag className="mt-4" label="Message officiel en attente de validation" />}
            <Reveal delay={0.1}>
              <blockquote className="relative mt-8 font-serif text-2xl leading-relaxed text-royal md:text-[1.7rem]">
                <span className="absolute -left-2 -top-8 font-serif text-8xl leading-none text-leaf/40" aria-hidden>“</span>
                {mayor.message}
              </blockquote>
              <p className="mt-6 text-sm font-semibold uppercase tracking-label text-stone-500">{mayor.title}</p>
              <div className="mt-10 flex flex-wrap gap-3">
                <Link href="/le-maire" className="btn btn-royal">Découvrir le Maire <ArrowRight className="btn-arrow h-4 w-4" /></Link>
                <Link href="/le-maire/discours" className="btn btn-outline">Discours & messages</Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* GALERIE ------------------------------------------------------------- */}
      {mosaic.length >= 5 && (
        <section className="section">
          <div className="container">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SectionHeading index="06" eyebrow="N'Djamena en images" title="Une capitale entre fleuve et Sahel." />
              <Reveal><Link href="/galerie" className="btn btn-outline">Ouvrir la galerie <ArrowRight className="btn-arrow h-4 w-4" /></Link></Reveal>
            </div>
            <Stagger className="mt-14 grid auto-rows-[160px] grid-cols-2 gap-3 md:auto-rows-[220px] md:grid-cols-4 md:gap-4">
              {mosaic.map((g, i) => (
                <StaggerItem key={g.id} className={i === 0 ? "col-span-2 row-span-2" : ""}>
                  <Link href="/galerie" className="group relative block h-full overflow-hidden rounded-2xl">
                    <Image src={g.url} alt={g.title} fill sizes={i === 0 ? "(min-width:768px) 50vw, 100vw" : "25vw"} className="object-cover transition duration-700 group-hover:scale-105" />
                    <span className="absolute inset-0 bg-gradient-to-t from-royal-950/75 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
                    <span className="absolute inset-x-4 bottom-4 translate-y-2 text-sm font-semibold text-white opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">{g.title}</span>
                  </Link>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>
      )}

      {/* PARTICIPATION ------------------------------------------------------- */}
      <section className="pb-24 md:pb-32">
        <div className="container">
          <Reveal className="relative overflow-hidden rounded-[32px] bg-leaf-700 px-6 py-16 text-white md:px-16 md:py-20">
            <div className="absolute inset-0 bg-weave-light opacity-50" aria-hidden />
            <Star className="absolute right-10 top-10 text-leaf/70" size={28} />
            <div className="relative grid gap-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <p className="eyebrow eyebrow-light">Espace citoyen</p>
                <h2 className="mt-5 font-serif text-title font-semibold text-white">Votre ville, votre voix.</h2>
                <p className="mt-5 max-w-lg text-lg text-white/80">
                  Une route dégradée, un caniveau bouché, un lampadaire éteint ? Signalez-le aux services municipaux et suivez
                  le traitement de votre demande grâce à un numéro de référence.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href="/participation" className="btn btn-leaf">Faire un signalement <ArrowRight className="btn-arrow h-4 w-4" /></Link>
                  <Link href="/participation/suivi" className="btn btn-ghost-light">Suivre une demande</Link>
                </div>
              </div>
              <ul className="grid grid-cols-2 gap-3 lg:col-span-6">
                {[
                  { t: "Voirie dégradée", I: Route, k: "VOIRIE" },
                  { t: "Assainissement", I: Droplets, k: "ASSAINISSEMENT" },
                  { t: "Éclairage public", I: Lightbulb, k: "SIGNALEMENT" },
                  { t: "Chantier & urbanisme", I: HardHat, k: "SIGNALEMENT" },
                ].map(({ t, I, k }) => (
                  <li key={t}>
                    <Link href={`/participation?type=${k}`} className="group flex h-full flex-col gap-6 rounded-2xl border border-white/15 bg-white/5 p-5 transition duration-300 hover:-translate-y-1 hover:bg-white hover:text-royal">
                      <I className="h-7 w-7 text-leaf" />
                      <span className="flex items-center justify-between font-semibold">{t} <ArrowUpRight className="h-4 w-4 opacity-60" /></span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
