"use client";

import { useActionState } from "react";
import { motion } from "framer-motion";
import { Loader2, Search } from "lucide-react";
import { trackRequest, type TrackState } from "@/lib/actions/public";
import { cn } from "@/lib/utils";

const steps = [
  { key: "RECU", label: "Reçue" },
  { key: "EN_COURS", label: "En cours de traitement" },
  { key: "TRAITE", label: "Traitée" },
  { key: "CLOS", label: "Clôturée" },
];

const dateFmt = new Intl.DateTimeFormat("fr-FR", { dateStyle: "long", timeStyle: "short", timeZone: "Africa/Ndjamena" });

export function TrackForm({ defaultRef, typeLabels }: { defaultRef?: string; typeLabels: Record<string, string> }) {
  const [state, action, pending] = useActionState<TrackState, FormData>(trackRequest, { ok: false });
  const r = state.result;
  const idx = r ? steps.findIndex((s) => s.key === r.status) : -1;

  return (
    <div className="grid gap-12 lg:grid-cols-12">
      <form action={action} className="space-y-5 rounded-3xl bg-white p-8 shadow-soft lg:col-span-5">
        <div>
          <label htmlFor="reference" className="field-label">Numéro de référence</label>
          <input id="reference" name="reference" defaultValue={defaultRef} required placeholder="MDN-2026-ABC123" className="field font-mono uppercase tracking-wider" autoComplete="off" />
        </div>
        <div>
          <label htmlFor="track-email" className="field-label">Adresse électronique utilisée</label>
          <input id="track-email" name="email" type="email" required autoComplete="email" className="field" />
        </div>
        {state.message && <p role="alert" className="field-error">{state.message}</p>}
        <button disabled={pending} className="btn btn-royal w-full">{pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />} Consulter le statut</button>
        <p className="text-xs text-stone-500">Pour protéger vos données, le numéro de référence et l&apos;adresse électronique sont tous deux requis.</p>
      </form>

      <div className="lg:col-span-7" aria-live="polite">
        {r ? (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl border border-royal/10 bg-white p-8">
            <p className="font-mono text-sm font-bold text-leaf-700">{r.reference}</p>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-royal">{r.subject}</h2>
            <p className="mt-1 text-sm text-stone-500">{typeLabels[r.type]} · déposée le {dateFmt.format(new Date(r.createdAt))}</p>
            <ol className="mt-10 grid grid-cols-4 gap-2" aria-label="Étapes du traitement">
              {steps.map((s, i) => (
                <li key={s.key} className="text-center">
                  <motion.span initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.15 * i, duration: 0.5 }} className={cn("block h-1.5 origin-left rounded-full", i <= idx ? "bg-leaf" : "bg-stone")} />
                  <span className={cn("mt-3 block text-xs font-semibold", i <= idx ? "text-royal" : "text-stone-500")} aria-current={i === idx ? "step" : undefined}>{s.label}</span>
                </li>
              ))}
            </ol>
            <div className="mt-10 rounded-2xl bg-mist p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-stone-500">Réponse des services</p>
              <p className="mt-2 whitespace-pre-line text-stone-700">{r.publicResponse || "Votre demande est enregistrée. La réponse des services s'affichera ici dès qu'elle sera disponible."}</p>
              <p className="mt-4 text-xs text-stone-500">Dernière mise à jour : {dateFmt.format(new Date(r.updatedAt))}</p>
            </div>
          </motion.div>
        ) : (
          <div className="flex h-full min-h-[280px] flex-col items-center justify-center rounded-3xl border border-dashed border-royal/20 p-10 text-center">
            <Search className="h-10 w-10 text-royal/30" />
            <p className="mt-4 max-w-sm text-stone-700">Saisissez votre numéro de référence pour afficher l&apos;état d&apos;avancement de votre demande.</p>
          </div>
        )}
      </div>
    </div>
  );
}
