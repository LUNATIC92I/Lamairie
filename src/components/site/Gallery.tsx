"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { cn } from "@/lib/utils";

export type GalleryItem = { id: string; title: string; caption: string | null; category: string; url: string; credit: string | null; width: number | null; height: number | null };

export function Gallery({ items, categories }: { items: GalleryItem[]; categories: { value: string; label: string }[] }) {
  const [cat, setCat] = useState("");
  const [index, setIndex] = useState<number | null>(null);
  const [dir, setDir] = useState(0);
  const list = useMemo(() => items.filter((i) => !cat || i.category === cat), [items, cat]);

  const go = useCallback((d: number) => {
    setDir(d);
    setIndex((i) => (i === null ? i : (i + d + list.length) % list.length));
  }, [list.length]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIndex(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [index, go]);

  const current = index !== null ? list[index] : null;

  return (
    <div>
      <div className="scrollbar-none -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:justify-center md:px-0" role="group" aria-label="Catégories de la galerie">
        {[{ value: "", label: "Toutes les images" }, ...categories].map((c) => (
          <button key={c.value} onClick={() => setCat(c.value)} aria-pressed={cat === c.value}
            className={cn("shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition", cat === c.value ? "border-royal bg-royal text-white" : "border-royal/15 bg-white text-royal hover:border-royal")}>
            {c.label}
          </button>
        ))}
      </div>

      <motion.ul layout className="mt-12 columns-1 gap-4 sm:columns-2 lg:columns-3 [&>li]:mb-4">
        <AnimatePresence mode="popLayout">
          {list.map((img, i) => (
            <motion.li layout key={img.id} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.4 }} className="break-inside-avoid">
              <button type="button" onClick={() => { setDir(0); setIndex(i); }} className="group relative block w-full overflow-hidden rounded-2xl bg-stone text-left" aria-label={`Agrandir : ${img.title}`}>
                <Image
                  src={img.url}
                  alt={img.title}
                  width={img.width || 1200}
                  height={img.height || 800}
                  sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                  className="h-auto w-full transition duration-700 group-hover:scale-[1.04]"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-royal-950/80 via-royal-950/0 to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
                <span className="absolute inset-x-5 bottom-5 translate-y-3 opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <span className="block font-semibold text-white">{img.title}</span>
                  {img.credit && <span className="text-xs text-white/70">© {img.credit}</span>}
                </span>
                <Expand className="absolute right-4 top-4 h-9 w-9 rounded-full bg-white/90 p-2.5 text-royal opacity-0 transition group-hover:opacity-100" />
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <AnimatePresence>
        {current && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={current.title}
            className="fixed inset-0 z-[100] flex flex-col bg-royal-950/97 backdrop-blur"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          >
            <div className="flex items-center justify-between px-5 py-4 text-white">
              <p className="text-sm text-white/60">{(index ?? 0) + 1} / {list.length}</p>
              <button onClick={() => setIndex(null)} className="rounded-full p-2.5 hover:bg-white/10" aria-label="Fermer la visionneuse" autoFocus><X className="h-6 w-6" /></button>
            </div>
            <div className="relative flex-1 overflow-hidden" onClick={(e) => e.target === e.currentTarget && setIndex(null)}>
              <AnimatePresence initial={false} custom={dir} mode="popLayout">
                <motion.div
                  key={current.id}
                  custom={dir}
                  initial={{ opacity: 0, x: dir * 80 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: dir * -80 }}
                  transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
                  className="absolute inset-4 md:inset-x-24"
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  onDragEnd={(_, info) => { if (info.offset.x < -60) go(1); else if (info.offset.x > 60) go(-1); }}
                >
                  <Image src={current.url} alt={current.title} fill sizes="100vw" className="object-contain" priority />
                </motion.div>
              </AnimatePresence>
              <button onClick={() => go(-1)} className="absolute left-3 top-1/2 hidden -translate-y-1/2 rounded-full bg-white/10 p-3 text-white transition hover:bg-leaf hover:text-royal-950 md:block" aria-label="Image précédente"><ChevronLeft className="h-6 w-6" /></button>
              <button onClick={() => go(1)} className="absolute right-3 top-1/2 hidden -translate-y-1/2 rounded-full bg-white/10 p-3 text-white transition hover:bg-leaf hover:text-royal-950 md:block" aria-label="Image suivante"><ChevronRight className="h-6 w-6" /></button>
            </div>
            <div className="px-5 py-5 text-center text-white">
              <p className="font-serif text-xl">{current.title}</p>
              {current.caption && <p className="mx-auto mt-1 max-w-2xl text-sm text-white/65">{current.caption}</p>}
              {current.credit && <p className="mt-1 text-xs text-white/45">© {current.credit}</p>}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
