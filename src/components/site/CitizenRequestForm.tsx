"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, Droplets, HelpCircle, Lightbulb, Loader2, Mail, MessageSquareWarning, Route, Send, TriangleAlert } from "lucide-react";
import { submitCitizenRequest, type FormState } from "@/lib/actions/public";
import { districts } from "@/config/site";
import { cn } from "@/lib/utils";

const types = [
  { value: "SIGNALEMENT", label: "Problème urbain", hint: "Éclairage, mobilier, espace public", Icon: TriangleAlert },
  { value: "VOIRIE", label: "Voirie dégradée", hint: "Nid-de-poule, chaussée, trottoir", Icon: Route },
  { value: "ASSAINISSEMENT", label: "Assainissement", hint: "Caniveau bouché, déchets, eaux stagnantes", Icon: Droplets },
  { value: "RECLAMATION", label: "Réclamation", hint: "Contester, signaler un dysfonctionnement", Icon: MessageSquareWarning },
  { value: "SUGGESTION", label: "Suggestion", hint: "Une idée pour votre quartier", Icon: Lightbulb },
  { value: "INFORMATION", label: "Demande d'information", hint: "Une question sur une démarche", Icon: HelpCircle },
  { value: "CONTACT", label: "Écrire à un service", hint: "Message à un service municipal", Icon: Mail },
] as const;

function Field({ id, label, error, required, children, hint }: { id: string; label: string; error?: string; required?: boolean; children: React.ReactNode; hint?: string }) {
  return (
    <div>
      <label htmlFor={id} className="field-label">{label}{required && <span className="text-[#A64B3C]" aria-hidden> *</span>}</label>
      {children}
      {hint && !error && <p className="mt-1.5 text-xs text-stone-500">{hint}</p>}
      {error && <p id={`${id}-error`} className="field-error" role="alert">{error}</p>}
    </div>
  );
}

