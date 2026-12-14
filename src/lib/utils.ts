export function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

/** Supprime accents et casse pour les recherches. */
export function normalize(value: string) {
  return value.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
}

export function slugify(value: string) {
  return normalize(value)
    .replace(/['’]/g, "-")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 90);
}

const dateFmt = new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "Africa/Ndjamena" });
const shortFmt = new Intl.DateTimeFormat("fr-FR", { day: "2-digit", month: "short", year: "numeric", timeZone: "Africa/Ndjamena" });

export function formatDate(d?: Date | string | null, short = false) {
  if (!d) return "—";
  const date = typeof d === "string" ? new Date(d) : d;
  return (short ? shortFmt : dateFmt).format(date);
}

export function lines(value?: string | null) {
  return (value || "").split("\n").map((l) => l.trim()).filter(Boolean);
}

export function toDateInput(d?: Date | null) {
  // Date calendaire à N'Djamena (fr-CA donne le format AAAA-MM-JJ)
  return d ? new Intl.DateTimeFormat("fr-CA", { timeZone: "Africa/Ndjamena", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(d)) : "";
}
