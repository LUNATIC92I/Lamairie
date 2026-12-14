import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight, Baby, Building2, Droplets, Gavel, Landmark, Route, Store, Trees, Users, Wallet, ScrollText, Network,
} from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Parallax } from "@/components/motion/Parallax";
import { PlaceholderNotice } from "@/components/ui/Placeholder";
import { Star } from "@/components/ui/Motifs";
import { photos } from "@/config/images";
import { getOrgUnits } from "@/lib/queries";
import { districts } from "@/config/site";

export const metadata: Metadata = {
  title: "La Municipalité",
  description: "Présentation, historique, missions, organisation administrative et conseil municipal de la Commune de la Ville de N'Djamena.",
  alternates: { canonical: "/municipalite" },
};
export const revalidate = 600;

const timeline = [
  { year: "1900", title: "Fondation de Fort-Lamy", text: "Le poste de Fort-Lamy est établi au confluent du Chari et du Logone. Il porte le nom du commandant Amédée-François Lamy, tombé lors de la bataille de Kousséri." },
  { year: "1920", title: "Chef-lieu de la colonie", text: "Fort-Lamy devient le centre administratif du territoire du Tchad et se structure autour de ses premiers quartiers." },
  { year: "1960", title: "Capitale d'un État indépendant", text: "Avec l'indépendance du Tchad, le 11 août 1960, Fort-Lamy devient la capitale de la République." },
  { year: "1973", title: "La ville devient N'Djamena", text: "La capitale prend le nom de N'Djamena, emprunté au village voisin d'Am Djamena — « le lieu où l'on se repose »." },
  { year: "Aujourd'hui", title: "Une capitale de dix arrondissements", text: "La Commune de la Ville administre une agglomération en forte croissance, organisée en dix arrondissements municipaux." },
];

const missions = [
  { Icon: Baby, title: "État civil", text: "Enregistrement des naissances, mariages et décès ; délivrance des actes et copies." },
  { Icon: Route, title: "Voirie urbaine", text: "Entretien, réhabilitation et signalisation des voies communales." },
  { Icon: Droplets, title: "Hygiène & assainissement", text: "Collecte des déchets, curage des caniveaux, drainage des eaux pluviales." },
  { Icon: Store, title: "Marchés & commerce", text: "Organisation des marchés municipaux, droits de place et occupation du domaine public." },
  { Icon: Building2, title: "Urbanisme", text: "Instruction des autorisations de construire, lotissements et plan d'aménagement." },
  { Icon: Trees, title: "Espaces publics", text: "Places, jardins, plantations d'alignement et éclairage public." },
  { Icon: Wallet, title: "Finances locales", text: "Élaboration et exécution du budget communal, fiscalité locale." },
  { Icon: Users, title: "Proximité & social", text: "Accueil des usagers, appui aux initiatives de quartier et à la vie associative." },
];

