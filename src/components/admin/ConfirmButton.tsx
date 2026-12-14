"use client";
import { Trash2 } from "lucide-react";
import { useFormStatus } from "react-dom";

function Inner({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <button disabled={pending} className="inline-flex items-center gap-2 rounded-lg border border-[#A64B3C]/30 px-3 py-2 text-sm font-semibold text-[#A64B3C] transition hover:bg-[#A64B3C] hover:text-white disabled:opacity-50">
      <Trash2 className="h-4 w-4" /> {pending ? "Suppression…" : label}
    </button>
  );
}

/** Formulaire de suppression avec confirmation explicite. */
export function DeleteForm({ action, label = "Supprimer", confirm = "Confirmer la suppression définitive ?" }: { action: () => Promise<void>; label?: string; confirm?: string }) {
  return (
    <form action={action} onSubmit={(e) => { if (!window.confirm(confirm)) e.preventDefault(); }}>
      <Inner label={label} />
    </form>
  );
}
