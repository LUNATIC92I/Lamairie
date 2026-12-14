"use client";

import { useActionState } from "react";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import Link from "next/link";
import { subscribeNewsletter, type FormState } from "@/lib/actions/public";

export function NewsletterForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(subscribeNewsletter, { ok: false });

  if (state.ok)
    return (
      <p role="status" className="flex items-center gap-3 rounded-2xl border border-sahel/40 bg-sahel/15 px-5 py-4 text-sm text-white">
        <Check className="h-5 w-5 text-[#7FD1AE]" /> {state.message}
      </p>
    );

  return (
    <form action={action} noValidate className="space-y-3">
      <div className="flex flex-col gap-2 rounded-2xl border border-white/15 bg-white/5 p-2 backdrop-blur sm:flex-row sm:rounded-full">
        <label htmlFor="nl-email" className="sr-only">Adresse électronique</label>
        <input
          id="nl-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="Votre adresse électronique"
          aria-invalid={!!state.errors?.email}
          aria-describedby={state.errors?.email ? "nl-email-err" : undefined}
          className="min-w-0 flex-1 bg-transparent px-4 py-3 text-white placeholder:text-white/45 focus:outline-none"
        />
        <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
        <button type="submit" disabled={pending} className="btn btn-gold">
          {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <>S&apos;inscrire <ArrowRight className="btn-arrow h-4 w-4" /></>}
        </button>
      </div>
      <label className="flex items-start gap-2.5 px-2 text-xs text-white/60">
        <input type="checkbox" name="consent" className="mt-0.5 accent-[#D6A642]" />
        <span>
          J&apos;accepte de recevoir la lettre d&apos;information de la Mairie. Désinscription possible à tout moment —{" "}
          <Link href="/confidentialite" className="underline underline-offset-2">politique de confidentialité</Link>.
        </span>
      </label>
      {(state.errors?.email || state.errors?.consent || state.message) && (
        <p id="nl-email-err" role="alert" className="px-2 text-sm text-[#F2B8A8]">
          {state.errors?.email || state.errors?.consent || state.message}
        </p>
      )}
    </form>
  );
}