export function CitizenRequestForm({ defaultType, defaultService }: { defaultType?: string; defaultService?: string }) {
  const [state, action, pending] = useActionState<FormState, FormData>(submitCitizenRequest, { ok: false });
  const [type, setType] = useState<string>(types.some((t) => t.value === defaultType) ? defaultType! : "SIGNALEMENT");
  const [copied, setCopied] = useState(false);
  const e = state.errors || {};
  const located = ["SIGNALEMENT", "VOIRIE", "ASSAINISSEMENT"].includes(type);

  if (state.ok && state.reference) {
    return (
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl bg-white p-8 text-center shadow-lift md:p-14" role="status">
        <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.1 }} className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-leaf text-white">
          <Check className="h-8 w-8" />
        </motion.span>
        <h2 className="mt-6 font-serif text-3xl font-semibold text-royal">Demande transmise</h2>
        <p className="mx-auto mt-3 max-w-md text-stone-700">{state.message} Conservez votre numéro de référence : il vous permettra de suivre le traitement.</p>
        <div className="mx-auto mt-8 flex max-w-sm items-center justify-between gap-3 rounded-2xl border-2 border-dashed border-leaf bg-leaf-100/50 px-6 py-4">
          <span className="font-mono text-xl font-bold tracking-wider text-royal">{state.reference}</span>
          <button type="button" onClick={() => { navigator.clipboard?.writeText(state.reference!); setCopied(true); }} className="rounded-full p-2 text-royal hover:bg-white" aria-label="Copier la référence">
            {copied ? <Check className="h-5 w-5 text-leaf" /> : <Copy className="h-5 w-5" />}
          </button>
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href={`/participation/suivi?ref=${state.reference}`} className="btn btn-royal">Suivre ma demande</Link>
          <a href="/participation" className="btn btn-outline">Nouvelle demande</a>
        </div>
      </motion.div>
    );
  }

  return (
    <form action={action} noValidate className="space-y-10">
      <fieldset>
        <legend className="font-serif text-2xl font-semibold text-royal">1. Quel est l&apos;objet de votre demande ?</legend>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {types.map(({ value, label, hint, Icon }) => (
            <label key={value} className={cn("group relative flex cursor-pointer gap-4 rounded-2xl border bg-white p-4 transition", type === value ? "border-royal ring-4 ring-royal/10" : "border-royal/10 hover:border-royal/40")}>
              <input type="radio" name="type" value={value} checked={type === value} onChange={() => setType(value)} className="sr-only" />
              <span className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition", type === value ? "bg-royal text-leaf-300" : "bg-mist text-royal")}>
                <Icon className="h-5 w-5" />
              </span>
              <span>
                <span className="block font-semibold text-royal">{label}</span>
                <span className="block text-xs text-stone-500">{hint}</span>
              </span>
              {type === value && <Check className="absolute right-3 top-3 h-4 w-4 text-leaf" />}
            </label>
          ))}
        </div>
        {e.type && <p className="field-error">{e.type}</p>}
      </fieldset>

      <fieldset className="space-y-5">
        <legend className="font-serif text-2xl font-semibold text-royal">2. Décrivez la situation</legend>
        <Field id="subject" label="Objet" required error={e.subject}>
          <input id="subject" name="subject" required maxLength={160} className="field" aria-invalid={!!e.subject} aria-describedby={e.subject ? "subject-error" : undefined}
            placeholder={located ? "Ex. : Caniveau obstrué devant l'école du quartier" : "Ex. : Renseignement sur un acte de mariage"} />
        </Field>
        {defaultService && <input type="hidden" name="targetService" value={defaultService} />}
        {defaultService && <p className="rounded-xl bg-white px-4 py-3 text-sm text-stone-700">Destinataire : <strong className="text-royal">{defaultService}</strong></p>}
        <Field id="message" label="Message" required error={e.message} hint="Soyez aussi précis que possible : nature du problème, depuis quand, risques éventuels.">
          <textarea id="message" name="message" required rows={6} maxLength={5000} className="field resize-y" aria-invalid={!!e.message} aria-describedby={e.message ? "message-error" : undefined} />
        </Field>
        <AnimatePresence initial={false}>
          {located && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="grid gap-5 overflow-hidden md:grid-cols-2">
              <Field id="district" label="Arrondissement" error={e.district}>
                <select id="district" name="district" className="field" defaultValue="">
                  <option value="">— Sélectionner —</option>
                  {districts.map((d) => <option key={d}>{d}</option>)}
                </select>
              </Field>
              <Field id="address" label="Lieu précis" error={e.address} hint="Rue, quartier, point de repère">
                <input id="address" name="address" maxLength={240} className="field" />
              </Field>
            </motion.div>
          )}
        </AnimatePresence>
      </fieldset>

      <fieldset className="space-y-5">
        <legend className="font-serif text-2xl font-semibold text-royal">3. Vos coordonnées</legend>
        <div className="grid gap-5 md:grid-cols-2">
          <Field id="fullName" label="Nom et prénom" required error={e.fullName}>
            <input id="fullName" name="fullName" required autoComplete="name" maxLength={120} className="field" aria-invalid={!!e.fullName} />
          </Field>
          <Field id="email" label="Adresse électronique" required error={e.email} hint="Nécessaire pour suivre votre demande">
            <input id="email" name="email" type="email" required autoComplete="email" maxLength={160} className="field" aria-invalid={!!e.email} />
          </Field>
          <Field id="phone" label="Téléphone" error={e.phone}>
            <input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={30} className="field" placeholder="+235 …" />
          </Field>
        </div>
        <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
        <label className="flex items-start gap-3 text-sm text-stone-700">
          <input type="checkbox" name="consent" className="mt-1 h-4 w-4 accent-[#124091]" />
          <span>
            J&apos;accepte que mes données soient traitées par les services de la Mairie de N&apos;Djamena dans le seul but de
            répondre à ma demande. <Link href="/confidentialite" className="underline underline-offset-2">En savoir plus</Link>
          </span>
        </label>
        {e.consent && <p className="field-error">{e.consent}</p>}
      </fieldset>

      {state.message && !state.ok && <p role="alert" className="rounded-xl border border-[#A64B3C]/30 bg-[#A64B3C]/5 px-4 py-3 text-sm text-[#A64B3C]">{state.message}</p>}

      <button type="submit" disabled={pending} className="btn btn-royal w-full !py-4 text-base sm:w-auto">
        {pending ? <><Loader2 className="h-5 w-5 animate-spin" /> Envoi en cours…</> : <><Send className="h-5 w-5" /> Envoyer ma demande</>}
      </button>
    </form>
  );
}
