import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Search } from "lucide-react";
import type { ArticleCategory } from "@prisma/client";
import { PageHero } from "@/components/ui/PageHero";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { PlaceholderTag } from "@/components/ui/Placeholder";
import { searchArticles } from "@/lib/queries";
import { articleCategoryLabels } from "@/lib/labels";
import { cn, formatDate } from "@/lib/utils";
import { photos } from "@/config/images";

export const metadata: Metadata = {
  title: "Actualités & communiqués",
  description: "Actualités municipales, communiqués officiels, annonces publiques, événements et campagnes de sensibilisation de la Mairie de N'Djamena.",
  alternates: { canonical: "/actualites" },
};
export const dynamic = "force-dynamic";

type Props = { searchParams: Promise<{ q?: string; categorie?: string; page?: string }> };

export default async function ActualitesPage({ searchParams }: Props) {
  const sp = await searchParams;
  const q = (sp.q || "").slice(0, 80).trim();
  const category = sp.categorie && sp.categorie in articleCategoryLabels ? (sp.categorie as ArticleCategory) : undefined;
  const page = Math.max(1, Number.parseInt(sp.page || "1", 10) || 1);
  const { items, total, pages } = await searchArticles({ q, category, page });

  const href = (o: { categorie?: string; page?: number }) => {
    const p = new URLSearchParams();
    if (q) p.set("q", q);
    const c = "categorie" in o ? o.categorie : category;
    if (c) p.set("categorie", c);
    if (o.page && o.page > 1) p.set("page", String(o.page));
    return `/actualites${p.size ? `?${p}` : ""}`;
  };

  const [first, ...rest] = items;
  const showLead = page === 1 && !q && first;

  return (
    <>
      <PageHero
        eyebrow="Actualités & communication"
        title="Les nouvelles de la capitale"
        intro="Toute l'information officielle de la Commune : décisions, travaux, événements, communiqués et campagnes citoyennes."
        image={photos.street.src}
        imageAlt={photos.street.alt}
        crumbs={[{ label: "Accueil", href: "/" }, { label: "Actualités" }]}
      />

      <section className="section !pt-12">
        <div className="container">
          <div className="flex flex-col gap-6 border-b border-royal/10 pb-8 lg:flex-row lg:items-center lg:justify-between">
            <nav aria-label="Catégories" className="scrollbar-none -mx-5 flex gap-1 overflow-x-auto px-5 lg:mx-0 lg:flex-wrap lg:px-0">
              {[["", "Tout"], ...Object.entries(articleCategoryLabels)].map(([k, l]) => (
                <Link
                  key={k}
                  href={href({ categorie: k || undefined, page: 1 })}
                  aria-current={(category || "") === k ? "page" : undefined}
                  className={cn("shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition", (category || "") === k ? "bg-royal text-white" : "text-royal hover:bg-royal/5")}
                >
                  {l}
                </Link>
              ))}
            </nav>
            <form role="search" className="relative w-full lg:w-80">
              {category && <input type="hidden" name="categorie" value={category} />}
              <label htmlFor="news-q" className="sr-only">Rechercher une actualité</label>
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-royal/50" />
              <input id="news-q" name="q" defaultValue={q} placeholder="Rechercher…" className="field !rounded-full !py-2.5 !pl-11" />
            </form>
          </div>

          <p className="mt-6 text-sm text-stone-700" aria-live="polite">
            {total} publication{total > 1 ? "s" : ""}{q && <> pour « <strong>{q}</strong> »</>}{category && <> dans « {articleCategoryLabels[category]} »</>}
          </p>

          {showLead && (
            <Link href={`/actualites/${first.slug}`} className="group mt-10 grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="relative aspect-[16/10] overflow-hidden rounded-3xl lg:col-span-7">
                {first.coverImage && <Image src={first.coverImage} alt={first.coverAlt || ""} fill priority sizes="(min-width:1024px) 55vw, 100vw" className="object-cover transition duration-700 group-hover:scale-[1.03]" />}
              </div>
              <div className="lg:col-span-5">
                <p className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-wider">
                  <span className="text-leaf-700">{articleCategoryLabels[first.category]}</span>
                  <time className="text-stone-500" dateTime={first.publishedAt.toISOString()}>{formatDate(first.publishedAt)}</time>
                  {first.isPlaceholder && <PlaceholderTag label="Exemple" />}
                </p>
                <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight text-royal md:text-[2.6rem]">{first.title}</h2>
                <p className="mt-4 text-lg leading-relaxed text-stone-700">{first.excerpt}</p>
                <span className="mt-6 inline-flex items-center gap-2 font-semibold text-royal">Lire l&apos;article <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
              </div>
            </Link>
          )}

          <Stagger as="ul" className="mt-16 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
            {(showLead ? rest : items).map((a) => (
              <StaggerItem as="li" key={a.id}>
                <Link href={`/actualites/${a.slug}`} className="group block">
                  <div className="relative aspect-[3/2] overflow-hidden rounded-2xl bg-stone">
                    {a.coverImage && <Image src={a.coverImage} alt="" fill sizes="(min-width:1024px) 30vw, (min-width:768px) 45vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />}
                  </div>
                  <p className="mt-5 flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-wider">
                    <span className="text-leaf-700">{articleCategoryLabels[a.category]}</span>
                    <time className="text-stone-500" dateTime={a.publishedAt.toISOString()}>{formatDate(a.publishedAt, true)}</time>
                    {a.isPlaceholder && <PlaceholderTag label="Exemple" />}
                  </p>
                  <h3 className="mt-3 text-xl font-bold leading-snug text-royal group-hover:underline group-hover:decoration-leaf group-hover:decoration-2 group-hover:underline-offset-4">{a.title}</h3>
                  <p className="mt-2 line-clamp-3 text-stone-700">{a.excerpt}</p>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>

          {items.length === 0 && (
            <div className="mt-10 rounded-3xl border border-dashed border-royal/20 p-12 text-center">
              <p className="font-serif text-2xl text-royal">Aucune publication trouvée.</p>
              <Link href="/actualites" className="btn btn-outline mt-6">Réinitialiser les filtres</Link>
            </div>
          )}

          {pages > 1 && (
            <nav aria-label="Pagination" className="mt-16 flex items-center justify-center gap-2">
              {page > 1 && <Link href={href({ page: page - 1 })} className="btn btn-outline !px-4 !py-2.5" aria-label="Page précédente"><ArrowLeft className="h-4 w-4" /></Link>}
              {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
                <Link key={n} href={href({ page: n })} aria-current={n === page ? "page" : undefined}
                  className={cn("flex h-11 w-11 items-center justify-center rounded-full text-sm font-semibold transition", n === page ? "bg-royal text-white" : "text-royal hover:bg-royal/5")}>
                  {n}
                </Link>
              ))}
              {page < pages && <Link href={href({ page: page + 1 })} className="btn btn-outline !px-4 !py-2.5" aria-label="Page suivante"><ArrowRight className="h-4 w-4" /></Link>}
            </nav>
          )}
        </div>
      </section>
    </>
  );
}
