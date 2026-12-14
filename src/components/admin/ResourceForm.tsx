"use client";

import { useActionState, useState } from "react";
import { Loader2, Save, Upload, FileText, Eye, PenLine } from "lucide-react";
import type { Field } from "@/lib/admin/resources";
import type { AdminState } from "@/lib/actions/admin";
import { Markdown } from "@/lib/markdown";
import { cn } from "@/lib/utils";

type Values = Record<string, string | boolean | number | null>;

function FileField({ f, value, error }: { f: Field; value: string; error?: string }) {
  const [preview, setPreview] = useState<string | null>(value || null);
  const [url, setUrl] = useState(value);
  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        {f.type === "image" ? (
          <div className="flex h-28 w-40 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-dashed border-royal/20 bg-mist">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {preview ? <img src={preview} alt="" className="h-full w-full object-cover" /> : <Upload className="h-6 w-6 text-royal/30" />}
          </div>
        ) : (
          <div className="flex h-28 w-24 shrink-0 items-center justify-center rounded-xl border border-dashed border-royal/20 bg-mist"><FileText className="h-7 w-7 text-royal/40" /></div>
        )}
        <div className="flex-1 space-y-2">
          <input
            type="file"
            name={`${f.name}__file`}
            accept={f.type === "image" ? "image/jpeg,image/png,image/webp,image/avif" : "application/pdf"}
            onChange={(e) => { const file = e.target.files?.[0]; if (file && f.type === "image") setPreview(URL.createObjectURL(file)); }}
            className="block w-full text-sm file:mr-4 file:rounded-lg file:border-0 file:bg-royal file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-royal-700"
          />
          <input name={f.name} value={url} onChange={(e) => { setUrl(e.target.value); setPreview(e.target.value || null); }} placeholder="… ou adresse d'un fichier existant (/images/…, /media/…)" className="field !py-2 text-sm" />
          {value && <label className="flex items-center gap-2 text-xs text-stone-700"><input type="checkbox" name={`${f.name}__remove`} /> Retirer le fichier actuel</label>}
          {f.type === "pdf" && value && <a href={value} target="_blank" className="text-xs text-royal underline">Ouvrir le document actuel</a>}
        </div>
      </div>
      {error && <p className="field-error">{error}</p>}
    </div>
  );
}

function MarkdownField({ f, value, error }: { f: Field; value: string; error?: string }) {
  const [text, setText] = useState(value);
  const [tab, setTab] = useState<"edit" | "preview">("edit");
  return (
    <div>
      <div className="mb-2 flex gap-1">
        {(["edit", "preview"] as const).map((t) => (
          <button key={t} type="button" onClick={() => setTab(t)} className={cn("inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold", tab === t ? "bg-royal text-white" : "text-royal hover:bg-mist")}>
            {t === "edit" ? <><PenLine className="h-3.5 w-3.5" /> Rédiger</> : <><Eye className="h-3.5 w-3.5" /> Aperçu</>}
          </button>
        ))}
      </div>
      <textarea name={f.name} value={text} onChange={(e) => setText(e.target.value)} rows={14} className={cn("field font-mono text-sm", tab === "preview" && "hidden")} aria-invalid={!!error} />
      {tab === "preview" && <div className="prose-mairie min-h-[200px] rounded-lg border border-stone-300 bg-white p-5 !text-base"><Markdown source={text || "_Aucun contenu._"} /></div>}
      <p className="mt-1.5 text-xs text-stone-500">Mise en forme : <code>## Titre</code>, <code>**gras**</code>, <code>_italique_</code>, <code>- liste</code>, <code>&gt; citation</code>, <code>[lien](https://…)</code>. Laisser une ligne vide entre les paragraphes.</p>
      {error && <p className="field-error">{error}</p>}
    </div>
  );
}

export function ResourceForm({ fields, values, action, relations = {} }: {
  fields: Field[];
  values: Values;
  action: (state: AdminState, fd: FormData) => Promise<AdminState>;
  relations?: Record<string, { value: string; label: string }[]>;
}) {
  const [state, formAction, pending] = useActionState(action, { ok: false });
  const err = state.errors || {};

  return (
    <form action={formAction} className="grid gap-6 rounded-2xl border border-royal/10 bg-white p-6 md:grid-cols-2 md:p-8">
      {fields.map((f) => {
        const v = values[f.name];
        const str = v == null ? "" : String(v);
        const id = `f-${f.name}`;
        const label = (
          <label htmlFor={id} className="field-label">{f.label}{f.required && <span className="text-[#A64B3C]"> *</span>}</label>
        );
        const help = f.help && <p className="mt-1.5 text-xs text-stone-500">{f.help}</p>;
        const error = err[f.name] && <p className="field-error" role="alert">{err[f.name]}</p>;
        const span = f.half ? "" : "md:col-span-2";

        if (f.type === "checkbox")
          return (
            <div key={f.name} className={cn(span, "flex flex-col justify-center")}>
              <label className="flex items-center gap-3 text-sm font-semibold text-royal">
                <input id={id} type="checkbox" name={f.name} defaultChecked={!!v} className="h-5 w-5 accent-[#124091]" /> {f.label}
              </label>
              {help}
            </div>
          );
        if (f.type === "image" || f.type === "pdf")
          return <div key={f.name} className={span}>{label}<FileField f={f} value={str} error={err[f.name]} />{help}</div>;
        if (f.type === "markdown")
          return <div key={f.name} className={span}>{label}<MarkdownField f={f} value={str} error={err[f.name]} /></div>;

        let input: React.ReactNode;
        if (f.type === "textarea" || f.type === "lines")
          input = <textarea id={id} name={f.name} defaultValue={str} rows={f.type === "lines" ? 6 : 3} maxLength={f.max} className="field" aria-invalid={!!err[f.name]} />;
        else if (f.type === "select" || f.type === "relation") {
          const opts = f.type === "relation" ? relations[f.name] || [] : f.options || [];
          input = (
            <select id={id} name={f.name} defaultValue={str} className="field" aria-invalid={!!err[f.name]}>
              <option value="">{f.type === "relation" ? "— Aucun (niveau supérieur) —" : "— Sélectionner —"}</option>
              {opts.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          );
        } else
          input = (
            <input
              id={id}
              name={f.name}
              type={f.type === "date" ? "date" : f.type === "number" ? "number" : "text"}
              inputMode={f.type === "float" ? "decimal" : undefined}
              defaultValue={str}
              min={f.type === "number" ? f.min : undefined}
              max={f.type === "number" ? f.max : undefined}
              maxLength={f.type === "text" || f.type === "slug" ? f.max : undefined}
              className={cn("field", f.type === "slug" && "font-mono text-sm")}
              aria-invalid={!!err[f.name]}
            />
          );
        return <div key={f.name} className={span}>{label}{input}{help}{error}</div>;
      })}

      <div className="flex flex-wrap items-center gap-4 border-t border-royal/10 pt-6 md:col-span-2">
        <button disabled={pending} className="btn btn-royal">{pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />} Enregistrer</button>
        {state.message && <p role="alert" className={cn("text-sm font-medium", state.ok ? "text-leaf" : "text-[#A64B3C]")}>{state.message}</p>}
      </div>
    </form>
  );
}
