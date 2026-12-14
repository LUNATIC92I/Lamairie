"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard, Newspaper, FileText, HardHat, ConciergeBell, Images, Network, UserRound, Settings, Inbox, Mail, Users, Menu, X, ExternalLink, KeyRound,
} from "lucide-react";
import { cn } from "@/lib/utils";

const icons = { LayoutDashboard, Newspaper, FileText, HardHat, ConciergeBell, Images, Network, UserRound, Settings, Inbox, Mail, Users, KeyRound };
export type AdminLink = { href: string; label: string; icon: keyof typeof icons; badge?: number; group: string };

export function AdminNav({ links, user }: { links: AdminLink[]; user: { name: string; roleLabel: string } }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const groups = [...new Set(links.map((l) => l.group))];

  const nav = (
    <nav aria-label="Administration" className="flex-1 overflow-y-auto px-3 py-6">
      {groups.map((g) => (
        <div key={g} className="mb-6">
          <p className="mb-2 px-3 text-[0.65rem] font-bold uppercase tracking-label text-white/40">{g}</p>
          <ul className="space-y-0.5">
            {links.filter((l) => l.group === g).map((l) => {
              const Icon = icons[l.icon];
              const active = l.href === "/admin" ? pathname === "/admin" : pathname.startsWith(l.href);
              return (
                <li key={l.href}>
                  <Link href={l.href} onClick={() => setOpen(false)} aria-current={active ? "page" : undefined}
                    className={cn("flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition", active ? "bg-white text-royal" : "text-white/75 hover:bg-white/10 hover:text-white")}>
                    <Icon className={cn("h-4 w-4", active ? "text-leaf-600" : "")} />
                    <span className="flex-1">{l.label}</span>
                    {!!l.badge && <span className="rounded-full bg-leaf px-2 py-0.5 text-[0.7rem] font-bold text-royal-950">{l.badge}</span>}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );

  return (
    <>
      <div className="sticky top-0 z-40 flex items-center justify-between bg-royal-950 px-4 py-3 text-white lg:hidden">
        <span className="font-serif text-lg">Administration</span>
        <button onClick={() => setOpen(true)} aria-label="Ouvrir le menu" className="rounded-lg p-2 hover:bg-white/10"><Menu className="h-5 w-5" /></button>
      </div>
      <aside className={cn("fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-royal-950 text-white transition-transform duration-300 lg:translate-x-0", open ? "translate-x-0" : "-translate-x-full")}>
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-5">
          <Link href="/admin" className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/logo-mairie-ndjamena.webp" alt="" width={38} height={38} className="rounded-full bg-white" />
            <span className="leading-tight"><span className="block font-serif text-base">Mairie de N&apos;Djamena</span><span className="text-xs text-leaf-300">Administration du portail</span></span>
          </Link>
          <button onClick={() => setOpen(false)} className="rounded-lg p-1.5 hover:bg-white/10 lg:hidden" aria-label="Fermer le menu"><X className="h-5 w-5" /></button>
        </div>
        {nav}
        <div className="border-t border-white/10 p-4 text-sm">
          <p className="font-semibold">{user.name}</p>
          <p className="text-xs text-white/50">{user.roleLabel}</p>
          <Link href="/" target="_blank" className="mt-3 inline-flex items-center gap-1.5 text-xs text-leaf-300 hover:underline">Voir le site public <ExternalLink className="h-3 w-3" /></Link>
        </div>
      </aside>
      {open && <div className="fixed inset-0 z-40 bg-royal-950/50 lg:hidden" onClick={() => setOpen(false)} aria-hidden />}
    </>
  );
}
