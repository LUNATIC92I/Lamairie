"use client";
import { Printer } from "lucide-react";

export function PrintButton({ label = "Imprimer la fiche" }: { label?: string }) {
  return (
    <button type="button" onClick={() => window.print()} className="btn btn-outline">
      <Printer className="h-4 w-4" /> {label}
    </button>
  );
}
