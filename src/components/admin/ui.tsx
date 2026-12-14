import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";

export function AdminHeader({ title, description, back, actions }: { title: string; description?: string; back?: string; actions?: React.ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        {back && <Link href={back} className="mb-3 inline-flex items-center gap-1.5 text-sm text-stone-500 hover:text-royal"><ArrowLeft className="h-4 w-4" /> Retour</Link>}
        <h1 className="font-serif text-3xl font-semibold text-royal">{title}</h1>
        {description && <p className="mt-1 text-stone-700">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

export function Flash({ show, children }: { show: boolean; children: React.ReactNode }) {
  if (!show) return null;
  return <p role="status" className="mb-6 flex items-center gap-2 rounded-xl border border-leaf/30 bg-leaf-100 px-4 py-3 text-sm font-medium text-leaf-700"><CheckCircle2 className="h-4 w-4" /> {children}</p>;
}

export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-royal/10 bg-white p-6 ${className}`}>{children}</div>;
}

export function StatusPill({ tone, children }: { tone: "green" | "leaf" | "amber" | "gray" | "royal" | "red"; children: React.ReactNode }) {
  const t = { green: "bg-leaf-100 text-leaf-700", leaf: "bg-leaf-100 text-leaf-700", amber: "bg-amber-100 text-amber-700", gray: "bg-stone text-stone-700", royal: "bg-royal-100 text-royal", red: "bg-[#F6E1DC] text-[#8A3A2C]" }[tone];
  return <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${t}`}>{children}</span>;
}

export const tone = (s: string) => (s === "RECU" ? "amber" : s === "EN_COURS" ? "royal" : s === "TRAITE" ? "green" : "gray") as "amber" | "royal" | "green" | "gray";
