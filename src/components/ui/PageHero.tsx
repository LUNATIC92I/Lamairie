import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Crenel } from "./Crenel";

type Crumb = { label: string; href?: string };

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  image?: string;
  imageAlt?: string;
  crumbs: Crumb[];
  children?: React.ReactNode;
};

/** En-tête de rubrique : chaque page possède une bannière photographique sobre et un fil d'Ariane. */
export function PageHero({ eyebrow, title, intro, image, imageAlt = "", crumbs, children }: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-950 pb-16 pt-[calc(var(--header-h)+4.5rem)] text-white md:pb-24 md:pt-[calc(var(--header-h)+6rem)]">
      {image && (
        <>
          <Image src={image} alt={imageAlt} fill priority sizes="100vw" className="-z-20 object-cover opacity-45 animate-[fade-up_1.2s_ease_both]" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950 via-navy-950/85 to-navy-950/30" />
        </>
      )}
      <div className="absolute inset-0 -z-10 bg-weave-light opacity-60" />
      <div className="container">
        <nav aria-label="Fil d'Ariane" className="mb-10">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-white/60">
            {crumbs.map((c, i) => (
              <li key={i} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight className="h-3 w-3" aria-hidden />}
                {c.href ? (
                  <Link href={c.href} className="transition hover:text-gold-300">{c.label}</Link>
                ) : (
                  <span aria-current="page" className="text-white/90">{c.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <div className="max-w-4xl animate-fade-up">
          <p className="eyebrow eyebrow-light">{eyebrow}</p>
          <h1 className="mt-5 font-serif text-title font-semibold text-white md:text-[clamp(2.4rem,5vw,4.2rem)]">{title}</h1>
          {intro && <div className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75">{intro}</div>}
          {children}
        </div>
      </div>
      <Crenel className="absolute inset-x-0 bottom-0 opacity-90" color="#F8F7F2" />
    </section>
  );
}
