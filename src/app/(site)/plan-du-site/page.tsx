import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { mainNav } from "@/config/site";
import { getServices, getProjects } from "@/lib/queries";

export const metadata: Metadata = { title: "Plan du site", alternates: { canonical: "/plan-du-site" } };
export const revalidate = 600;

export default async function Page() {
  const [services, projects] = await Promise.all([getServices(), getProjects()]);
  const extra = [
    { label: "Espace citoyen", href: "/participation", children: [{ label: "Faire une demande", href: "/participation" }, { label: "Suivre une demande", href: "/participation/suivi" }] },
    { label: "Fiches services", href: "/services", children: services.map((s) => ({ label: s.title, href: `/services/${s.slug}` })) },
    { label: "Fiches projets", href: "/projets", children: projects.map((p) => ({ label: p.title, href: `/projets/${p.slug}` })) },
    { label: "Informations", href: "/mentions-legales", children: [
      { label: "Mentions légales", href: "/mentions-legales" }, { label: "Confidentialité", href: "/confidentialite" },
      { label: "Accessibilité", href: "/accessibilite" }, { label: "Crédits photographiques", href: "/credits" },
    ] },
  ];
  return (
    <>
      <PageHero eyebrow="Navigation" title="Plan du site" crumbs={[{ label: "Accueil", href: "/" }, { label: "Plan du site" }]} />
      <section className="section !pt-14">
        <div className="container grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {[...mainNav, ...extra].map((s) => (
            <div key={s.label + s.href}>
              <h2 className="font-serif text-xl font-semibold"><Link href={s.href} className="link-underline text-royal">{s.label}</Link></h2>
              {s.children && (
                <ul className="mt-3 space-y-2 border-l border-leaf/50 pl-4 text-sm">
                  {s.children.map((c) => <li key={c.href + c.label}><Link href={c.href} className="text-stone-700 hover:text-royal">{c.label}</Link></li>)}
                </ul>
              )}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
