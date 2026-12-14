"use client";

import { useActionState } from "react";
import { Loader2, Save } from "lucide-react";
import type { AdminState } from "@/lib/actions/admin";
import { cn } from "@/lib/utils";

/** Formulaire générique : les champs sont fournis en enfants (rendu serveur), l'état est géré ici. */
export function ActionForm({ action, children, submitLabel = "Enregistrer", className }: {
  action: (s: AdminState, fd: FormData) => Promise<AdminState>;
  children: React.ReactNode;
  submitLabel?: string;
  className?: string;
}) {
  const [state, formAction, pending] = useActionState(action, { ok: false });
  const errs = Object.entries(state.errors || {});
  return (
    <form action={formAction} className={cn("rounded-2xl border border-royal/10 bg-white p-6 md:p-8", className)}>
      {children}
      {errs.length > 0 && (
        <ul role="alert" className="mt-6 space-y-1 rounded-xl bg-[#A64B3C]/10 p-4 text-sm text-[#8A3A2C]">
          {errs.map(([k, v]) => <li key={k}>{v}</li>)}
        </ul>
      )}
      <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-royal/10 pt-6">
        <button disabled={pending} className="btn btn-royal">{pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />} {submitLabel}</button>
        {state.message && <p role="status" className={cn("text-sm font-medium", state.ok ? "text-leaf" : "text-[#A64B3C]")}>{state.message}</p>}
      </div>
    </form>
  );
}

export function F({ label, name, defaultValue, type = "text", help, textarea, rows = 3, half, required }: {
  label: string; name: string; defaultValue?: string | number; type?: string; help?: string; textarea?: boolean; rows?: number; half?: boolean; required?: boolean;
}) {
  return (
    <div className={half ? "" : "md:col-span-2"}>
      <label htmlFor={`x-${name}`} className="field-label">{label}{required && <span className="text-[#A64B3C]"> *</span>}</label>
      {textarea ? (
        <textarea id={`x-${name}`} name={name} defaultValue={defaultValue} rows={rows} className="field" />
      ) : (
        <input id={`x-${name}`} name={name} type={type} defaultValue={defaultValue} className="field" />
      )}
      {help && <p className="mt-1.5 text-xs text-stone-500">{help}</p>}
    </div>
  );
}
