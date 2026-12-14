import Link from "next/link";
import { ExternalLink, Pencil, Plus, Search } from "lucide-react";
import { prisma } from "@/lib/db";
import { loadResource } from "@/lib/admin/load";
import { AdminHeader, Flash, StatusPill } from "@/components/admin/ui";
import { formatDate } from "@/lib/utils";

type Props = { params: Promise<{ resource: string }>; searchParams: Promise<{ q?: string; f?: string; page?: string; enregistre?: string; supprime?: string }> };
const PER_PAGE = 20;

export default async function ResourceList({ params, searchParams }: Props) {
  const { resource } = await loadResource((await params).resource);
  const sp = await searchParams;
  const q = (sp.q || "").trim().slice(0, 80);
  const filterValue = resource.filter?.options.some((o) => o.value === sp.f) ? sp.f : undefined;
  const page = Math.max(1, Number(sp.page) || 1);
  const where = {
    ...(q ? { OR: resource.searchFields.map((f) => ({ [f]: { contains: q, mode: "insensitive" } })) } : {}),
    ...(filterValue && resource.filter ? { [resource.filter.name]: filterValue } : {}),
  };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const model = (prisma as any)[resource.model];
  const [rows, total] = await Promise.all([
    model.findMany({ where, orderBy: resource.orderBy, skip: (page - 1) * PER_PAGE, take: PER_PAGE }),
    model.count({ where }),
  ]) as [Record<string, unknown>[], number];
  const pages = Math.max(1, Math.ceil(total / PER_PAGE));
  const qs = (o: Record<string, string | number | undefined>) => {
    const p = new URLSearchParams();
    const m = { q, f: filterValue, page: undefined, ...o };
    Object.entries(m).forEach(([k, v]) => v && p.set(k, String(v)));
    return `?${p}`;
  };

  return (
    <>
      <AdminHeader
        title={resource.label}
        description={`${total} élément${total > 1 ? "s" : ""}`}
        actions={<Link href={`/admin/contenus/${resource.key}/nouveau`} className="btn btn-royal !py-2.5"><Plus className="h-4 w-4" /> {resource.feminine ? "Nouvelle" : "Nouveau"} {resource.singular}</Link>}
      />
      <Flash show={!!sp.enregistre}>Modifications enregistrées et publiées.</Flash>
      <Flash show={!!sp.supprime}>Élément supprimé.</Flash>

      <form className="mb-5 flex flex-wrap gap-3">
        <div className="relative min-w-[220px] flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-royal/40" />
          <input name="q" defaultValue={q} placeholder="Rechercher…" className="field !py-2.5 !pl-10" aria-label="Rechercher" />
        </div>
        {resource.filter && (
          <select name="f" defaultValue={filterValue || ""} className="field !w-auto !py-2.5" aria-label={resource.filter.label}>
            <option value="">{resource.filter.label} : tous</option>
            {resource.filter.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        )}
        <button className="btn btn-outline !py-2.5">Filtrer</button>
      </form>

      <div className="relative overflow-x-auto rounded-2xl border border-royal/10 bg-white">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b border-royal/10 bg-mist/60 text-xs uppercase tracking-wider text-stone-500">
            <tr>
              {resource.columns.map((c) => <th key={c.name} className="px-4 py-3 font-semibold">{c.label}</th>)}
              <th className="px-4 py-3"><span className="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-royal/5">
            {rows.map((row) => {
              const pub = resource.publicPath?.(row);
              return (
                <tr key={String(row.id)} className="hover:bg-mist/40">
                  {resource.columns.map((c) => {
                    const v = row[c.name];
                    let cell: React.ReactNode = v == null || v === "" ? <span className="text-stone-500">—</span> : String(v);
                    if (c.format === "date") cell = formatDate(v as Date, true);
                    if (c.format === "enum") cell = c.labels?.[String(v)] ?? String(v);
                    if (c.format === "bool") cell = v ? <StatusPill tone="green">Oui</StatusPill> : <StatusPill tone="gray">Non</StatusPill>;
                    if (c.format === "status") cell = v === "PUBLISHED" ? <StatusPill tone="green">Publié</StatusPill> : <StatusPill tone="amber">Brouillon</StatusPill>;
                    if (c.format === "progress") cell = <span className="flex items-center gap-2"><span className="h-1.5 w-16 rounded-full bg-stone"><span className="block h-full rounded-full bg-leaf" style={{ width: `${v}%` }} /></span>{String(v)} %</span>;
                    if (c.format === "image")
                      // eslint-disable-next-line @next/next/no-img-element
                      cell = v ? <img src={String(v)} alt="" className="h-10 w-14 rounded-md object-cover" /> : <span className="block h-10 w-14 rounded-md bg-stone" />;
                    return (
                      <td key={c.name} className={`px-4 py-3 ${c.name === resource.titleField ? "font-semibold text-royal" : "text-stone-700"}`}>
                        {c.name === resource.titleField ? <Link href={`/admin/contenus/${resource.key}/${row.id}`} className="hover:underline">{cell}</Link> : cell}
                        {c.name === resource.titleField && row.isPlaceholder === true && <span className="placeholder-tag ml-2 align-middle">Provisoire</span>}
                      </td>
                    );
                  })}
                  <td className="whitespace-nowrap px-4 py-3 text-right">
                    {pub && <Link href={pub} target="_blank" className="mr-1 inline-flex rounded-lg p-2 text-stone-500 hover:bg-mist hover:text-royal" aria-label="Voir sur le site"><ExternalLink className="h-4 w-4" /></Link>}
                    <Link href={`/admin/contenus/${resource.key}/${row.id}`} className="inline-flex rounded-lg p-2 text-stone-500 hover:bg-mist hover:text-royal" aria-label="Modifier"><Pencil className="h-4 w-4" /></Link>
                  </td>
                </tr>
              );
            })}
            {rows.length === 0 && <tr><td colSpan={resource.columns.length + 1} className="px-4 py-12 text-center text-stone-500">Aucun élément.</td></tr>}
          </tbody>
        </table>
      </div>
      {pages > 1 && (
        <nav className="mt-6 flex justify-center gap-1" aria-label="Pagination">
          {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
            <Link key={n} href={qs({ page: n })} aria-current={n === page ? "page" : undefined} className={`flex h-9 w-9 items-center justify-center rounded-lg text-sm font-semibold ${n === page ? "bg-royal text-white" : "text-royal hover:bg-white"}`}>{n}</Link>
          ))}
        </nav>
      )}
    </>
  );
}
