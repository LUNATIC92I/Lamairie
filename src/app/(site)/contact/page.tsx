import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { ContactForm } from "@/components/site/ContactForm";
import { ProjectMap } from "@/components/site/ProjectMap";
import { PlaceholderNotice } from "@/components/ui/Placeholder";
import { getSiteSettings } from "@/lib/settings";
import { prisma } from "@/lib/db";
import { photos } from "@/config/images";

export const metadata: Metadata = {
  title: "Contact",
  description: "Coordonnées, horaires d'ouverture et formulaire de contact de la Mairie de N'Djamena.",
  alternates: { canonical: "/contact" },
};
export const revalidate = 300;

export default async function ContactPage() {
  const site = await getSiteSettings();
  const units = await prisma.orgUnit.findMany({ where: { type: { in: ["DIRECTION", "SERVICE"] } }, orderBy: { order: "asc" }, select: { name: true } });
  const items = [
    { Icon: MapPin, label: "Adresse", value: <>{site.address}<br />{site.postalBox}</> },
    { Icon: Phone, label: "Téléphone", value: <><a href={`tel:${site.phone.replace(/\s/g, "")}`} className="link-underline">{site.phone}</a>{site.phoneSecondary && <><br /><a href={`tel:${site.phoneSecondary.replace(/\s/g, "")}`} className="link-underline">{site.phoneSecondary}</a></>}</> },
    { Icon: Mail, label: "Courriel", value: <a href={`mailto:${site.email}`} className="link-underline">{site.email}</a> },
    { Icon: Clock, label: "Horaires", value: site.hours },
  ];
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Joindre la Mairie de N'Djamena"
        intro="Une question, une démarche, un message pour un service ? Nos équipes vous répondent."
        image={photos.nation.src}
        imageAlt={photos.nation.alt}
        crumbs={[{ label: "Accueil", href: "/" }, { label: "Contact" }]}
      />
      <section className="section !pt-14">
        <div className="container grid gap-12 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-5">
            {site.isPlaceholder && <PlaceholderNotice>Coordonnées provisoires : elles seront remplacées par les coordonnées officielles depuis l&apos;administration (Paramètres).</PlaceholderNotice>}
            <Reveal as="ul" className="divide-y divide-royal/10 rounded-3xl border border-royal/10 bg-white">
              {items.map(({ Icon, label, value }) => (
                <li key={label} className="flex gap-5 p-6">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-mist text-leaf-700"><Icon className="h-5 w-5" /></span>
                  <div><p className="text-xs font-bold uppercase tracking-wider text-stone-500">{label}</p><div className="mt-1 font-semibold text-royal">{value}</div></div>
                </li>
              ))}
            </Reveal>
            <Reveal className="overflow-hidden rounded-3xl shadow-soft">
              <ProjectMap height={300} zoom={15} center={[site.mapLatitude, site.mapLongitude]}
                projects={[{ slug: "", title: "Hôtel de Ville de N'Djamena", status: "ACHEVE", statusLabel: "Mairie centrale", color: "#124091", category: "", latitude: site.mapLatitude, longitude: site.mapLongitude, location: site.address, progress: 100 }]} />
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <h2 className="font-serif text-3xl font-semibold text-royal">Écrire aux services municipaux</h2>
            <p className="mb-8 mt-2 text-stone-700">Chaque message reçoit un numéro de référence permettant d&apos;en suivre le traitement.</p>
            <ContactForm services={units.map((u) => u.name)} />
          </div>
        </div>
      </section>
    </>
  );
}
