"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { ChevronDown, Mail, Phone, X, Users } from "lucide-react";
import { cn } from "@/lib/utils";

export type OrgNode = {
  id: string;
  name: string;
  type: string;
  typeLabel: string;
  headName: string | null;
  headTitle: string | null;
  description: string | null;
  missions: string | null;
  phone: string | null;
  email: string | null;
  parentId: string | null;
};

const ease = [0.2, 0.7, 0.2, 1] as const;

function NodeCard({ node, count, open, onToggle, onSelect, selected, tone = "light" }: {
  node: OrgNode; count: number; open?: boolean; onToggle?: () => void; onSelect: () => void; selected: boolean; tone?: "dark" | "light" | "leaf";
}) {
  return (
    <motion.div
      layout
      className={cn(
        "group relative w-full rounded-2xl border p-5 text-left transition-shadow duration-300 hover:shadow-lift",
        tone === "dark" && "border-royal bg-royal text-white",
        tone === "leaf" && "border-leaf bg-leaf-100",
        tone === "light" && "border-royal/15 bg-white",
        selected && "ring-4 ring-leaf/40",
      )}
    >
      <button type="button" onClick={onSelect} className="block w-full text-left" aria-label={`Afficher le détail : ${node.name}`}>
        <span className={cn("text-[0.65rem] font-bold uppercase tracking-label", tone === "dark" ? "text-leaf-300" : "text-leaf-700")}>{node.typeLabel}</span>
        <span className={cn("mt-1.5 block font-bold leading-snug", tone === "dark" ? "text-white" : "text-royal")}>{node.name}</span>
        <span className={cn("mt-1 block text-sm", tone === "dark" ? "text-white/60" : "text-stone-500")}>
          {node.headName ? `${node.headTitle ? node.headTitle + " : " : ""}${node.headName}` : "Responsable à préciser"}
        </span>
      </button>
      {count > 0 && onToggle && (
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          className={cn("mt-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition", tone === "dark" ? "bg-white/10 text-white hover:bg-white/20" : "bg-mist text-royal hover:bg-stone")}
        >
          <Users className="h-3.5 w-3.5" /> {count} entité{count > 1 ? "s" : ""}
          <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", open && "rotate-180")} />
        </button>
      )}
    </motion.div>
  );
}

