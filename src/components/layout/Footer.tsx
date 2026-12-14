import Link from "next/link";
import Image from "next/image";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Youtube, Clock } from "lucide-react";
import { brand } from "@/config/site";
import { getSiteSettings } from "@/lib/settings";
import { Crenel, Star } from "@/components/ui/Crenel";
import { NewsletterForm } from "@/components/site/NewsletterForm";
import { PlaceholderTag } from "@/components/ui/Placeholder";

function XIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.3L5.3 21H2.2l7.2-8.3L1.8 3h6.4l4.4 5.8L17.8 3Zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5Z" />
    </svg>
  );
}

const columns = [
  {
    title: "La Ville",
    links: [
      { label: "Présentation de la municipalité", href: "/municipalite" },
      { label: "Le Maire", href: "/le-maire" },
      { label: "Organigramme", href: "/municipalite/organigramme" },
      { label: "Projets & développement", href: "/projets" },
      { label: "Galerie multimédia", href: "/galerie" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "État civil", href: "/services?categorie=ETAT_CIVIL" },
      { label: "Légalisation de documents", href: "/services/legalisation-de-documents" },
      { label: "Urbanisme & permis", href: "/services?categorie=URBANISME" },
      { label: "Hygiène & assainissement", href: "/services/hygiene-et-assainissement" },
      { label: "Gestion des marchés", href: "/services/gestion-des-marches" },
    ],
  },
  {
    title: "Citoyens",
    links: [
      { label: "Signaler un problème", href: "/participation" },
      { label: "Suivre une demande", href: "/participation/suivi" },
      { label: "Actualités & communiqués", href: "/actualites" },
      { label: "Publications officielles", href: "/publications" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export async function Footer() {
  const site = await getSiteSettings();
  const socials = [
    { href: site.socials.facebook, label: "Facebook", Icon: Facebook },
    { href: site.socials.x, label: "X (Twitter)", Icon: XIcon },
    { href: site.socials.youtube, label: "YouTube", Icon: Youtube },
    { href: site.socials.instagram, label: "Instagram", Icon: Instagram },
    { href: site.socials.linkedin, label: "LinkedIn", Icon: Linkedin },
  ];

  return (
    <footer className="relative mt-auto overflow-hidden bg-navy-950 text-white">
      <Crenel className="absolute inset-x-0 top-0 rotate-180" color="#F8F7F2" />
      <div className="absolute inset-0 bg-weave-light opacity-40" aria-hidden />
      <div className="container relative pt-20">
        {/* Bandeau newsletter */}
        <div className="grid gap-10 border-b border-white/10 pb-14 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <p className="eyebrow eyebrow-light">Lettre d&apos;information</p>
            <h2 className="mt-4 font-serif text-3xl font-semibold text-white md:text-4xl">
              Recevez l&apos;essentiel de la vie municipale.
            </h2>
            <p className="mt-3 max-w-lg text-white/65">
              Communiqués, travaux dans votre arrondissement, événements : une sélection envoyée par la Direction de la communication.
            </p>
          </div>
          <div className="lg:col-span-6">
            <NewsletterForm />
          </div>
        </div>

        <div className="grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-4">
              <Image src={brand.logo} alt={brand.logoAlt} width={72} height={72} className="rounded-full bg-white" />
              <div>
                <p className="font-serif text-xl font-semibold">{brand.name}</p>
                <p className="text-sm text-white/60">{brand.officialName}</p>
                <p className="mt-1 text-sm text-gold-300" lang="ar" dir="rtl">{brand.arabicName}</p>
              </div>
            </div>
            <address className="mt-8 space-y-3.5 text-sm not-italic text-white/75">
              {site.isPlaceholder && <PlaceholderTag label="Coordonnées provisoires" className="!border-gold-300/50 !bg-gold/10 !text-gold-300" />}
              <p className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />{site.address}<br />{site.postalBox}</p>
              <p className="flex gap-3"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" /><a href={`tel:${site.phone.replace(/\s/g, "")}`} className="link-underline">{site.phone}</a></p>
              <p className="flex gap-3"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" /><a href={`mailto:${site.email}`} className="link-underline">{site.email}</a></p>
              <p className="flex gap-3"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" />{site.hours}</p>
            </address>
          </div>
          {columns.map((col) => (
            <div key={col.title} className="lg:col-span-2 lg:first-of-type:col-start-6">
              <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-label text-gold-300">
                <Star size={10} /> {col.title}
              </h3>
              <ul className="mt-5 space-y-3 text-sm">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="link-underline text-white/70 transition hover:text-white">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="lg:col-span-2">
            <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-label text-gold-300">
              <Star size={10} /> Suivez-nous
            </h3>
            <ul className="mt-5 flex flex-wrap gap-2">
              {socials.map(({ href, label, Icon }) => (
                <li key={label}>
                  {href ? (
                    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 transition hover:-translate-y-0.5 hover:border-gold hover:bg-gold hover:text-navy-950">
                      <Icon className="h-4 w-4" />
                    </a>
                  ) : (
                    <span title={`${label} — lien officiel à renseigner`} className="flex h-10 w-10 items-center justify-center rounded-full border border-dashed border-white/15 text-white/30">
                      <Icon className="h-4 w-4" aria-hidden />
                      <span className="sr-only">{label} (lien à venir)</span>
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-7 text-xs text-white/50 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {brand.officialName}. Tous droits réservés.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li><Link href="/mentions-legales" className="hover:text-white">Mentions légales</Link></li>
            <li><Link href="/confidentialite" className="hover:text-white">Politique de confidentialité</Link></li>
            <li><Link href="/accessibilite" className="hover:text-white">Accessibilité</Link></li>
            <li><Link href="/plan-du-site" className="hover:text-white">Plan du site</Link></li>
            <li><Link href="/credits" className="hover:text-white">Crédits photographiques</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
