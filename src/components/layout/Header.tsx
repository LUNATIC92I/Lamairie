"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, Search, X, Megaphone, ArrowUpRight } from "lucide-react";
import { brand, mainNav, type NavItem } from "@/config/site";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/lib/utils";

const ease = [0.2, 0.7, 0.2, 1] as const;

function isActive(pathname: string, href: string) {
  const base = href.split(/[?#]/)[0];
  return base === "/" ? pathname === "/" : pathname.startsWith(base);
}

function DesktopItem({ item, pathname, solid }: { item: NavItem; pathname: string; solid: boolean }) {
  const [open, setOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const active = isActive(pathname, item.href);
  const base = cn(
    "relative flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-2 text-[0.84rem] 2xl:px-3 2xl:text-[0.86rem] font-semibold transition-colors",
    solid ? "text-royal hover:bg-royal/5" : "text-white/90 hover:bg-white/10 hover:text-white",
  );
  const indicator = active && (
    <motion.span layoutId="nav-active" className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-leaf" transition={{ type: "spring", stiffness: 400, damping: 34 }} />
  );

  if (!item.children) {
    return (
      <li>
        <Link href={item.href} className={base} aria-current={active ? "page" : undefined}>
          {item.label}
          {indicator}
        </Link>
      </li>
    );
  }

  const show = () => { clearTimeout(timer.current); setOpen(true); };
  const hide = () => { timer.current = setTimeout(() => setOpen(false), 120); };

  return (
    <li className="relative" onMouseEnter={show} onMouseLeave={hide} onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      <div className="flex items-center">
        <Link href={item.href} className={cn(base, "pr-1")} aria-current={active ? "page" : undefined}>
          {item.label}
          {indicator}
        </Link>
        <button
          type="button"
          aria-expanded={open}
          aria-label={`Ouvrir le sous-menu ${item.label}`}
          onClick={() => setOpen((o) => !o)}
          className={cn("rounded-full p-1", solid ? "text-royal/60" : "text-white/60")}
        >
          <ChevronDown className={cn("h-3.5 w-3.5 transition-transform duration-300", open && "rotate-180")} />
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.22, ease }}
            className="absolute left-1/2 top-full z-50 w-[300px] -translate-x-1/2 pt-3"
            onFocus={show}
            onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && hide()}
          >
            <ul className="overflow-hidden rounded-2xl border border-stone-300/60 bg-white p-2 shadow-lift">
              {item.children.map((c, i) => (
                <motion.li key={c.href} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.03 * i, duration: 0.25 }}>
                  <Link
                    href={c.href}
                    onClick={() => setOpen(false)}
                    className="group flex items-start justify-between gap-3 rounded-xl px-4 py-3 transition-colors hover:bg-mist"
                  >
                    <span>
                      <span className="block text-sm font-semibold text-royal">{c.label}</span>
                      {c.description && <span className="mt-0.5 block text-xs text-stone-500">{c.description}</span>}
                    </span>
                    <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-leaf-600 opacity-0 transition group-hover:opacity-100" />
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

function MobileMenu({ open, onClose, pathname }: { open: boolean; onClose: () => void; pathname: string }) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    panelRef.current?.querySelector<HTMLElement>("a,button")?.focus();
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-[80] bg-royal-950/60 backdrop-blur-sm"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
            aria-hidden
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Menu principal"
            className="fixed inset-y-0 right-0 z-[90] flex w-full max-w-[420px] flex-col bg-royal-950 text-white shadow-2xl"
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
            transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div className="flex items-center gap-3">
                <Image src={brand.logo} alt="" width={40} height={40} className="rounded-full bg-white" />
                <span className="font-serif text-lg font-semibold">Mairie de N&apos;Djamena</span>
              </div>
              <button onClick={onClose} className="rounded-full p-2.5 transition hover:bg-white/10" aria-label="Fermer le menu">
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto px-3 py-4" aria-label="Navigation mobile">
              <ul>
                {mainNav.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.12 + i * 0.04, duration: 0.4, ease }}
                    className="border-b border-white/5"
                  >
                    <div className="flex items-center">
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className={cn("flex-1 px-3 py-4 font-serif text-[1.35rem]", isActive(pathname, item.href) ? "text-leaf-300" : "text-white")}
                      >
                        {item.label}
                      </Link>
                      {item.children && (
                        <button
                          onClick={() => setExpanded((e) => (e === item.href ? null : item.href))}
                          aria-expanded={expanded === item.href}
                          aria-label={`Afficher les sous-rubriques ${item.label}`}
                          className="rounded-full p-3 text-white/60 transition hover:bg-white/10"
                        >
                          <ChevronDown className={cn("h-5 w-5 transition-transform", expanded === item.href && "rotate-180")} />
                        </button>
                      )}
                    </div>
                    <AnimatePresence initial={false}>
                      {item.children && expanded === item.href && (
                        <motion.ul
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease }}
                          className="overflow-hidden pb-3 pl-3"
                        >
                          {item.children.map((c) => (
                            <li key={c.href}>
                              <Link href={c.href} onClick={onClose} className="block rounded-lg px-3 py-2.5 text-sm text-white/70 transition hover:bg-white/5 hover:text-white">
                                {c.label}
                              </Link>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <div className="grid gap-2 border-t border-white/10 p-5">
              <Link href="/participation" onClick={onClose} className="btn btn-leaf w-full">
                <Megaphone className="h-4 w-4" /> Signaler un problème
              </Link>
              <Link href="/participation/suivi" onClick={onClose} className="btn btn-ghost-light w-full">
                Suivre une demande
              </Link>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const overHero = pathname === "/" || !pathname.startsWith("/admin");
  const solid = scrolled || !overHero;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMobileOpen(false), [pathname]);

  return (
    <>
      <a href="#contenu" className="sr-only z-[100] rounded bg-leaf px-4 py-2 font-semibold text-royal focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Aller au contenu principal
      </a>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[60] bg-transparent",
        )}
      >
        <div
          className={cn(
            "hidden overflow-hidden border-b text-[0.72rem] transition-all duration-500 lg:block",
            solid ? "max-h-0 border-transparent opacity-0" : "max-h-10 border-white/10 opacity-100",
          )}
        >
          <div className="container flex h-9 items-center justify-between text-white/70">
            <p className="flex items-center gap-2 font-medium tracking-wide">
              <span className="inline-block h-2.5 w-4 overflow-hidden rounded-[1px]" aria-hidden>
                <span className="flex h-full"><span className="w-1/3 bg-[#002664]" /><span className="w-1/3 bg-[#FECB00]" /><span className="w-1/3 bg-[#C60C30]" /></span>
              </span>
              {brand.country} · {brand.motto}
            </p>
            <ul className="flex items-center gap-5">
              <li><Link href="/participation/suivi" className="transition hover:text-white">Suivre une demande</Link></li>
              <li><Link href="/publications" className="transition hover:text-white">Documents officiels</Link></li>
              <li lang="ar" dir="rtl" className="font-medium text-white/80">{brand.arabicName}</li>
            </ul>
          </div>
        </div>
        {/* Au défilement, la barre devient une capsule flottante (verre dépoli) */}
        <div className={cn("container transition-[padding] duration-500", solid && "pt-3")}>
        <div
          className={cn(
            "flex items-center justify-between gap-4 rounded-full border transition-all duration-500",
            solid
              ? "h-[68px] border-royal/10 bg-white/85 pl-3 pr-2 shadow-[0_18px_40px_-22px_rgba(18,64,145,.55)] backdrop-blur-xl"
              : "h-[var(--header-h)] border-transparent bg-transparent",
          )}
        >
          <Logo light={!solid} size={solid ? 46 : 52} />
          <nav aria-label="Navigation principale" className="hidden xl:block">
            <ul className="flex items-center gap-0.5">
              {mainNav.map((item) => <DesktopItem key={item.href} item={item} pathname={pathname} solid={solid} />)}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <Link
              href="/services"
              aria-label="Rechercher un service"
              className={cn("hidden rounded-full p-2.5 transition sm:inline-flex", solid ? "text-royal hover:bg-royal/5" : "text-white hover:bg-white/10")}
            >
              <Search className="h-[18px] w-[18px]" />
            </Link>
            <Link href="/participation" className="btn btn-leaf hidden !px-5 !py-2.5 md:inline-flex">
              <Megaphone className="h-4 w-4" /> Signaler
            </Link>
            <button
              onClick={() => setMobileOpen(true)}
              className={cn("rounded-full p-2.5 transition xl:hidden", solid ? "text-royal hover:bg-royal/5" : "text-white hover:bg-white/10")}
              aria-label="Ouvrir le menu"
              aria-expanded={mobileOpen}
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
        </div>
      </header>
      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} pathname={pathname} />
    </>
  );
}
