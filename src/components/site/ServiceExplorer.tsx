"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState, useTransition } from "react";
import { ArrowRight, Search, X, Clock, Building } from "lucide-react";
import { cn, normalize } from "@/lib/utils";

type ServiceItem = {
  slug: string; title: string; category: string; categoryLabel: string; summary: string; keywords: string | null;
  delay: string | null; office: string | null;
};

export function ServiceExplorer({ services, categories }: { services: ServiceItem[]; categories: { value: string; label: string }[] }) {
  const params = useSearchParams();
  const router = useRouter();
  const [, startTransition] = useTransition();
  const [query, setQuery] = useState(params.get("q") || "");
  const [category, setCategory] = useState(params.get("categorie") || "");

  const sync = (q: string, c: string) => {
    const sp = new URLSearchParams();
    if (q) sp.set("q", q);
    if (c) sp.set("categorie", c);
    startTransition(() => router.replace(`/services${sp.size ? `?${sp}` : ""}`, { scroll: false }));
  };

  const results = useMemo(() => {
    const terms = normalize(query).split(/\s+/).filter(Boolean);
    return services.filter((s) => {
      if (category && s.category !== category) return false;
      if (!terms.length) return true;
      const hay = normalize(`${s.title} ${s.summary} ${s.keywords || ""} ${s.categoryLabel}`);
      return terms.every((t) => hay.includes(t));
    });
  }, [services, query, category]);

  return (
    <div>
      <div className="sticky top-[calc(var(--header-h)-1px)] z-30 -mx-5 border-b border-royal/10 bg-mist/95 px-5 py-5 backdrop-blur md:static md:mx-0 md:border-0 md:bg-transparent md:p-0">
        <div role="search" className="relative">
          <label htmlFor="svc-search" className="sr-only">Rechercher un service ou une démarche</label>
          <Search className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-royal/50" />
          <input
            id="svc-search"
            value={query}
            onChange={(e) => { setQuery(e.target.value); sync(e.target.value, category); }}
            placeholder="Que recherchez-vous ? (ex. naissance, permis, marché, déchets…)"
            className="field !rounded-2xl !py-5 !pl-14 !pr-12 text-lg shadow-soft"
            autoComplete="off"
          />
          {query && (
            <button onClick={() => { setQuery(""); sync("", category); }} className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full p-1.5 hover:bg-stone" aria-label="Effacer la recherche">
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
        <div className="scrollbar-none -mx-5 mt-4 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0" role="group" aria-label="Filtrer par catégorie">
          {[{ value: "", label: "Toutes les démarches" }, ...categories].map((c) => (
            <button
              key={c.value}
              onClick={() => { setCategory(c.value); sync(query, c.value); }}
              aria-pressed={category === c.value}
              className={cn(
                "shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition",
                category === c.value ? "border-royal bg-royal text-white" : "border-royal/15 bg-white text-royal hover:border-royal",
              )}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-8 text-sm text-stone-700" aria-live="polite">
        {results.length} démarche{results.length > 1 ? "s" : ""} {query || category ? "correspondant à votre recherche" : "disponibles"}
      </p>

      <motion.ul layout className="mt-6 grid gap-4 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {results.map((s) => (
            <motion.li
              layout
              key={s.slug}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.3 }}
            >
              <Link href={`/services/${s.slug}`} className="group flex h-full flex-col rounded-2xl border border-royal/10 bg-white p-7 transition duration-300 hover:-translate-y-0.5 hover:border-royal/40 hover:shadow-lift">
                <span className="text-xs font-bold uppercase tracking-label text-leaf-700">{s.categoryLabel}</span>
                <span className="mt-3 flex items-start justify-between gap-4">
                  <span className="text-xl font-bold text-royal">{s.title}</span>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-royal/15 transition group-hover:border-leaf group-hover:bg-leaf">
                    <ArrowRight className="h-4 w-4 text-royal" />
                  </span>
                </span>
                <span className="mt-3 flex-1 leading-relaxed text-stone-700">{s.summary}</span>
                <span className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t border-royal/10 pt-4 text-xs text-stone-500">
                  {s.delay && <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> {s.delay}</span>}
                  {s.office && <span className="flex items-center gap-1.5"><Building className="h-3.5 w-3.5" /> {s.office}</span>}
                </span>
              </Link>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      {results.length === 0 && (
        <div className="mt-6 rounded-2xl border border-dashed border-royal/20 p-10 text-center">
          <p className="font-serif text-2xl text-royal">Aucune démarche ne correspond.</p>
          <p className="mt-2 text-stone-700">Essayez un autre mot-clé ou posez votre question directement aux services municipaux.</p>
          <Link href="/participation?type=INFORMATION" className="btn btn-royal mt-6">Demander une information</Link>
        </div>
      )}
    </div>
  );
}
