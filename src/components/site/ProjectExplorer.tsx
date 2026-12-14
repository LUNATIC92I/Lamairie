"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { ArrowUpRight, Calendar, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import { ProgressBar } from "./ProgressBar";

export type ProjectCardData = {
  slug: string; title: string; summary: string; category: string; categoryLabel: string; status: string; statusLabel: string;
  color: string; district: string | null; location: string; progress: number; coverImage: string | null; period: string; isPlaceholder: boolean;
};

export function ProjectExplorer({ projects, categories, statuses }: { projects: ProjectCardData[]; categories: { value: string; label: string }[]; statuses: { value: string; label: string }[] }) {
  const [cat, setCat] = useState("");
  const [status, setStatus] = useState("");
  const list = useMemo(() => projects.filter((p) => (!cat || p.category === cat) && (!status || p.status === status)), [projects, cat, status]);

  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="scrollbar-none -mx-5 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:flex-wrap lg:px-0" role="group" aria-label="Filtrer par catégorie">
          {[{ value: "", label: "Toutes les catégories" }, ...categories].map((c) => (
            <button key={c.value} onClick={() => setCat(c.value)} aria-pressed={cat === c.value}
              className={cn("shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition", cat === c.value ? "border-royal bg-royal text-white" : "border-royal/15 bg-white text-royal hover:border-royal")}>
              {c.label}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-3 text-sm font-semibold text-royal">
          État
          <select value={status} onChange={(e) => setStatus(e.target.value)} className="field !w-auto !py-2">
            <option value="">Tous</option>
            {statuses.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        </label>
      </div>

      <motion.ul layout className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.li layout key={p.slug} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.4 }}>
              <Link href={`/projets/${p.slug}`} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-stone">
                  {p.coverImage && <Image src={p.coverImage} alt="" fill sizes="(min-width:1280px) 30vw, (min-width:768px) 45vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />}
                  <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-royal shadow-soft">
                    <span className="h-2 w-2 rounded-full" style={{ background: p.color }} /> {p.statusLabel}
                  </span>
                  {p.isPlaceholder && <span className="placeholder-tag absolute right-4 top-4">Démonstration</span>}
                  <span className="absolute bottom-4 right-4 flex h-11 w-11 translate-y-3 items-center justify-center rounded-full bg-leaf text-royal-950 opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </div>
                <p className="mt-5 text-xs font-bold uppercase tracking-label text-leaf-700">{p.categoryLabel}</p>
                <h3 className="mt-2 text-xl font-bold leading-snug text-royal">{p.title}</h3>
                <p className="mt-2 line-clamp-2 text-stone-700">{p.summary}</p>
                <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-xs text-stone-500">
                  <span className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" /> {p.district || p.location}</span>
                  <span className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" /> {p.period}</span>
                </p>
                <ProgressBar value={p.progress} className="mt-5" />
              </Link>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
      {list.length === 0 && <p className="mt-10 rounded-2xl border border-dashed border-royal/20 p-10 text-center text-stone-700">Aucun projet ne correspond à ces critères.</p>}
    </div>
  );
}