export default async function MunicipalitePage() {
  const units = await getOrgUnits();
  const directions = units.filter((u) => u.type === "DIRECTION");
  const council = units.find((u) => u.type === "CONSEIL");
  const executive = units.find((u) => u.type === "EXECUTIF");

  return (
    <>
      <PageHero
        eyebrow="La Municipalité"
        title={<>La Commune de la Ville <br className="hidden md:block" />de N&apos;Djamena</>}
        intro="Une collectivité au service de la capitale : son histoire, ses missions, son organisation et ses instances."
        image={photos.cityscape.src}
        imageAlt={photos.cityscape.alt}
        crumbs={[{ label: "Accueil", href: "/" }, { label: "La Municipalité" }]}
      >
        <nav aria-label="Sommaire de la page" className="mt-10 flex flex-wrap gap-2">
          {[["#presentation", "Présentation"], ["#historique", "Historique"], ["#missions", "Missions"], ["#organisation", "Organisation"], ["#conseil", "Conseil municipal"], ["#directions", "Directions"]].map(([h, l]) => (
            <a key={h} href={h} className="rounded-full border border-white/20 px-4 py-2 text-sm text-white/80 transition hover:border-leaf hover:text-white">{l}</a>
          ))}
        </nav>
      </PageHero>

      {/* PRÉSENTATION */}
      <section id="presentation" className="section">
        <div className="container grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Présentation" title="Une collectivité de plein exercice, au cœur de la capitale." />
          </div>
          <Reveal delay={0.1} className="space-y-6 text-lg leading-relaxed text-stone-700 lg:col-span-6 lg:col-start-7">
            <p className="font-serif text-2xl leading-snug text-royal">
              Située au confluent du Chari et du Logone, face à la ville camerounaise de Kousséri, N&apos;Djamena est la
              capitale politique, administrative et économique de la République du Tchad.
            </p>
            <p>
              La Commune de la Ville de N&apos;Djamena est une collectivité territoriale décentralisée dotée de la personnalité
              morale et de l&apos;autonomie financière. Elle gère les affaires locales de la capitale dans le cadre des lois
              de décentralisation, en lien avec les services de l&apos;État.
            </p>
            <p>
              Ses organes — le conseil municipal, qui délibère, et l&apos;exécutif municipal conduit par le Maire de la Ville,
              qui met en œuvre — s&apos;appuient sur une administration composée de directions techniques et de dix
              mairies d&apos;arrondissement, premiers interlocuteurs des habitants.
            </p>
          </Reveal>
        </div>
      </section>

      {/* HISTORIQUE */}
      <section id="historique" className="relative overflow-hidden bg-royal-950 py-24 text-white md:py-32">
        <div className="absolute inset-0 bg-weave-light opacity-40" aria-hidden />
        <div className="container relative grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <SectionHeading light eyebrow="Historique" title="De Fort-Lamy à N'Djamena." intro="Plus d'un siècle d'histoire urbaine au bord du Chari." />
              <Reveal delay={0.2} className="mt-10 hidden lg:block">
                <Parallax className="aspect-[4/5] rounded-2xl" strength={30}>
                  <Image src={photos.historic.src} alt={photos.historic.alt} fill sizes="30vw" className="object-cover grayscale-[30%]" />
                </Parallax>
                <p className="mt-3 text-xs text-white/50">{photos.historic.caption} — {photos.historic.credit}</p>
              </Reveal>
            </div>
          </div>
          <ol className="relative lg:col-span-7 lg:col-start-6">
            <span className="absolute bottom-2 left-[7px] top-2 w-px bg-gradient-to-b from-leaf via-leaf/40 to-transparent" aria-hidden />
            {timeline.map((t, i) => (
              <Reveal as="li" key={t.year} delay={i * 0.05} className="relative pb-14 pl-12 last:pb-0">
                <span className="absolute left-0 top-2 flex h-[15px] w-[15px] items-center justify-center rounded-full border border-leaf bg-royal-950" aria-hidden>
                  <span className="h-1.5 w-1.5 rounded-full bg-leaf" />
                </span>
                <p className="font-serif text-5xl font-semibold text-leaf-300 md:text-6xl">{t.year}</p>
                <h3 className="mt-3 text-xl font-bold text-white">{t.title}</h3>
                <p className="mt-2 max-w-xl leading-relaxed text-white/70">{t.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
        <div className="container relative mt-14">
          <p className="text-xs text-white/45">Repères historiques présentés à titre indicatif — à compléter et valider par les services de la Mairie.</p>
        </div>
      </section>

      {/* MISSIONS */}
      <section id="missions" className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Missions & responsabilités"
            title="Ce que fait la Mairie pour vous, chaque jour."
            align="split"
            intro="Les compétences de la Commune couvrent l'essentiel de la vie quotidienne : de l'acte de naissance à l'entretien de la rue."
          />
          <Stagger className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-royal/10 bg-royal/10 sm:grid-cols-2 lg:grid-cols-4">
            {missions.map(({ Icon, title, text }) => (
              <StaggerItem key={title} className="group bg-mist p-8 transition-colors duration-500 hover:bg-white">
                <Icon className="h-8 w-8 text-leaf-600 transition-transform duration-500 group-hover:-translate-y-1" strokeWidth={1.5} />
                <h3 className="mt-8 text-lg font-bold text-royal">{title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-stone-700">{text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ORGANISATION */}
      <section id="organisation" className="section bg-white">
        <div className="container">
          <SectionHeading eyebrow="Organisation administrative" title="Trois niveaux, une même mission de service public." />
          <div className="mt-16 grid gap-6 lg:grid-cols-3">
            {[
              { Icon: Gavel, k: "Délibérer", title: "Le conseil municipal", text: council?.description || "Assemblée élue qui vote le budget, adopte les délibérations et contrôle l'action de l'exécutif.", href: "#conseil" },
              { Icon: Landmark, k: "Exécuter", title: "L'exécutif municipal", text: executive?.description || "Le Maire de la Ville et ses adjoints mettent en œuvre les décisions du conseil et dirigent l'administration.", href: "/le-maire" },
              { Icon: Network, k: "Servir", title: "L'administration", text: "Le Secrétariat général coordonne les directions techniques et les dix mairies d'arrondissement.", href: "/municipalite/organigramme" },
            ].map(({ Icon, k, title, text, href }, i) => (
              <Reveal key={title} delay={i * 0.08}>
                <Link href={href} className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-royal/10 p-8 transition duration-500 hover:-translate-y-1 hover:border-royal hover:shadow-lift md:p-10">
                  <span className="absolute -right-6 -top-6 font-serif text-[9rem] font-semibold leading-none text-royal/[0.04]">{i + 1}</span>
                  <Icon className="h-9 w-9 text-royal" strokeWidth={1.4} />
                  <p className="mt-10 text-xs font-bold uppercase tracking-label text-leaf-700">{k}</p>
                  <h3 className="mt-2 font-serif text-2xl font-semibold text-royal">{title}</h3>
                  <p className="mt-3 flex-1 leading-relaxed text-stone-700">{text}</p>
                  <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-royal">En savoir plus <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-16 rounded-3xl bg-mist p-8 md:p-12">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="eyebrow">Proximité</p>
                <h3 className="mt-3 font-serif text-3xl font-semibold text-royal">Dix mairies d&apos;arrondissement</h3>
                <p className="mt-2 max-w-xl text-stone-700">Les démarches courantes d&apos;état civil s&apos;effectuent auprès de la mairie de votre arrondissement de résidence.</p>
              </div>
              <Link href="/municipalite/organigramme" className="btn btn-outline">Voir l&apos;organigramme complet</Link>
            </div>
            <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-5">
              {districts.map((d, i) => (
                <li key={d} className="flex items-center gap-3 rounded-xl border border-royal/10 bg-white px-4 py-3.5">
                  <span className="font-serif text-2xl font-semibold text-leaf-600">{i + 1}</span>
                  <span className="text-sm font-semibold leading-tight text-royal">{d.replace(/^\d+(er|e) /, "")}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* CONSEIL */}
      <section id="conseil" className="section">
        <div className="container grid gap-14 lg:grid-cols-12 lg:items-center">
          <Reveal className="relative lg:col-span-6">
            <div className="relative aspect-[5/4] overflow-hidden rounded-3xl">
              <Image src={photos.nation.src} alt={photos.nation.alt} fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
            </div>
            <div className="absolute -bottom-8 right-6 max-w-xs rounded-2xl bg-royal p-6 text-white shadow-lift">
              <ScrollText className="h-6 w-6 text-leaf" />
              <p className="mt-3 text-sm leading-relaxed text-white/80">Les délibérations adoptées sont publiées dans la rubrique Publications.</p>
              <Link href="/publications?type=DELIBERATION" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-leaf-300">Consulter <ArrowRight className="h-3.5 w-3.5" /></Link>
            </div>
          </Reveal>
          <div className="lg:col-span-5 lg:col-start-8">
            <SectionHeading eyebrow="Conseil municipal" title="L'assemblée de la capitale." />
            <Reveal delay={0.1} className="mt-6 space-y-5 text-lg leading-relaxed text-stone-700">
              <p>
                Le conseil municipal règle par ses délibérations les affaires de la Commune. Il vote le budget, approuve
                les comptes, décide des grands projets d&apos;équipement et fixe les orientations de la politique municipale.
              </p>
              <ul className="space-y-3 text-base">
                {["Vote du budget primitif et du compte administratif", "Adoption des délibérations et règlements municipaux", "Création des commissions thématiques", "Contrôle de l'action de l'exécutif"].map((x) => (
                  <li key={x} className="flex gap-3"><Star className="mt-1.5 shrink-0 text-leaf" size={12} />{x}</li>
                ))}
              </ul>
            </Reveal>
            <PlaceholderNotice className="mt-8">
              La composition nominative du conseil municipal, le calendrier des sessions et les comptes rendus seront publiés
              depuis l&apos;espace d&apos;administration dès leur transmission par le Secrétariat général.
            </PlaceholderNotice>
          </div>
        </div>
      </section>

      {/* DIRECTIONS */}
      <section id="directions" className="section bg-white">
        <div className="container">
          <SectionHeading eyebrow="Directions & services" title="L'administration municipale." align="split"
            intro={<Link href="/municipalite/organigramme" className="btn btn-royal">Organigramme interactif <ArrowRight className="btn-arrow h-4 w-4" /></Link>} />
          <Stagger as="ul" className="mt-14 divide-y divide-royal/10 border-y border-royal/10">
            {directions.map((d, i) => (
              <StaggerItem as="li" key={d.id} className="group grid gap-3 py-7 transition-colors md:grid-cols-12 md:items-baseline">
                <span className="font-serif text-xl text-leaf-600 md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-lg font-bold text-royal md:col-span-4">{d.name}</h3>
                <p className="text-stone-700 md:col-span-5">{d.description}</p>
                <p className="text-sm text-stone-500 md:col-span-2 md:text-right">{d.headName || "Responsable à préciser"}</p>
              </StaggerItem>
            ))}
          </Stagger>
          {directions.length === 0 && <p className="mt-8 text-stone-700">Les directions seront publiées prochainement.</p>}
        </div>
      </section>
    </>
  );
}
