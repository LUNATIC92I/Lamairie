"use client";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function ProgressBar({ value, dark, className }: { value: number; dark?: boolean; className?: string }) {
  const v = Math.max(0, Math.min(100, value));
  return (
    <div className={cn("w-full", className)}>
      <div className={cn("mb-2 flex justify-between text-xs font-semibold", dark ? "text-white/60" : "text-stone-700")}>
        <span>Avancement</span>
        <span className={dark ? "text-leaf-300" : "text-royal"}>{v} %</span>
      </div>
      <div
        className={cn("h-1.5 overflow-hidden rounded-full", dark ? "bg-white/10" : "bg-stone")}
        role="progressbar" aria-valuenow={v} aria-valuemin={0} aria-valuemax={100} aria-label="Avancement du projet"
      >
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-leaf-600 to-leaf"
          initial={{ width: 0 }}
          whileInView={{ width: `${v}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </div>
  );
}
