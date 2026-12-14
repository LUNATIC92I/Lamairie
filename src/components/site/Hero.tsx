"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, ArrowDown } from "lucide-react";
import { brand } from "@/config/site";
import { SealRings, Star } from "@/components/ui/Motifs";

const ease = [0.2, 0.7, 0.2, 1] as const;

export function Hero({ image, imageAlt, credit }: { image: string; imageAlt: string; credit?: string }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["0%", "22%"]);
  const scale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1.06, 1.16]);
  const contentY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, -80]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const words = ["MAIRIE", "DE", "N'DJAMENA"];

  return (
    <section ref={ref} className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-royal-950 text-white">
      <motion.div style={{ y, scale }} className="absolute inset-0 -z-20 will-change-transform">
        <Image src={image} alt={imageAlt} fill priority sizes="100vw" className="object-cover" />
      </motion.div>
      {/* Voile : lisibilité sans dégradé tape-à-l'œil */}
      <div className="absolute inset-0 -z-10 bg-royal-950/45" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-royal-950 via-royal-950/35 to-royal-950/10" />
      <div className="absolute inset-0 -z-10 bg-brand-glow opacity-70" />
      <div className="grain absolute inset-0 -z-10" />
      {/* Anneau du sceau communal, en filigrane */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-1/2 -z-10 hidden w-[min(62vw,860px)] -translate-y-1/2 text-white/[0.13] lg:block"
        initial={{ opacity: 0, rotate: -12, scale: 0.94 }}
        animate={{ opacity: 1, rotate: 0, scale: 1 }}
        transition={{ duration: 1.8, delay: 0.3, ease }}
      >
        <SealRings className="h-auto w-full" />
      </motion.div>

      <motion.div style={{ y: contentY, opacity: contentOpacity }} className="container relative pb-36 pt-40 md:pb-44">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease }}
          className="eyebrow eyebrow-light"
        >
          {brand.officialName} · Capitale de la {brand.country}
        </motion.p>

        <h1 className="mt-6 font-serif text-display font-bold text-white text-shadow-soft" aria-label="Mairie de N'Djamena">
          {words.map((w, i) => (
            <span key={w} className="mr-[0.22em] inline-block overflow-hidden pb-[0.06em] align-bottom last:mr-0" aria-hidden>
              <motion.span
                className={`inline-block ${i === 2 ? "text-leaf-300" : ""}`}
                initial={{ y: "105%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1, delay: 0.35 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              >
                {w}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.1, delay: 0.85, ease }}
          className="mt-8 flex max-w-xl origin-left items-center gap-3"
          aria-hidden
        >
          <span className="h-[2px] flex-1 rounded-full bg-gradient-to-r from-leaf to-leaf/0" />
          <Star className="text-leaf-300" size={18} />
        </motion.div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
          <motion.div
            className="lg:col-span-6"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1, ease }}
          >
            <p className="font-serif text-2xl italic leading-snug text-white md:text-[2rem]">« {brand.slogan} »</p>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/75 md:text-lg">
              Au confluent du Chari et du Logone, la Commune de la Ville de N&apos;Djamena administre la capitale au quotidien :
              état civil, voirie, assainissement, marchés, espaces publics et projets d&apos;aménagement, au service de chaque
              habitant de ses dix arrondissements.
            </p>
          </motion.div>
          <motion.div
            className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:col-span-6 lg:justify-end"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.15, ease }}
          >
            <Link href="/municipalite" className="btn btn-leaf">
              Découvrir la municipalité <ArrowRight className="btn-arrow h-4 w-4" />
            </Link>
            <Link href="/services" className="btn btn-ghost-light">
              Accéder aux services municipaux
            </Link>
          </motion.div>
        </div>
      </motion.div>

      <motion.a
        href="#acces-rapide"
        aria-label="Faire défiler vers le contenu"
        className="absolute bottom-28 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.65rem] font-bold uppercase tracking-[0.3em] text-white/60 md:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
      >
        Défiler
        <motion.span animate={reduce ? {} : { y: [0, 8, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}>
          <ArrowDown className="h-4 w-4" />
        </motion.span>
      </motion.a>

      {credit && <p className="absolute bottom-24 right-5 z-10 hidden text-[0.65rem] text-white/50 md:block">Photo : {credit}</p>}
    </section>
  );
}
