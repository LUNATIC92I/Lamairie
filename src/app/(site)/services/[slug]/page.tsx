import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Building, CheckCircle2, Clock, FileText, Mail, Phone, Wallet, CalendarClock, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { PlaceholderNotice } from "@/components/ui/Placeholder";
import { Markdown } from "@/lib/markdown";
import { getService, getServices } from "@/lib/queries";
import { serviceCategoryLabels } from "@/lib/labels";
import { lines } from "@/lib/utils";
import { photos } from "@/config/images";
import { PrintButton } from "@/components/site/PrintButton";

type Props = { params: Promise<{ slug: string }> };
export const revalidate = 300;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = await getService((await params).slug);
  if (!s) return {};
  return { title: s.title, description: s.summary, alternates: { canonical: `/services/${s.slug}` } };
}

export default async function ServicePage({ params }: Props) {
  const service = await getService((await params).slug);
  if (!service) notFound();
  const all = await getServices();
  const related = all.filter((s) => s.category === service.category && s.id !== service.id).slice(0, 3);

  const facts = [
    { Icon: Clock, label: "Délai indicatif", value: service.delay },
    { Icon: Wallet, label: "Coût", value: service.fees },
    { Icon: CalendarClock, label: "Horaires", value: service.hours },
    { Icon: Building, label: "Où s'adresser", value: service.office },
  ].filter((f) => f.value);

  return (
    <>
      <PageHero
        eyebrow={serviceCategoryLabels[service.category]}
        title={service.title}
        intro={service.summary}
        image={photos.market.src}
        crumbs={[{ label: "Accueil", href: "/" }, { label: "Services", href: "/services" }, { label: service.title }]}
      />
      <section className="section !pt-14">
        <div className="container grid gap-14 lg:grid-cols-12">
          <article className="lg:col-span-8">
            {service.isPlaceholder && (
              <PlaceholderNotice className="mb-10">
                Fiche provisoire : les conditions, pièces, délais et tarifs indiqués doivent être confirmés par le service
                concerné avant toute démarche.
              </PlaceholderNotice>
            )}

            {facts.length > 0 && (
              <Stagger className="mb-14 grid gap-px overflow-hidden rounded-2xl border border-royal/10 bg-royal/10 sm:grid-cols-2">
                {facts.map(({ Icon, label, value }) => (
                  <StaggerItem key={label} className="flex gap-4 bg-white p-6">
                    <Icon className="h-5 w-5 shrink-0 text-leaf-600" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-stone-500">{label}</p>
                      <p className="mt-1 font-semibold text-royal">{value}</p>
                    </div>
                  </StaggerItem>
                ))}
              </Stagger>
            )}

            <Reveal className="prose-mairie">
              <Markdown source={service.description} />
            </Reveal>

            <div className="mt-14 grid gap-10 md:grid-cols-2">
              <Reveal>
                <h2 className="flex items-center gap-3 font-serif text-2xl font-semibold text-royal"><CheckCircle2 className="h-6 w-6 text-leaf" /> Conditions</h2>
                <ul className="mt-5 space-y-3">
                  {lines(service.conditions).map((c) => (
                    <li key={c} className="flex gap-3 text-stone-700"><span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-leaf" />{c}</li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={0.08}>
                <h2 className="flex items-center gap-3 font-serif text-2xl font-semibold text-royal"><FileText className="h-6 w-6 text-leaf-600" /> Documents à fournir</h2>
                <ul className="mt-5 space-y-3">
                  {lines(service.documents).map((c) => (
                    <li key={c} className="flex gap-3 rounded-lg bg-white px-4 py-3 text-stone-700 shadow-soft">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border border-royal/30" aria-hidden />
                      {c}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            {lines(service.procedure).length > 0 && (
              <Reveal className="mt-14">
                <h2 className="font-serif text-2xl font-semibold text-royal">Comment procéder ?</h2>
                <ol className="mt-8 space-y-0">
                  {lines(service.procedure).map((step, i, arr) => (
                    <li key={i} className="relative flex gap-6 pb-8 last:pb-0">
                      {i < arr.length - 1 && <span className="absolute left-5 top-11 h-[calc(100%-2.75rem)] w-px bg-royal/15" aria-hidden />}
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-royal font-serif text-lg text-leaf-300">{i + 1}</span>
                      <p className="pt-2 text-stone-700">{step}</p>
                    </li>
                  ))}
                </ol>
              </Reveal>
            )}

            <div className="mt-14 flex flex-wrap gap-3 border-t border-royal/10 pt-8">
              <Link href="/services" className="btn btn-outline"><ArrowLeft className="h-4 w-4" /> Tous les services</Link>
              <PrintButton />
            </div>
          </article>

          <aside className="space-y-6 lg:col-span-4">
            <Reveal className="rounded-3xl bg-royal p-8 text-white lg:sticky lg:top-32">
              <p className="eyebrow eyebrow-light">Contacter le service</p>
              <p className="mt-4 font-serif text-2xl">{service.office || "Service compétent"}</p>
              <ul className="mt-6 space-y-3 text-sm text-white/80">
                {service.phone && <li className="flex items-center gap-3"><Phone className="h-4 w-4 text-leaf" /><a href={`tel:${service.phone.replace(/\s/g, "")}`} className="link-underline">{service.phone}</a></li>}
                {service.email && <li className="flex items-center gap-3"><Mail className="h-4 w-4 text-leaf" /><a href={`mailto:${service.email}`} className="link-underline break-all">{service.email}</a></li>}
                {service.hours && <li className="flex items-start gap-3"><CalendarClock className="mt-0.5 h-4 w-4 text-leaf" />{service.hours}</li>}
              </ul>
              <Link href={`/participation?type=CONTACT&service=${encodeURIComponent(service.title)}`} className="btn btn-leaf mt-8 w-full">
                Écrire au service <ArrowRight className="btn-arrow h-4 w-4" />
              </Link>
            </Reveal>
            {related.length > 0 && (
              <div className="rounded-3xl border border-royal/10 bg-white p-8">
                <p className="text-xs font-bold uppercase tracking-label text-leaf-700">Démarches associées</p>
                <ul className="mt-4 divide-y divide-royal/10">
                  {related.map((r) => (
                    <li key={r.id}>
                      <Link href={`/services/${r.slug}`} className="group flex items-center justify-between gap-3 py-4 font-semibold text-royal">
                        {r.title} <ArrowRight className="h-4 w-4 shrink-0 text-leaf-600 transition group-hover:translate-x-1" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </section>
    </>
  );
}

