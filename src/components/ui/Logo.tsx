import Image from "next/image";
import Link from "next/link";
import { brand } from "@/config/site";
import { cn } from "@/lib/utils";

export function Logo({ light = false, size = 52, className }: { light?: boolean; size?: number; className?: string }) {
  return (
    <Link href="/" className={cn("group flex items-center gap-3", className)} aria-label={`${brand.name} — accueil`}>
      <Image
        src={brand.logo}
        alt={brand.logoAlt}
        width={size}
        height={size}
        priority
        className="shrink-0 rounded-full bg-white shadow-sm ring-1 ring-black/5 transition-transform duration-500 group-hover:rotate-[8deg]"
      />
      <span className="flex flex-col whitespace-nowrap leading-none">
        <span className={cn("text-[0.62rem] font-bold uppercase tracking-[0.22em]", light ? "text-leaf-300" : "text-leaf-700")}>
          Commune de la Ville
        </span>
        <span className={cn("mt-1 font-serif text-[1.22rem] font-semibold tracking-tight", light ? "text-white" : "text-royal")}>
          Mairie de N&apos;Djamena
        </span>
      </span>
    </Link>
  );
}
