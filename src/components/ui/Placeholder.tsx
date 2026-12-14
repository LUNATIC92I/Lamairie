import { Info } from "lucide-react";
import { cn } from "@/lib/utils";

export function PlaceholderTag({ label = "Contenu provisoire", className }: { label?: string; className?: string }) {
  return (
    <span className={cn("placeholder-tag", className)} title="Information à confirmer par les services de la Mairie">
      <Info className="h-3 w-3" aria-hidden />
      {label}
    </span>
  );
}

export function PlaceholderNotice({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div role="note" className={cn("flex gap-3 rounded-xl border border-dashed border-amber-600/50 bg-amber-100/60 p-4 text-sm leading-relaxed text-amber-700", className)}>
      <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
      <div>{children}</div>
    </div>
  );
}
