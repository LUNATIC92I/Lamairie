"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";

/** Comparateur avant / après : glisser la poignée (souris, tactile ou clavier). */
export function BeforeAfter({ before, after, alt, beforeLabel = "Avant", afterLabel = "Après" }: { before: string; after: string; alt: string; beforeLabel?: string; afterLabel?: string }) {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const update = useCallback((clientX: number) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    setPos(Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100)));
  }, []);

  return (
    <div
      ref={ref}
      className="relative aspect-[16/10] w-full touch-pan-y select-none overflow-hidden rounded-3xl bg-stone"
      onPointerDown={(e) => { dragging.current = true; (e.target as HTMLElement).setPointerCapture?.(e.pointerId); update(e.clientX); }}
      onPointerMove={(e) => dragging.current && update(e.clientX)}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
    >
      <Image src={after} alt={`${alt} — ${afterLabel.toLowerCase()}`} fill sizes="(min-width:1024px) 60vw, 100vw" className="object-cover" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Image src={before} alt={`${alt} — ${beforeLabel.toLowerCase()}`} fill sizes="(min-width:1024px) 60vw, 100vw" className="object-cover" />
      </div>
      <span className="absolute left-4 top-4 rounded-full bg-royal-950/75 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white backdrop-blur">{beforeLabel}</span>
      <span className="absolute right-4 top-4 rounded-full bg-leaf px-3 py-1 text-xs font-bold uppercase tracking-wider text-royal-950">{afterLabel}</span>
      <div className="absolute inset-y-0 w-0.5 bg-white shadow-[0_0_20px_rgba(0,0,0,.4)]" style={{ left: `${pos}%` }} aria-hidden />
      <input
        type="range"
        min={0}
        max={100}
        value={Math.round(pos)}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label="Comparer avant et après"
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
      <span
        className="pointer-events-none absolute top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-royal text-white shadow-lift"
        style={{ left: `${pos}%` }}
        aria-hidden
      >
        <MoveHorizontal className="h-5 w-5" />
      </span>
    </div>
  );
}
