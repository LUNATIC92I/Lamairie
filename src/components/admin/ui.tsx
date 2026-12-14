import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";

export function AdminHeader({ title, description, back, actions }: { title: string; description?: string; back?: string; actions?: React.ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        {back && <Link href={back} className="mb-3 inline-flex items-center gap-1.5 text-sm text-stone-500 hover:text-navy"><ArrowLeft className="h-4 w-4" /> Retour</Link>}
        <h1 className="font-serif text-3xl font-semibold text-navy">{title}</h1>
        {description && <p className="mt-1 text-stone-700">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

export function Flash({ show, children }: { show: boolean; children: React.ReactNode }) {
  if (!show) return null;
  return <p role="status" className="mb-6 flex items-center gap-2 rounded-xl border border-sahel/30 bg-sahel-100 px-4 py-3 text-sm font-medium text-sahel-700"><CheckCircle2 className="h-4 w-4" /> {children}</p>;
}

export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-navy/10 bg-white p-6 ${className}`}>{children}</div>;
}

export function StatusPill({ tone, children }: { tone: "green" | "gold" | "gray" | "navy" | "red"; children: React.ReactNode }) {
  const t = { green: "bg-sahel-100 text-sahel-700", gold: "bg-gold-100 text-gold-700", gray: "bg-stone text-stone-700", navy: "bg-navy-100 text-navy", red: "bg-[#F6E1DC] text-[#8A3A2C]" }[tone];
  return <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${t}`}>{children}</span>;
}

export const tone = (s: string) => (s === "RECU" ? "gold" : s === "EN_COURS" ? "navy" : s === "TRAITE" ? "green" : "gray") as "gold" | "navy" | "green" | "gray";
