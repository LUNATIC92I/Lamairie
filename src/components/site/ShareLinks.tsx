"use client";
import { useState } from "react";
import { Check, Link2, Facebook, MessageCircle } from "lucide-react";

export function ShareLinks({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const e = encodeURIComponent;
  const items = [
    { label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${e(url)}`, Icon: Facebook },
    { label: "WhatsApp", href: `https://wa.me/?text=${e(`${title} — ${url}`)}`, Icon: MessageCircle },
  ];
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-label text-stone-500">Partager</p>
      <ul className="mt-3 flex gap-2">
        {items.map(({ label, href, Icon }) => (
          <li key={label}>
            <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`Partager sur ${label}`} className="flex h-11 w-11 items-center justify-center rounded-full border border-royal/15 text-royal transition hover:border-royal hover:bg-royal hover:text-white">
              <Icon className="h-4 w-4" />
            </a>
          </li>
        ))}
        <li>
          <button
            type="button"
            onClick={async () => { await navigator.clipboard?.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 2000); }}
            aria-label="Copier le lien"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-royal/15 text-royal transition hover:border-royal hover:bg-royal hover:text-white"
          >
            {copied ? <Check className="h-4 w-4" /> : <Link2 className="h-4 w-4" />}
          </button>
        </li>
      </ul>
      <p className="sr-only" aria-live="polite">{copied ? "Lien copié" : ""}</p>
    </div>
  );
}