export function OrgChart({ nodes }: { nodes: OrgNode[] }) {
  const children = useMemo(() => {
    const m = new Map<string | null, OrgNode[]>();
    nodes.forEach((n) => m.set(n.parentId, [...(m.get(n.parentId) || []), n]));
    return m;
  }, [nodes]);
  const roots = children.get(null) || [];
  const [openId, setOpenId] = useState<string | null>(null);
  const [selected, setSelected] = useState<OrgNode | null>(null);

  const root = roots.find((r) => r.type === "EXECUTIF") || roots[0];
  const sideRoots = roots.filter((r) => r !== root);
  const level1 = root ? children.get(root.id) || [] : [];

  if (!root) return <p>L&apos;organigramme sera publié prochainement.</p>;

  return (
    <div className="relative">
      {/* Sommet */}
      <div className="mx-auto grid max-w-4xl gap-4 md:grid-cols-3 md:items-center">
        <div className="hidden md:block">
          {sideRoots.map((s) => (
            <NodeCard key={s.id} node={s} count={0} onSelect={() => setSelected(s)} selected={selected?.id === s.id} tone="leaf" />
          ))}
        </div>
        <NodeCard node={root} count={0} onSelect={() => setSelected(root)} selected={selected?.id === root.id} tone="dark" />
        <div className="md:hidden">
          {sideRoots.map((s) => (
            <NodeCard key={s.id} node={s} count={0} onSelect={() => setSelected(s)} selected={selected?.id === s.id} tone="leaf" />
          ))}
        </div>
      </div>

      <div className="mx-auto hidden h-10 w-px bg-royal/25 md:block" aria-hidden />

      {/* Niveau 1 */}
      <div className="relative">
        <div className="absolute left-[8%] right-[8%] top-0 hidden h-px bg-royal/25 md:block" aria-hidden />
        <ul className="grid gap-4 pt-0 sm:grid-cols-2 md:pt-8 lg:grid-cols-4">
          {level1.map((n, i) => {
            const kids = children.get(n.id) || [];
            return (
              <motion.li key={n.id} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05, duration: 0.5, ease }} className="relative">
                <span className="absolute -top-8 left-1/2 hidden h-8 w-px bg-royal/25 md:block" aria-hidden />
                <NodeCard
                  node={n}
                  count={kids.length}
                  open={openId === n.id}
                  onToggle={() => setOpenId((o) => (o === n.id ? null : n.id))}
                  onSelect={() => setSelected(n)}
                  selected={selected?.id === n.id}
                />
                <AnimatePresence initial={false}>
                  {openId === n.id && kids.length > 0 && (
                    <motion.ul
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease }}
                      className="ml-5 overflow-hidden border-l border-dashed border-royal/25 pl-4"
                    >
                      {kids.map((k) => (
                        <li key={k.id} className="relative pt-3">
                          <span className="absolute -left-4 top-9 h-px w-4 bg-royal/25" aria-hidden />
                          <button
                            type="button"
                            onClick={() => setSelected(k)}
                            className={cn("w-full rounded-xl border bg-white px-4 py-3 text-left text-sm transition hover:border-royal", selected?.id === k.id ? "border-leaf ring-2 ring-leaf/30" : "border-royal/10")}
                          >
                            <span className="block font-semibold text-royal">{k.name}</span>
                            <span className="text-xs text-stone-500">{k.typeLabel}</span>
                          </button>
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </motion.li>
            );
          })}
        </ul>
      </div>

      {/* Panneau de détail */}
      <AnimatePresence>
        {selected && (
          <>
            <motion.div className="fixed inset-0 z-[80] bg-royal-950/40 backdrop-blur-[2px]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelected(null)} />
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label={selected.name}
              className="fixed inset-y-0 right-0 z-[90] w-full max-w-md overflow-y-auto bg-white p-8 shadow-2xl"
              initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
            >
              <button onClick={() => setSelected(null)} className="absolute right-5 top-5 rounded-full p-2 hover:bg-mist" aria-label="Fermer" autoFocus>
                <X className="h-5 w-5" />
              </button>
              <p className="eyebrow">{selected.typeLabel}</p>
              <h3 className="mt-4 font-serif text-3xl font-semibold text-royal">{selected.name}</h3>
              <div className="mt-6 rounded-xl bg-mist p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-stone-500">{selected.headTitle || "Responsable"}</p>
                <p className="mt-1 font-semibold text-royal">{selected.headName || "À préciser par l'administration"}</p>
              </div>
              {selected.description && <p className="mt-6 leading-relaxed text-stone-700">{selected.description}</p>}
              {selected.missions && (
                <>
                  <h4 className="mt-8 text-sm font-bold uppercase tracking-wider text-royal">Missions</h4>
                  <ul className="mt-3 space-y-2">
                    {selected.missions.split("\n").filter(Boolean).map((m) => (
                      <li key={m} className="flex gap-3 text-[0.95rem] text-stone-700"><span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-leaf" />{m}</li>
                    ))}
                  </ul>
                </>
              )}
              {(selected.phone || selected.email) && (
                <div className="mt-8 space-y-2 border-t border-royal/10 pt-6 text-sm">
                  {selected.phone && <p className="flex items-center gap-2"><Phone className="h-4 w-4 text-leaf-600" /> {selected.phone}</p>}
                  {selected.email && <p className="flex items-center gap-2"><Mail className="h-4 w-4 text-leaf-600" /> <a href={`mailto:${selected.email}`} className="underline">{selected.email}</a></p>}
                </div>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
