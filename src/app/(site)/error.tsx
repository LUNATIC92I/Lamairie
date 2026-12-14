"use client";
import Link from "next/link";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 pt-[var(--header-h)] text-center">
      <p className="eyebrow">Incident technique</p>
      <h1 className="mt-4 font-serif text-3xl font-semibold text-royal">Une erreur est survenue.</h1>
      <p className="mt-3 max-w-md text-stone-700">Le service est momentanément indisponible. Veuillez réessayer dans quelques instants.</p>
      <div className="mt-8 flex gap-3">
        <button onClick={reset} className="btn btn-royal">Réessayer</button>
        <Link href="/" className="btn btn-outline">Accueil</Link>
      </div>
    </div>
  );
}
