import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { SealRings, Wave } from "./Motifs";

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
    <section className="relative isolate overflow-hidden bg-royal-950 pb-16 pt-[calc(var(--header-h)+4.5rem)] text-white md:pb-24 md:pt-[calc(var(--header-h)+6rem)]">
      {image && (
        <>
          <Image src={image} alt={imageAlt} fill priority sizes="100vw" className="-z-20 object-cover opacity-45 animate-[fade-up_1.2s_ease_both]" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-royal-950 via-royal-950/85 to-royal-950/30" />
        </>
      )}
      <div className="absolute inset-0 -z-10 bg-weave-light opacity-60" />
      <div className="absolute inset-0 -z-10 bg-brand-glow opacity-60" />
      <SealRings className="pointer-events-none absolute -right-32 -top-24 -z-10 hidden h-[560px] w-[560px] text-white/10 md:block" />
      <div className="container">
        <nav aria-label="Fil d'Ariane" className="mb-10">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-white/60">
            {crumbs.map((c, i) => (
              <li key={i} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight className="h-3 w-3" aria-hidden />}
                {c.href ? (
                  <Link href={c.href} className="transition hover:text-leaf-300">{c.label}</Link>
                ) : (
                  <span aria-current="page" className="text-white/90">{c.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <div className="max-w-4xl animate-fade-up">
          <p className="eyebrow eyebrow-light">{eyebrow}</p>
          <h1 className="mt-5 font-serif text-title font-bold text-white md:text-[clamp(2.6rem,5.4vw,4.6rem)]">{title}</h1>
          {intro && <div className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75">{intro}</div>}
          {children}
        </div>
      </div>
      <Wave className="absolute inset-x-0 -bottom-px" color="#F5F8FC" />
    </section>
  );
}
