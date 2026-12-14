"use client";

import Link from "next/link";
import { useActionState } from "react";
import { Check, Loader2, Send } from "lucide-react";
import { submitCitizenRequest, type FormState } from "@/lib/actions/public";

export function ContactForm({ services }: { services: string[] }) {
  const [state, action, pending] = useActionState<FormState, FormData>(submitCitizenRequest, { ok: false });
  const e = state.errors || {};
  if (state.ok)
    return (
      <div role="status" className="rounded-3xl bg-white p-10 text-center shadow-soft">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-leaf text-white"><Check className="h-7 w-7" /></span>
        <p className="mt-5 font-serif text-2xl text-royal">Message envoyé</p>
        <p className="mt-2 text-stone-700">Référence : <strong className="font-mono">{state.reference}</strong></p>
        <Link href={`/participation/suivi?ref=${state.reference}`} className="btn btn-outline mt-6">Suivre ma demande</Link>
      </div>
    );
  return (
    <form action={action} noValidate className="grid gap-5 rounded-3xl bg-white p-6 shadow-soft md:grid-cols-2 md:p-10">
      <input type="hidden" name="type" value="CONTACT" />
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <div>
        <label htmlFor="c-name" className="field-label">Nom et prénom *</label>
        <input id="c-name" name="fullName" required autoComplete="name" className="field" aria-invalid={!!e.fullName} />
        {e.fullName && <p className="field-error">{e.fullName}</p>}
      </div>
      <div>
        <label htmlFor="c-email" className="field-label">Adresse électronique *</label>
        <input id="c-email" name="email" type="email" required autoComplete="email" className="field" aria-invalid={!!e.email} />
        {e.email && <p className="field-error">{e.email}</p>}
      </div>
      <div>
        <label htmlFor="c-phone" className="field-label">Téléphone</label>
        <input id="c-phone" name="phone" type="tel" autoComplete="tel" className="field" />
        {e.phone && <p className="field-error">{e.phone}</p>}
      </div>
      <div>
        <label htmlFor="c-service" className="field-label">Service destinataire</label>
        <select id="c-service" name="targetService" className="field" defaultValue="">
          <option value="">Accueil général de la Mairie</option>
          {services.map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>
      <div className="md:col-span-2">
        <label htmlFor="c-subject" className="field-label">Objet *</label>
        <input id="c-subject" name="subject" required maxLength={160} className="field" aria-invalid={!!e.subject} />
        {e.subject && <p className="field-error">{e.subject}</p>}
      </div>
      <div className="md:col-span-2">
        <label htmlFor="c-message" className="field-label">Message *</label>
        <textarea id="c-message" name="message" rows={6} required className="field" aria-invalid={!!e.message} />
        {e.message && <p className="field-error">{e.message}</p>}
      </div>
      <label className="flex items-start gap-3 text-sm text-stone-700 md:col-span-2">
        <input type="checkbox" name="consent" className="mt-1 h-4 w-4 accent-[#124091]" />
        <span>J&apos;accepte que mes données soient utilisées pour traiter mon message (<Link href="/confidentialite" className="underline">confidentialité</Link>).</span>
      </label>
      {(e.consent || (state.message && !state.ok)) && <p className="field-error md:col-span-2" role="alert">{e.consent || state.message}</p>}
      <div className="md:col-span-2">
        <button disabled={pending} className="btn btn-royal">{pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />} Envoyer le message</button>
      </div>
    </form>
  );
}
