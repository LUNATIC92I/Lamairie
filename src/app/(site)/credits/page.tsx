import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/ui/PageHero";
import { allPhotos } from "@/config/images";

export const metadata: Metadata = { title: "Crédits photographiques", alternates: { canonical: "/credits" } };

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Informations" title="Crédits photographiques" intro="Les photographies de N'Djamena utilisées sur ce portail sont publiées sous licences libres. Merci à leurs auteurs." crumbs={[{ label: "Accueil", href: "/" }, { label: "Crédits" }]} />
      <section className="section !pt-14">
        <div className="container">
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {allPhotos.map((p) => (
              <li key={p.src} className="overflow-hidden rounded-2xl border border-royal/10 bg-white">
                <div className="relative aspect-[3/2]"><Image src={p.src} alt={p.alt} fill sizes="(min-width:1024px) 30vw, 50vw" className="object-cover" /></div>
                <div className="p-5 text-sm">
                  <p className="font-semibold text-royal">{p.caption}</p>
                  <p className="mt-1 text-stone-700">© {p.credit} — {p.license}</p>
                  <a href={p.source} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-xs text-royal underline decoration-leaf underline-offset-2">Source et licence</a>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-sm text-stone-500">Fonds de carte : © contributeurs OpenStreetMap (ODbL). Emblème : Commune de la Ville de N&apos;Djamena.</p>
        </div>
      </section>
    </>
  );
}
