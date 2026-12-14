import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, MapPin } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { PlaceholderNotice } from "@/components/ui/Placeholder";
import { ShareLinks } from "@/components/site/ShareLinks";
import { Wave } from "@/components/ui/Motifs";
import { Markdown } from "@/lib/markdown";
import { getArticle } from "@/lib/queries";
import { prisma } from "@/lib/db";
import { articleCategoryLabels } from "@/lib/labels";
import { formatDate } from "@/lib/utils";
import { siteUrl, brand } from "@/config/site";

type Props = { params: Promise<{ slug: string }> };
export const revalidate = 300;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = await getArticle((await params).slug);
  if (!a) return {};
  return {
    title: a.title,
    description: a.excerpt,
    alternates: { canonical: `/actualites/${a.slug}` },
    openGraph: { type: "article", title: a.title, description: a.excerpt, publishedTime: a.publishedAt.toISOString(), images: a.coverImage ? [{ url: a.coverImage }] : undefined },
  };
}

export default async function ArticlePage({ params }: Props) {
  const a = await getArticle((await params).slug);
  if (!a) notFound();
  const related = await prisma.article.findMany({
    where: { status: "PUBLISHED", category: a.category, id: { not: a.id }, publishedAt: { lte: new Date() } },
    orderBy: { publishedAt: "desc" },
    take: 3,
  });
  const url = `${siteUrl}/actualites/${a.slug}`;
  const jsonLd = {
    "@context": "https://schema.org", "@type": "NewsArticle", headline: a.title, description: a.excerpt,
    datePublished: a.publishedAt.toISOString(), dateModified: a.updatedAt.toISOString(),
    image: a.coverImage ? [`${siteUrl}${a.coverImage}`] : undefined,
    publisher: { "@type": "GovernmentOrganization", name: brand.officialName, logo: { "@type": "ImageObject", url: `${siteUrl}${brand.logo}` } },
    mainEntityOfPage: url,
  };

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <header className="relative bg-royal-950 pb-40 pt-[calc(var(--header-h)+4rem)] text-white md:pb-56">
        <div className="absolute inset-0 bg-weave-light opacity-40" aria-hidden />
        <div className="container relative max-w-4xl">
          <Link href="/actualites" className="inline-flex items-center gap-2 text-sm text-white/70 transition hover:text-white"><ArrowLeft className="h-4 w-4" /> Toutes les actualités</Link>
          <p className="mt-10 flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-label">
            <Link href={`/actualites?categorie=${a.category}`} className="text-leaf-300 hover:underline">{articleCategoryLabels[a.category]}</Link>
            <span className="text-white/40">·</span>
            <time dateTime={a.publishedAt.toISOString()} className="text-white/70">{formatDate(a.publishedAt)}</time>
          </p>
          <h1 className="mt-5 animate-fade-up font-serif text-[clamp(2rem,4.6vw,3.6rem)] font-semibold leading-[1.08] text-white">{a.title}</h1>
          <p className="mt-6 max-w-3xl text-xl leading-relaxed text-white/75">{a.excerpt}</p>
        </div>
      </header>

      <div className="container relative -mt-28 max-w-5xl md:-mt-40">
        {a.coverImage && (
          <Reveal className="relative aspect-[16/9] overflow-hidden rounded-3xl shadow-lift">
            <Image src={a.coverImage} alt={a.coverAlt || a.title} fill priority sizes="(min-width:1024px) 960px, 100vw" className="object-cover" />
          </Reveal>
        )}
      </div>

      <div className="container grid max-w-5xl gap-12 py-16 lg:grid-cols-[1fr_220px]">
        <div>
          {a.isPlaceholder && <PlaceholderNotice className="mb-10">Publication d&apos;exemple destinée à illustrer la mise en page. Elle ne constitue pas une information officielle de la Mairie.</PlaceholderNotice>}
          {(a.eventDate || a.eventPlace) && (
            <div className="mb-10 flex flex-wrap gap-6 rounded-2xl border border-leaf/40 bg-leaf-100/40 p-6">
              {a.eventDate && <p className="flex items-center gap-3 font-semibold text-royal"><CalendarDays className="h-5 w-5 text-leaf-700" />{formatDate(a.eventDate)}</p>}
              {a.eventPlace && <p className="flex items-center gap-3 font-semibold text-royal"><MapPin className="h-5 w-5 text-leaf-700" />{a.eventPlace}</p>}
            </div>
          )}
          <div className="prose-mairie first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-7xl first-letter:leading-[0.85] first-letter:text-royal">
            <Markdown source={a.content} />
          </div>
        </div>
        <aside className="space-y-8 lg:sticky lg:top-32 lg:self-start">
          <ShareLinks url={url} title={a.title} />
          <div className="rounded-2xl bg-white p-5 text-sm text-stone-700 shadow-soft">
            <p className="font-semibold text-royal">Direction de la communication</p>
            <p className="mt-1">{brand.officialName}</p>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="relative bg-white py-20">
          <Wave className="absolute inset-x-0 top-0 rotate-180" color="#F5F8FC" />
          <div className="container">
            <h2 className="font-serif text-3xl font-semibold text-royal">À lire également</h2>
            <ul className="mt-10 grid gap-8 md:grid-cols-3">
              {related.map((r) => (
                <li key={r.id}>
                  <Link href={`/actualites/${r.slug}`} className="group block">
                    <div className="relative aspect-[3/2] overflow-hidden rounded-2xl bg-stone">
                      {r.coverImage && <Image src={r.coverImage} alt="" fill sizes="30vw" className="object-cover transition duration-700 group-hover:scale-105" />}
                    </div>
                    <p className="mt-4 text-xs font-bold uppercase tracking-wider text-stone-500">{formatDate(r.publishedAt)}</p>
                    <h3 className="mt-2 font-bold leading-snug text-royal group-hover:underline group-hover:decoration-leaf group-hover:underline-offset-4">{r.title}</h3>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </article>
  );
}
