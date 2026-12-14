import type { Metadata } from "next";
import Link from "next/link";
import { Download, FileText, FileClock } from "lucide-react";
import type { PublicationType } from "@prisma/client";
import { PageHero } from "@/components/ui/PageHero";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { PlaceholderTag } from "@/components/ui/Placeholder";
import { prisma } from "@/lib/db";
import { publicationTypeLabels } from "@/lib/labels";
import { cn, formatDate } from "@/lib/utils";
import { photos } from "@/config/images";

export const metadata: Metadata = {
  title: "Publications officielles",
  description: "Arrêtés municipaux, délibérations du conseil, budgets, rapports d'activité, avis et guides pratiques de la Mairie de N'Djamena.",
  alternates: { canonical: "/publications" },
};
export const dynamic = "force-dynamic";

type Props = { searchParams: Promise<{ type?: string; q?: string }> };

export default async function PublicationsPage({ searchParams }: Props) {
  const sp = await searchParams;
  const type = sp.type && sp.type in publicationTypeLabels ? (sp.type as PublicationType) : undefined;
  const q = (sp.q || "").slice(0, 80).trim();
  const items = await prisma.publication.findMany({
    where: {
      status: "PUBLISHED",
      ...(type ? { type } : {}),
      ...(q ? { OR: [{ title: { contains: q, mode: "insensitive" } }, { description: { contains: q, mode: "insensitive" } }, { reference: { contains: q, mode: "insensitive" } }] } : {}),
    },
    orderBy: { publishedAt: "desc" },
  });
  const counts = await prisma.publication.groupBy({ by: ["type"], where: { status: "PUBLISHED" }, _count: true });
  const countOf = (t: string) => counts.find((c) => c.type === t)?._count ?? 0;

  return (
    <>
      <PageHero
        eyebrow="Publications"
        title="Documents officiels & transparence"
        intro="Les actes et documents publics de la Commune, consultables et téléchargeables librement."
        image={photos.historic.src}
        imageAlt={photos.historic.alt}
        crumbs={[{ label: "Accueil", href: "/" }, { label: "Publications" }]}
      />
      <section className="section !pt-14">
        <div className="container grid gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <div className="lg:sticky lg:top-32">
              <form role="search" className="mb-6">
                {type && <input type="hidden" name="type" value={type} />}
                <label htmlFor="pub-q" className="field-label">Rechercher un document</label>
                <input id="pub-q" name="q" defaultValue={q} placeholder="Titre, référence…" className="field" />
              </form>
              <nav aria-label="Types de documents">
                <ul className="space-y-1">
                  {[["", "Tous les documents", counts.reduce((s, c) => s + c._count, 0)] as const, ...Object.entries(publicationTypeLabels).map(([k, l]) => [k, l, countOf(k)] as const)].map(([k, l, n]) => (
                    <li key={k}>
                      <Link href={k ? `/publications?type=${k}` : "/publications"} aria-current={(type || "") === k ? "page" : undefined}
                        className={cn("flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition", (type || "") === k ? "bg-royal text-white" : "text-royal hover:bg-white")}>
                        {l} <span className={cn("rounded-full px-2 py-0.5 text-xs", (type || "") === k ? "bg-white/15" : "bg-stone")}>{n}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </aside>
          <div className="lg:col-span-9">
            <Stagger as="ul" className="space-y-4">
              {items.map((p) => (
                <StaggerItem as="li" key={p.id}>
                  <div className="group grid gap-5 rounded-2xl border border-royal/10 bg-white p-6 transition duration-300 hover:border-royal/30 hover:shadow-soft sm:grid-cols-[64px_1fr_auto] sm:items-center">
                    <div className="relative flex h-16 w-14 items-center justify-center rounded-md border border-royal/15 bg-mist">
                      <span className="absolute right-0 top-0 h-3.5 w-3.5 rounded-bl-md border-b border-l border-royal/15 bg-white" aria-hidden />
                      <FileText className="h-6 w-6 text-royal" strokeWidth={1.5} />
                    </div>
                    <div>
                      <p className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-wider">
                        <span className="text-leaf-700">{publicationTypeLabels[p.type]}</span>
                        {p.reference && <span className="text-stone-500">Réf. {p.reference}</span>}
                        <span className="text-stone-500">{formatDate(p.publishedAt)}</span>
                        {p.isPlaceholder && <PlaceholderTag label="Exemple" />}
                      </p>
                      <h2 className="mt-2 text-lg font-bold leading-snug text-royal">{p.title}</h2>
                      <p className="mt-1 text-sm text-stone-700">{p.description}</p>
                    </div>
                    {p.fileUrl ? (
                      <a href={p.fileUrl} target="_blank" rel="noopener" className="btn btn-royal !py-2.5" download>
                        <Download className="h-4 w-4" /> PDF{p.fileSize ? ` · ${p.fileSize}` : ""}
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-2 text-sm text-stone-500"><FileClock className="h-4 w-4" /> Document à venir</span>
                    )}
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
            {items.length === 0 && <p className="rounded-2xl border border-dashed border-royal/20 p-10 text-center text-stone-700">Aucun document ne correspond à votre recherche.</p>}
          </div>
        </div>
      </section>
    </>
  );
}
